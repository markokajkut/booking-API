import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from "typeorm";

import { User } from "./User";
import { Vehicle } from "./Vehicle";
import { ParkingSpot } from "./ParkingSpot";
import { MeetingRoom } from "./MeetingRoom";
import { OfficeEquipment } from "./OfficeEquipment";

export enum BookingStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  REJECTED = "REJECTED",
  CANCELLED = "CANCELLED",
  EXPIRED = "EXPIRED",
}

@Entity()
export class Booking {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  startTime!: Date;

  @Column()
  endTime!: Date;

  @Column({ default: BookingStatus.PENDING })
  status!: BookingStatus;

  @Column({ default: () => "CURRENT_TIMESTAMP" })
  createdAt!: Date;

  @Column({ default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" })
  updatedAt!: Date;

  @ManyToOne(() => User, (user: User) => user.bookings, {
    nullable: true,
    onDelete: "SET NULL",
  })
  user!: User | null;

  @ManyToOne(
    () => OfficeEquipment,
    (equipment: OfficeEquipment) => equipment.bookings,
    { nullable: true, onDelete: "SET NULL" },
  )
  equipment!: OfficeEquipment | null;

  @ManyToOne(
    () => ParkingSpot,
    (parkingSpot: ParkingSpot) => parkingSpot.bookings,
    { nullable: true, onDelete: "SET NULL" },
  )
  parkingSpot!: ParkingSpot | null;

  @ManyToOne(
    () => MeetingRoom,
    (meetingRoom: MeetingRoom) => meetingRoom.bookings,
    { nullable: true, onDelete: "SET NULL" },
  )
  meetingRoom!: MeetingRoom | null;

  @ManyToOne(() => Vehicle, (vehicle: Vehicle) => vehicle.bookings, {
    nullable: true,
    onDelete: "SET NULL",
  })
  vehicle!: Vehicle | null;
}
