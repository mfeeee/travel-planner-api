import { AppError } from '../../../middlewares/errorHandler.js';
import { ITripRepository } from '../interfaces/ITripRepository.js';
import { Trip } from '../models/Trip.js';

export class GetTripByIDService {
  constructor(private tripRepository: ITripRepository) {}

  async execute(userId: string, id: string): Promise<Trip> {
    const trip = await this.tripRepository.findById(id);

    if (!trip) {
      throw new AppError('Trip not found', 404);
    }

    if (trip.userId !== userId) {
      throw new AppError('Unauthorized access to this trip', 403);
    }

    return trip;
  }
}
