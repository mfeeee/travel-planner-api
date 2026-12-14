import { Request, Response, NextFunction } from 'express';
import z from 'zod';
import { AppError } from '../../../middlewares/errorHandler.js';
import { CreateTripService } from '../services/CreateTripService.js';
import { Hemisphere, Season } from '../enums/Season.js';
import { DeleteTripService } from '../services/DeleteTripService.js';
import { GetTripByIDService } from '../services/GetTripByIDService.js';
import { ListTripsService } from '../services/ListTripsService.js';
import { UpdateTripService } from '../services/UpdateTripService.js';

const uuidParamSchema = z.object({
  id: z.string().uuid('Invalid UUID format for id parameter'),
});

const createTripSchema = z.object({
  destination: z.string().min(2, 'Destination must have at least 2 characters'),
  country: z.string().min(2, 'Country must have at least 2 characters'),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'startDate must follow YYYY-MM-DD'),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'endDate must follow YYYY-MM-DD'),
});

const updateTripSchema = createTripSchema.partial().refine((data) => Object.keys(data).length > 0, {
  message: 'At least one field must be provided for update',
});

const listTripsSchema = z.object({
  page: z.coerce.number().int().min(1).optional(),
  limit: z.coerce.number().int().min(1).max(100).optional(),
  countryCode: z.string().length(2).optional(),
  season: z.nativeEnum(Season).optional(),
  hemisphere: z.nativeEnum(Hemisphere).optional(),
  destination: z.string().min(1).optional(),
  sortBy: z.enum(['startDate', 'endDate', 'destination']).optional(),
  order: z.enum(['asc', 'desc']).optional(),
});

export class TripController {
  constructor(
    private createTripService: CreateTripService,
    private deleteTripService: DeleteTripService,
    private getTripByIDService: GetTripByIDService,
    private listTripsService: ListTripsService,
    private updateTripService: UpdateTripService,
  ) {}

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = createTripSchema.safeParse(req.body);
      if (!parsed.success) {
        const message = parsed.error.issues.map((i) => i.message).join('; ');
        throw new AppError(message, 400);
      }

      const trip = await this.createTripService.execute(req.user!.id, parsed.data);
      res.status(201).json(trip);
    } catch (e) {
      next(e);
    }
  };

  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = listTripsSchema.safeParse(req.query);
      if (!parsed.success) {
        const message = parsed.error.issues.map((i) => i.message).join('; ');
        throw new AppError(message, 400);
      }

      const result = await this.listTripsService.execute(req.user!.id, parsed.data);
      res.status(200).json(result);
    } catch (e) {
      next(e);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = uuidParamSchema.safeParse(req.params);
      if (!parsed.success) {
        const message = parsed.error.issues.map((i) => i.message).join('; ');
        throw new AppError(message, 400);
      }

      const trip = await this.getTripByIDService.execute(req.user!.id, parsed.data.id);
      res.status(200).json(trip);
    } catch (e) {
      next(e);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const idParsed = uuidParamSchema.safeParse(req.params);
      if (!idParsed.success) {
        const message = idParsed.error.issues.map((i) => i.message).join('; ');
        throw new AppError(message, 400);
      }

      const bodyParsed = updateTripSchema.safeParse(req.body);
      if (!bodyParsed.success) {
        const message = bodyParsed.error.issues.map((i) => i.message).join('; ');
        throw new AppError(message, 400);
      }

      const trip = await this.updateTripService.execute(
        req.user!.id,
        idParsed.data.id,
        bodyParsed.data,
      );
      res.status(200).json(trip);
    } catch (e) {
      next(e);
    }
  };

  delete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = uuidParamSchema.safeParse(req.params);
      if (!parsed.success) {
        const message = parsed.error.issues.map((i) => i.message).join('; ');
        throw new AppError(message, 400);
      }

      await this.deleteTripService.execute(req.user!.id, parsed.data.id);
      res.status(204).send();
    } catch (e) {
      next(e);
    }
  };
}
