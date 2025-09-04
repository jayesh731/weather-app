import CurrentWeather from "@/components/CurrentWeather";
import FavoriteButton from "@/components/FavoriteButton";
import HourlyTemprature from "@/components/HourlyTemprature";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import WeatherDetails from "@/components/WeatherDetails";
import WeatherForecast from "@/components/WeatherForecast";
import WeatherSkeleton from "@/components/WeatherSkeleton";
import { useForecastQuery, useWeatherQuery } from "@/hooks/useWeather";
import { AlertTriangle } from "lucide-react";
import { useParams, useSearchParams } from "react-router-dom";

const CityPage = () => {
  const [searchParam] = useSearchParams();
  const params = useParams();

  const lat = parseFloat(searchParam.get("lat") || "0");
  const lon = parseFloat(searchParam.get("lon") || "0");
  const countryName = searchParam.get("country")

  const coordinates = { lat, lon };

  const weatherQuery = useWeatherQuery(coordinates);
  const forecastQuery = useForecastQuery(coordinates);

  if (weatherQuery.error || forecastQuery.error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription className="flex flex-col gap-4">
          <p>Failed to fetch weather data. Please try again later.</p>
        </AlertDescription>
      </Alert>
    );
  }

  if (!weatherQuery.data || !forecastQuery.data || !params.cityName) {
    return <WeatherSkeleton />;
  }

  return (
    <div className="space-y-4 ">
      {/* favorite city */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">{params.cityName}, {countryName}</h1>
        <div>
          {/* Favorite button */}
          <FavoriteButton data={{...weatherQuery.data, name: params.cityName}} />
        </div>
      </div>

      <div className="grid gap-6">
        {weatherQuery.isFetching ? (
          <WeatherSkeleton />
        ) : (
          <>
            <div className="grid gap-6">
              <CurrentWeather
                data={weatherQuery.data}
              />
              {/* hourly temperature */}
              <HourlyTemprature data={forecastQuery.data} />
            </div>
            <div className="grid gap-6 md:grid-cols-2 items-start">
              {/* details */}
              <WeatherDetails data={weatherQuery.data} />
              {/* Forecast */}
              <WeatherForecast data={forecastQuery.data} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CityPage;
