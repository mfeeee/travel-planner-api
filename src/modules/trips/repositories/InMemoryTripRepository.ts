import { promises } from 'node:dns';
import { Trip } from '../models/Trip.js';

export interface ITripRepository {
  create(trip: Trip): Promise<Trip>;
  findAll(): Promise<Trip[]>;
}

export class InMemoryTripRepository implements ITripRepository {
  private trips: Trip[] = [];

  async create(trip: Trip): Promise<Trip> {
    this.trips.push(trip);
    return trip;
  }

  async findAll(): Promise<Trip[]> {
    return this.trips;
  }
}
