from flask import Flask, request, jsonify, send_from_directory
import os
import requests

app = Flask(__name__, static_folder='../frontend', static_url_path='/')

# OPENWEATHER_KEY = os.environ.get('OPENWEATHER_API_KEY', '').strip()
OPENWEATHER_KEY = "7c2029a3a497ab22cca4523f81198617"


@app.route('/')
def index():
    return send_from_directory('../frontend', 'index.html')

@app.route('/api/weather')
def weather():
    # Query params: ?q=city or ?lat=..&lon=..
    q = request.args.get('q')
    lat = request.args.get('lat')
    lon = request.args.get('lon')
    if not OPENWEATHER_KEY:
        return jsonify({'error': 'OPENWEATHER_API_KEY not set in environment. See README.'}), 400

    if q:
        url = f'https://api.openweathermap.org/data/2.5/weather?q={q}&appid={OPENWEATHER_KEY}&units=metric'
    elif lat and lon:
        url = f'https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={OPENWEATHER_KEY}&units=metric'
    else:
        return jsonify({'error': 'Provide q=city or lat & lon'}), 400

    try:
        resp = requests.get(url, timeout=10)
        resp.raise_for_status()
        data = resp.json()
        # Keep only relevant fields for the frontend
        simplified = {
            'city': data.get('name'),
            'country': data.get('sys', {}).get('country'),
            'temp': data.get('main', {}).get('temp'),
            'feels_like': data.get('main', {}).get('feels_like'),
            'humidity': data.get('main', {}).get('humidity'),
            'wind_speed': data.get('wind', {}).get('speed'),
            'weather_main': data.get('weather', [{}])[0].get('main'),
            'weather_desc': data.get('weather', [{}])[0].get('description'),
            'icon': data.get('weather', [{}])[0].get('icon')
        }
        return jsonify(simplified)
    except requests.RequestException as e:
        return jsonify({'error': 'Failed to fetch from OpenWeatherMap', 'details': str(e)}), 502

if __name__ == '__main__':
    # For development only. Set environment variable FLASK_ENV=development for debug.
    app.run(host='0.0.0.0', port=5000)
