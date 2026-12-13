import { Hemisphere, Season } from '../enums/Season.js';

export interface CreateTripDTO {
  destination: string;
  country: string;
  startDate: string;
  endDate: string;
}

export interface UpdateTripDTO {
  destination?: string;
  country?: string;
  startDate?: string;
  endDate?: string;
}

export interface ListTripsDTO {
  page?: number;
  limit?: number;
  countryCode?: string;
  season?: Season;
  hemisphere?: Hemisphere;
  destination?: string;
  sortBy?: 'startDate' | 'endDate' | 'createdAt' | 'destination';
  order?: 'asc' | 'desc';
}

export interface PaginatedTripsDTO {
  data: import('../models/Trip.js').Trip[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
