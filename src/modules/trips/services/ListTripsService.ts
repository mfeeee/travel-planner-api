import { ListTripsDTO, PaginatedTripsDTO } from '../dtos/TripDTOs.js';
import { ITripRepository } from '../interfaces/ITripRepository.js';

export class ListTripsService {
  constructor(private tripRepository: ITripRepository) {}

  async execute(userId: string, query: ListTripsDTO): Promise<PaginatedTripsDTO> {
    return this.tripRepository.list(userId, query);
  }
}
