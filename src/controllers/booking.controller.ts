import StatusCodes from "http-status";
import { Request, Response } from "express";

import { db } from "@/db";
import { User } from "@/entities/User";
import { Vehicle } from "@/entities/Vehicle";
import { ParkingSpot } from "@/entities/ParkingSpot";
import { MeetingRoom } from "@/entities/MeetingRoom";
import { ResourceType } from "@/booking/booking.types";
import { Booking, BookingStatus } from "@/entities/Booking";
import { OfficeEquipment } from "@/entities/OfficeEquipment";
import { validateBooking, BookableResource } from "@/utils/booking.utils";

const resolveResource = async (
  resourceType: ResourceType,
  resourceId: string,
): Promise<{
  resource: BookableResource | null;
  relation: ResourceType;
}> => {
  switch (resourceType) {
    case ResourceType.VEHICLE: {
      const resource = await db
        .getRepository(Vehicle)
        .findOne({ where: { id: resourceId } });
      return { resource, relation: ResourceType.VEHICLE };
    }
    case ResourceType.PARKING_SPOT: {
      const resource = await db
        .getRepository(ParkingSpot)
        .findOne({ where: { id: resourceId } });
      return { resource, relation: ResourceType.PARKING_SPOT };
    }
    case ResourceType.MEETING_ROOM: {
      const resource = await db
        .getRepository(MeetingRoom)
        .findOne({ where: { id: resourceId } });
      return { resource, relation: ResourceType.MEETING_ROOM };
    }
    case ResourceType.EQUIPMENT: {
      const resource = await db
        .getRepository(OfficeEquipment)
        .findOne({ where: { id: resourceId } });
      return { resource, relation: ResourceType.EQUIPMENT };
    }
  }
};

export const listMyBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await db.getRepository(Booking).find({
      where: { user: { id: req.user!.id } },
      relations: {
        vehicle: true,
        parkingSpot: true,
        meetingRoom: true,
        equipment: true,
      },
      order: { createdAt: "DESC" },
    });
    return res.status(StatusCodes.OK).json(bookings);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch bookings" });
  }
};

export const listAllBookings = async (_req: Request, res: Response) => {
  try {
    const bookings = await db.getRepository(Booking).find({
      relations: {
        user: true,
        vehicle: true,
        parkingSpot: true,
        meetingRoom: true,
        equipment: true,
      },
      order: { createdAt: "DESC" },
    });
    return res.status(StatusCodes.OK).json(bookings);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to fetch bookings" });
  }
};

export const createBooking = async (req: Request, res: Response) => {
  try {
    const {
      resourceType,
      resourceId,
      startTime: startStr,
      endTime: endStr,
    } = req.body as {
      resourceType: ResourceType;
      resourceId: string;
      startTime: string;
      endTime: string;
    };

    const startTime = new Date(startStr);
    const endTime = new Date(endStr);

    const { resource, relation } = await resolveResource(
      resourceType,
      resourceId,
    );
    if (!resource) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Resource not found" });
    }

    const validation = await validateBooking({
      startTime,
      endTime,
      resource,
      resourceRelation: relation,
    });

    if (!validation.valid) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: validation.error });
    }

    const user = await db
      .getRepository(User)
      .findOne({ where: { id: req.user!.id } });

    const booking = db.getRepository(Booking).create({
      startTime,
      endTime,
      status: BookingStatus.PENDING,
      user,
      [relation]: resource,
    });

    await db.getRepository(Booking).save(booking);
    return res.status(StatusCodes.CREATED).json(booking);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to create booking" });
  }
};

export const cancelBooking = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };

    const booking = await db.getRepository(Booking).findOne({
      where: { id },
      relations: { user: true },
    });

    if (!booking) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Booking not found" });
    }

    if (booking.user?.id !== req.user!.id) {
      return res
        .status(StatusCodes.FORBIDDEN)
        .json({ error: "You can only cancel your own bookings" });
    }

    if (booking.status === BookingStatus.CANCELLED) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Booking is already cancelled" });
    }

    if (booking.status === BookingStatus.REJECTED) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Cannot cancel a rejected booking" });
    }

    booking.status = BookingStatus.CANCELLED;
    await db.getRepository(Booking).save(booking);
    return res.status(StatusCodes.OK).json(booking);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to cancel booking" });
  }
};

export const approveBooking = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };

    const booking = await db.getRepository(Booking).findOne({ where: { id } });
    if (!booking) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Booking not found" });
    }

    if (booking.status !== BookingStatus.PENDING) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Only pending bookings can be approved" });
    }

    booking.status = BookingStatus.CONFIRMED;
    await db.getRepository(Booking).save(booking);
    return res.status(StatusCodes.OK).json(booking);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to approve booking" });
  }
};

export const rejectBooking = async (req: Request, res: Response) => {
  try {
    const { id } = req.params as { id: string };

    const booking = await db.getRepository(Booking).findOne({ where: { id } });
    if (!booking) {
      return res
        .status(StatusCodes.NOT_FOUND)
        .json({ error: "Booking not found" });
    }

    if (booking.status !== BookingStatus.PENDING) {
      return res
        .status(StatusCodes.BAD_REQUEST)
        .json({ error: "Only pending bookings can be rejected" });
    }

    booking.status = BookingStatus.REJECTED;
    await db.getRepository(Booking).save(booking);
    return res.status(StatusCodes.OK).json(booking);
  } catch {
    return res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: "Failed to reject booking" });
  }
};
