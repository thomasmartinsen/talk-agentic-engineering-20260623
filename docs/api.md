# API Reference

## Base path
- `/api`

## Endpoint
### `GET /api/weatherforecast`
Returns a 5-day weather forecast.

#### Response
- Status: `200 OK`
- Content type: `application/json`
- Body: array of forecast items

Example:

```json
[
  {
    "date": "2026-06-23",
    "temperatureC": 17,
    "temperatureF": 62,
    "summary": "Mild"
  }
]
```

#### Field definitions
- `date` (`string`): ISO-like date value serialized from `DateOnly`.
- `temperatureC` (`number`): temperature in Celsius.
- `temperatureF` (`number`): computed Fahrenheit value.
- `summary` (`string | null`): textual weather summary.

## Caching behavior
- Endpoint output is cache-enabled in the backend.
- Current cache TTL is 5 seconds.

Reference: `src/WeatherApp.Server/Program.cs`

## Error behavior
- Endpoint implementation currently returns successful responses in normal operation.
- Global exception handling middleware is enabled.

## Regression check
Use the HTTP scenario file:
- `src/WeatherApp.Server/WeatherApp.Server.http`
