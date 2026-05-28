import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from "typeorm";

import { User } from "./User";
import { Booking } from "./Booking";

@Entity()
export class ParkingSpot {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "integer" })
  spotNumber!: number;

  @Column({ type: "boolean", default: true })
  isAvailable!: boolean;

  @Column({ type: "boolean", default: false })
  allowOutsideWorkingHours!: boolean;

  @Column({ type: "boolean", default: false })
  allowWeekends!: boolean;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdAt!: Date;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" })
  updatedAt!: Date;

  @ManyToOne(() => User, (user: User) => user.parkingSpots, {
    nullable: true,
    onDelete: "SET NULL",
  })
  user!: User | null;

  @OneToMany(() => Booking, (booking: Booking) => booking.parkingSpot)
  bookings!: Booking[];
}
