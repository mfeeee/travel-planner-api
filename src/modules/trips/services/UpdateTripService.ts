import { AppError } from '../../../middlewares/errorHandler.js';
import { CountryProvider } from '../../../shared/providers/CountryProvider.js';
import { GeolocationProvider } from '../../../shared/providers/GeolocationProvider.js';
import { SeasonCalculator } from '../../../shared/providers/SeasonCalculator.js';
import { UpdateTripDTO } from '../dtos/TripDTOs.js';
import { Trip } from '../models/Trip.js';
import { ITripRepository, UpdateTripRecord } from '../interfaces/ITripRepository.js';

export class UpdateTripService {
  constructor(
    private tripRepository: ITripRepository,
    private countryProvider: CountryProvider,
    private geolocationProvider: GeolocationProvider,
  ) {}

  async execute(userId: string, id: string, data: UpdateTripDTO): Promise<Trip> {
    const existingTrip = await this.tripRepository.findById(id);

    if (!existingTrip) {
      throw new AppError('Trip not found', 404);
    }

    if (existingTrip.userId !== userId) {
      throw new AppError('Unauthorized access to this trip', 403);
    }

    const startDate = data.startDate ? new Date(data.startDate) : existingTrip.startDate;
    const endDate = data.endDate ? new Date(data.endDate) : existingTrip.endDate;

    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
      throw new AppError('Invalid startDate or endDate format', 400);
    }

    if (endDate < startDate) {
      throw new AppError('endDate cannot be before startDate', 400);
    }

    const updatePayload: UpdateTripRecord = {
      startDate,
      endDate,
    };

    let currentLatitude = existingTrip.latitude;
    let currentCountryCode = existingTrip.countryCode;

    if (data.country && data.country.trim().toLowerCase() !== existingTrip.country.toLowerCase()) {
      const countryInfo = await this.countryProvider.getByName(data.country);
      updatePayload.country = countryInfo.name;
      updatePayload.countryCode = countryInfo.code;
      updatePayload.region = countryInfo.region;
      updatePayload.currency = countryInfo.currency;
      currentCountryCode = countryInfo.code;
    }

    if (data.destination || data.country) {
      const targetDestination = data.destination ?? existingTrip.destination;
      const geoInfo = await this.geolocationProvider.GetCoordinates(
        targetDestination,
        currentCountryCode,
      );
      updatePayload.destination = geoInfo.resolvedName;
      updatePayload.latitude = geoInfo.latitude;
      updatePayload.longitude = geoInfo.longitude;
      currentLatitude = geoInfo.latitude;
    }

    if (data.startDate || updatePayload.latitude !== undefined) {
      const { hemisphere, season } = SeasonCalculator.calculate(startDate, currentLatitude);
      updatePayload.hemisphere = hemisphere;
      updatePayload.season = season;
    }

    return this.tripRepository.update(id, updatePayload);
  }
}
