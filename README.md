# WeatherNow (Flask + Static Frontend)

## Overview
This is a simple weather app with:
- Flask backend that proxies OpenWeatherMap API
- Attractive, animated frontend (clouds, sun, soft palette)
- Single endpoint `/api/weather?q=City` or `/api/weather?lat=..&lon=..`

## Setup (local)
1. Get an API key from OpenWeatherMap: https://openweathermap.org/api
2. In your shell set:
   ```bash
   export OPENWEATHER_API_KEY=your_api_key_here
   ```
   On Windows (PowerShell):
   ```powershell
   $env:OPENWEATHER_API_KEY='your_api_key_here'
   ```
3. Install dependencies and run:
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate   # or venv\Scripts\activate on Windows
   pip install -r requirements.txt
   python app.py
   ```
4. Open `http://127.0.0.1:5000` in your browser.

## Deploying
- Works on platforms that support Python/Flask (Heroku, Railway, Render, etc.)
- Remember to set `OPENWEATHER_API_KEY` in the platform's environment variables.

## Notes
- The frontend fetches icons directly from OpenWeather's icon CDN.
- You can customize styles in `frontend/static/css/style.css`.
