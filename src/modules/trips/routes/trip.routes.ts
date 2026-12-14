import { Router } from 'express';
import { CountryProvider } from '../../../shared/providers/CountryProvider.js';
import { GeolocationProvider } from '../../../shared/providers/GeolocationProvider.js';
import { TripController } from '../controllers/TripController.js';
import { CreateTripService } from '../services/CreateTripService.js';
import { ListTripsService } from '../services/ListTripsService.js';
import { GetTripByIDService } from '../services/GetTripByIDService.js';
import { UpdateTripService } from '../services/UpdateTripService.js';
import { DeleteTripService } from '../services/DeleteTripService.js';
import { PrismaTripRepository } from '../repositories/PrismaTripRepository.js';
import { ensureAuthenticated } from '../../../middlewares/ensureAuthenticated.js';

const tripRoutes = Router();

const tripRepository = new PrismaTripRepository();
const countryProvider = new CountryProvider();
const geolocationProvider = new GeolocationProvider();

const tripController = new TripController(
  new CreateTripService(tripRepository, countryProvider, geolocationProvider),
  new DeleteTripService(tripRepository),
  new GetTripByIDService(tripRepository),
  new ListTripsService(tripRepository),
  new UpdateTripService(tripRepository, countryProvider, geolocationProvider),
);

tripRoutes.post('/trips', ensureAuthenticated, tripController.create);
tripRoutes.get('/trips', ensureAuthenticated, tripController.list);
tripRoutes.get('/trips/:id', ensureAuthenticated, tripController.getById);
tripRoutes.patch('/trips/:id', ensureAuthenticated, tripController.update);
tripRoutes.delete('/trips/:id', ensureAuthenticated, tripController.delete);

export { tripRoutes };
