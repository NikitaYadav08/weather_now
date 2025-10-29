const $ = id => document.getElementById(id)
const form = $('searchForm')
const input = $('cityInput')
const result = $('result')
const msg = $('msg')
const cityEl = $('city')
const tempEl = $('temp')
const descEl = $('desc')
const feelsEl = $('feels')
const humEl = $('humidity')
const windEl = $('wind')
const iconWrap = $('iconWrap')
const geoBtn = $('geolocBtn')

function showMessage(m, isError=true){
  msg.textContent = m
  msg.style.color = isError ? 'crimson' : '#0a4a63'
}

function renderIcon(iconCode){
  // Simple SVG using icon code (OpenWeather icons mapping), fallback to emoji
  if(!iconCode) return '🌤️'
  // Use OpenWeather icon url pattern
  const img = document.createElement('img')
  img.src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`
  img.alt = 'weather icon'
  img.style.width = '100%'
  img.style.height = '100%'
  img.style.objectFit = 'contain'
  return img
}

async function fetchWeather(params){
  msg.textContent = ''
  result.classList.add('hidden')
  try{
    const url = new URL('/api/weather', window.location.origin)
    Object.keys(params).forEach(k => url.searchParams.set(k, params[k]))
    const res = await fetch(url.toString())
    const data = await res.json()
    if(!res.ok){
      showMessage(data.error || 'Error fetching weather')
      return
    }
    cityEl.textContent = `${data.city || ''}${data.country ? ', '+data.country : ''}`
    tempEl.textContent = data.temp !== undefined ? Math.round(data.temp) + '°C' : '-'
    descEl.textContent = (data.weather_main || '') + ' · ' + (data.weather_desc || '')
    feelsEl.textContent = data.feels_like !== undefined ? 'Feels like: '+Math.round(data.feels_like)+'°C' : ''
    humEl.textContent = data.humidity !== undefined ? 'Humidity: '+data.humidity+'%' : ''
    windEl.textContent = data.wind_speed !== undefined ? 'Wind: '+data.wind_speed+' m/s' : ''
    iconWrap.innerHTML = ''
    const iconNode = renderIcon(data.icon)
    if(typeof iconNode === 'string') iconWrap.textContent = iconNode
    else iconWrap.appendChild(iconNode)

    result.classList.remove('hidden')
    showMessage('Loaded successfully', false)
  }catch(e){
    showMessage('Network error: '+e.message)
  }
}

form.addEventListener('submit', (ev)=>{
  ev.preventDefault()
  const q = input.value.trim()
  if(!q){ showMessage('Type a city name'); return }
  fetchWeather({q})
})

geoBtn.addEventListener('click', ()=>{
  if(!navigator.geolocation){
    showMessage('Geolocation not supported')
    return
  }
  navigator.geolocation.getCurrentPosition(({coords})=>{
    fetchWeather({lat:coords.latitude, lon:coords.longitude})
  }, (err)=>{
    showMessage('Failed to get location: '+err.message)
  }, {timeout:10000})
})

// Optionally: start with a sample city
window.addEventListener('load', ()=>{ fetchWeather({q:'Mumbai'}) })
