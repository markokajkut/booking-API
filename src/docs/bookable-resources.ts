import { db } from "@/db";
import { Vehicle } from "@/entities/Vehicle";
import { ParkingSpot } from "@/entities/ParkingSpot";
import { MeetingRoom } from "@/entities/MeetingRoom";
import { OfficeEquipment } from "@/entities/OfficeEquipment";

export type ResourceOption = {
  id: string;
  label: string;
};

export type BookableResources = {
  vehicles: ResourceOption[];
  parkingSpots: ResourceOption[];
  meetingRooms: ResourceOption[];
  equipment: ResourceOption[];
};

export const emptyBookableResources = (): BookableResources => ({
  vehicles: [],
  parkingSpots: [],
  meetingRooms: [],
  equipment: [],
});

export const fetchBookableResources = async (): Promise<BookableResources> => {
  const [vehicles, parkingSpots, meetingRooms, equipment] = await Promise.all([
    db.getRepository(Vehicle).find({
      where: { isAvailable: true },
      order: { make: "ASC", model: "ASC" },
    }),
    db.getRepository(ParkingSpot).find({
      where: { isAvailable: true },
      order: { spotNumber: "ASC" },
    }),
    db.getRepository(MeetingRoom).find({
      where: { isAvailable: true },
      order: { floor: "ASC", roomNumber: "ASC" },
    }),
    db.getRepository(OfficeEquipment).find({
      where: { isAvailable: true },
      order: { type: "ASC", serialNumber: "ASC" },
    }),
  ]);

  return {
    vehicles: vehicles.map((v) => ({
      id: v.id,
      label: `${v.make} ${v.model} (${v.registrationNumber})`,
    })),
    parkingSpots: parkingSpots.map((p) => ({
      id: p.id,
      label: `Spot #${p.spotNumber}`,
    })),
    meetingRooms: meetingRooms.map((m) => ({
      id: m.id,
      label: `Room ${m.roomNumber}, Floor ${m.floor}`,
    })),
    equipment: equipment.map((e) => ({
      id: e.id,
      label: `${e.type} (${e.serialNumber})`,
    })),
  };
};
