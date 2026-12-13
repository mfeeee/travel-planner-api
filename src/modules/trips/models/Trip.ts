import { Hemisphere, Season } from '../enums/Season.js';

export interface Trip {
  id: string;
  destination: string;
  country: string;
  countryCode: string;
  region: string;
  currency: string;
  latitude: number;
  longitude: number;
  hemisphere: Hemisphere;
  season: Season;
  startDate: Date;
  endDate: Date;
  createdAt: Date;
  updatedAt: Date;
}
