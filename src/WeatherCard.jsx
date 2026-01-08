export default function WeatherCard({ weather }) {
  const { location, current, forecast } = weather;
  return (
    <>
      <div>
        <h2>
          {location.name}, {location.country}
        </h2>
        <h3>{current.temp_c}°C</h3>
        <p>{current.condition.text}</p>
        <img src={current.condition.icon} alt="weather" />

        <h4>7-Day Forecast</h4>
        {forecast.forecastday.map((day) => (
          <p key={day.date}>
            {day.date} → {day.day.avgtemp_c}°C
          </p>
        ))}
      </div>
    </>
  );
}
