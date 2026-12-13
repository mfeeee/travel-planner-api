import { AppError } from '../../middlewares/errorHandler.js';

export interface Coordinates {
  latitude: number;
  longitude: number;
  resolvedName: string;
}

export class GeolocationProvider {
  async GetCoordinates(destination: string, countryCode: string): Promise<Coordinates> {
    const encoded = encodeURIComponent(destination.trim());
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encoded}&count=10&language=en&format=json`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new AppError('Failed to reach geolocation service', 502);
    }

    const data = (await response.json()) as {
      results?: Array<{
        name: string;
        latitude: number;
        longitude: number;
        country_code: string;
      }>;
    };

    const match = data.results?.find(
      (item) => item.country_code?.toUpperCase() === countryCode.toUpperCase(),
    );

    if (!match) {
      throw new AppError(
        `Destination "${destination}" not found in country code "${countryCode}"`,
        404,
      );
    }

    return {
      latitude: match.latitude,
      longitude: match.longitude,
      resolvedName: match.name,
    };
  }
}
