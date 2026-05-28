import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from "typeorm";

import { Vehicle } from "./Vehicle";
import { Booking } from "./Booking";
import { ParkingSpot } from "./ParkingSpot";
import { MeetingRoom } from "./MeetingRoom";
import { OfficeEquipment } from "./OfficeEquipment";

export enum Role {
  USER = "USER",
  ADMIN = "ADMIN",
}

@Entity()
export class User {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "varchar", unique: true })
  email!: string;

  @Column({ type: "varchar", select: false })
  password!: string;

  @Column({ type: "enum", enum: Role, default: Role.USER })
  role!: Role;

  @Column({ type: "boolean", default: true })
  isActive!: boolean;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdAt!: Date;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" })
  updatedAt!: Date;

  @OneToMany(() => Vehicle, (vehicle: Vehicle) => vehicle.user)
  vehicles!: Vehicle[];

  @OneToMany(() => ParkingSpot, (parkingSpot: ParkingSpot) => parkingSpot.user)
  parkingSpots!: ParkingSpot[];

  @OneToMany(() => MeetingRoom, (meetingRoom: MeetingRoom) => meetingRoom.user)
  meetingRooms!: MeetingRoom[];

  @OneToMany(
    () => OfficeEquipment,
    (officeEquipment: OfficeEquipment) => officeEquipment.user,
  )
  officeEquipments!: OfficeEquipment[];

  @OneToMany(() => Booking, (booking: Booking) => booking.user)
  bookings!: Booking[];
}
