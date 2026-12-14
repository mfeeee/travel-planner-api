import { AppError } from '../../../middlewares/errorHandler.js';
import { ITripRepository } from '../interfaces/ITripRepository.js';

export class DeleteTripService {
  constructor(private tripRepository: ITripRepository) {}

  async execute(userId: string, id: string): Promise<void> {
    const existingTrip = await this.tripRepository.findById(id);

    if (!existingTrip) {
      throw new AppError('Trip not found', 404);
    }

    if (existingTrip.userId !== userId) {
      throw new AppError('Unauthorized access to this trip', 403);
    }

    await this.tripRepository.delete(id);
  }
}
