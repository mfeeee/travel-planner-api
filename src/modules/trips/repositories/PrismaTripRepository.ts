import { Prisma } from '@prisma/client';
import { prisma } from '../../../database/prisma.js';
import { ListTripsDTO, PaginatedTripsDTO } from '../dtos/TripDTOs.js';
import { Hemisphere, Season } from '../enums/Season.js';
import {
  CreateTripRecord,
  ITripRepository,
  UpdateTripRecord,
} from '../interfaces/ITripRepository.js';
import { Trip } from '../models/Trip.js';

export class PrismaTripRepository implements ITripRepository {
  async create(data: CreateTripRecord): Promise<Trip> {
    const trip = await prisma.trip.create({ data });
    return this.toDomain(trip);
  }

  async list(userId: string, query: ListTripsDTO): Promise<PaginatedTripsDTO> {
    const page = Math.max(query.page ?? 1, 1);
    const limit = Math.min(100, Math.max(1, query.limit ?? 10));
    const skip = (page - 1) * limit;

    const where: Prisma.TripWhereInput = {
      userId,
    };

    if (query.countryCode) {
      where.countryCode = query.countryCode.toUpperCase();
    }

    if (query.season) {
      where.season = query.season as Season;
    }

    if (query.hemisphere) {
      where.hemisphere = query.hemisphere as Hemisphere;
    }

    if (query.destination) {
      where.destination = { contains: query.destination, mode: 'insensitive' };
    }

    const sortBy = query.sortBy ?? 'startDate';
    const order = query.order ?? 'asc';

    const [record, total] = await prisma.$transaction([
      prisma.trip.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: order },
      }),
      prisma.trip.count({ where }),
    ]);

    return {
      data: record.map((r) => this.toDomain(r)),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string): Promise<Trip | null> {
    const trip = await prisma.trip.findUnique({ where: { id } });
    return trip ? this.toDomain(trip) : null;
  }

  async update(id: string, data: UpdateTripRecord): Promise<Trip> {
    const trip = await prisma.trip.update({
      where: { id },
      data,
    });
    return this.toDomain(trip);
  }

  async delete(id: string): Promise<void> {
    await prisma.trip.delete({ where: { id } });
  }

  private toDomain(record: Prisma.TripGetPayload<object>): Trip {
    return {
      ...record,
      hemisphere: record.hemisphere as Hemisphere,
      season: record.season as Season,
    };
  }
}
