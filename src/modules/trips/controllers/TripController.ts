import { Request, Response, NextFunction } from 'express';
import z from 'zod';
import { AppError } from '../../../middlewares/errorHandler.js';
import { CreateTripService } from '../services/CreateTripService.js';

const createTripSchema = z.object({
  destination: z.string().min(2, 'Destination must have at least 2 characters'),
  country: z.string().min(2, 'Country must have at least 2 characters'),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'startDate must follow YYYY-MM-DD'),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'endDate must follow YYYY-MM-DD'),
});

export class TripController {
  constructor(private createTripService: CreateTripService) {}

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = createTripSchema.safeParse(req.body);
      if (!parsed.success) {
        const message = parsed.error.issues.map((i) => i.message).join('; ');
        throw new AppError(message, 400);
      }

      const trip = await this.createTripService.execute(parsed.data);
      res.status(201).json(trip);
    } catch (e) {
      next(e);
    }
  };
}
