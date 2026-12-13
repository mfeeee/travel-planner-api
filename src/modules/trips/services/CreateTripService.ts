import { v4 as uuidv4 } from 'uuid';
import { AppError } from '../../../middlewares/errorHandler.js';
import { CountryProvider } from '../../../shared/providers/CountryProvider.js';
import { GeolocationProvider } from '../../../shared/providers/GeolocationProvider.js';
import { SeasonCalculator } from '../../../shared/providers/SeasonCalculator.js';
import { CreateTripDTO } from '../dtos/CreateTripDTO.js';
import { Trip } from '../models/Trip.js';
import { ITripRepository } from '../repositories/InMemoryTripRepository.js';
import { count } from 'node:console';

export class CreateTripService {
  constructor(
    private tripRepository: ITripRepository,
    private countryProvider: CountryProvider,
    private geolocationProvider: GeolocationProvider,
  ) {}

  async execute(data: CreateTripDTO): Promise<Trip> {
    const start = new Date(data.startDate);
    const end = new Date(data.endDate);
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
      throw new AppError('Invalid startDate or endDate format', 400);
    }

    if (start < today) {
      throw new AppError('Trip startDate cannot be in the past', 422);
    }

    if (end < start) {
      throw new AppError('Trip endDate must be greater than or equal to startDate', 422);
    }

    const CountryInfo = await this.countryProvider.getByName(data.country);
    const geoInfo = await this.geolocationProvider.GetCoordinates(
      data.destination,
      CountryInfo.code,
    );
    const { hemisphere, season } = SeasonCalculator.calculate(start, geoInfo.latitude);

    const trip: Trip = {
      id: uuidv4(),
      destination: geoInfo.resolvedName,
      country: CountryInfo.name,
      countryCode: CountryInfo.code,
      region: CountryInfo.region,
      currency: CountryInfo.currency,
      latitude: geoInfo.latitude,
      longitude: geoInfo.longitude,
      hemisphere,
      season,
      startDate: start,
      endDate: end,
      createdAt: new Date(),
    };

    return this.tripRepository.create(trip);
  }
}
