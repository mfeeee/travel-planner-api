import { ListTripsDTO, PaginatedTripsDTO } from '../dtos/TripDTOs.js';
import { Trip } from '../models/Trip.js';

export type CreateTripRecord = Omit<Trip, 'id' | 'createdAt' | 'updatedAt'>;
export type UpdateTripRecord = Partial<Omit<CreateTripRecord, 'userId'>>;

export interface ITripRepository {
  create(data: CreateTripRecord): Promise<Trip>;
  list(userId: string, query: ListTripsDTO): Promise<PaginatedTripsDTO>;
  findById(id: string): Promise<Trip | null>;
  update(id: string, data: UpdateTripRecord): Promise<Trip>;
  delete(id: string): Promise<void>;
}
