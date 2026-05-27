import { db } from "@/db";
import { Holiday } from "@/entities/Holiday";
import { Booking, BookingStatus } from "@/entities/Booking";

const WORK_START = 8;
const WORK_END = 17;

export interface BookableResource {
  id: string;
  isAvailable: boolean;
  allowOutsideWorkingHours: boolean;
  allowWeekends: boolean;
}

export type ResourceRelation =
  | "vehicle"
  | "parkingSpot"
  | "meetingRoom"
  | "equipment";

export interface BookingValidationInput {
  startTime: Date;
  endTime: Date;
  resource: BookableResource;
  resourceRelation: ResourceRelation;
  excludeBookingId?: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

const isWeekend = (date: Date): boolean => {
  const day = date.getDay();
  return day === 0 || day === 6;
};

const isHoliday = async (date: Date): Promise<boolean> => {
  const dateStr = date.toISOString().slice(0, 10);
  const holiday = await db
    .getRepository(Holiday)
    .findOne({ where: { date: dateStr } });
  return holiday !== null;
};

const isWithinWorkingHours = (start: Date, end: Date): boolean => {
  const startH = start.getHours() + start.getMinutes() / 60;
  const endH = end.getHours() + end.getMinutes() / 60;
  return startH >= WORK_START && endH <= WORK_END && startH < endH;
};

const hasOverlap = async (
  resourceRelation: ResourceRelation,
  resourceId: string,
  startTime: Date,
  endTime: Date,
  excludeBookingId?: string,
): Promise<boolean> => {
  const qb = db
    .getRepository(Booking)
    .createQueryBuilder("b")
    .innerJoin(`b.${resourceRelation}`, "r", "r.id = :resourceId", {
      resourceId,
    })
    .where("b.status IN (:...statuses)", {
      statuses: [BookingStatus.PENDING, BookingStatus.CONFIRMED],
    })
    .andWhere("b.startTime < :endTime", { endTime })
    .andWhere("b.endTime > :startTime", { startTime });

  if (excludeBookingId) {
    qb.andWhere("b.id != :excludeBookingId", { excludeBookingId });
  }

  const count = await qb.getCount();
  return count > 0;
};

export const validateBooking = async (
  input: BookingValidationInput,
): Promise<ValidationResult> => {
  const { startTime, endTime, resource, resourceRelation, excludeBookingId } =
    input;

  if (startTime >= endTime) {
    return { valid: false, error: "Start time must be before end time" };
  }

  if (startTime <= new Date()) {
    return { valid: false, error: "Bookings cannot be created in the past" };
  }

  if (!resource.isAvailable) {
    return { valid: false, error: "Resource is not available" };
  }

  const weekend = isWeekend(startTime);
  if (weekend && !resource.allowWeekends) {
    return {
      valid: false,
      error: "This resource cannot be booked on weekends",
    };
  }

  const holiday = await isHoliday(startTime);
  if (holiday && !resource.allowWeekends) {
    return {
      valid: false,
      error: "This resource cannot be booked on holidays",
    };
  }

  if (
    !resource.allowOutsideWorkingHours &&
    !isWithinWorkingHours(startTime, endTime)
  ) {
    return {
      valid: false,
      error:
        "This resource can only be booked during working hours (08:00–17:00)",
    };
  }

  const overlap = await hasOverlap(
    resourceRelation,
    resource.id,
    startTime,
    endTime,
    excludeBookingId,
  );
  if (overlap) {
    return {
      valid: false,
      error: "This resource is already booked for the selected time slot",
    };
  }

  return { valid: true };
};
