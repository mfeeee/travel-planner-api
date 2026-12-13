import { Router } from 'express';
import { CountryProvider } from '../../../shared/providers/CountryProvider.js';
import { GeolocationProvider } from '../../../shared/providers/GeolocationProvider.js';
import { TripController } from '../controllers/TripController.js';
import { InMemoryTripRepository } from '../repositories/InMemoryTripRepository.js';
import { CreateTripService } from '../services/CreateTripService.js';

const tripRoutes = Router();

const tripRepository = new InMemoryTripRepository();
const countryProvider = new CountryProvider();
const geolocationProvider = new GeolocationProvider();
const createTripService = new CreateTripService(
  tripRepository,
  countryProvider,
  geolocationProvider,
);
const tripController = new TripController(createTripService);

tripRoutes.post('/trips', tripController.create);

export { tripRoutes };
