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

  @Column()
  spotNumber!: number;

  @Column({ default: true })
  isAvailable!: boolean;

  @Column({ default: false })
  allowOutsideWorkingHours!: boolean;

  @Column({ default: false })
  allowWeekends!: boolean;

  @Column({ default: () => "CURRENT_TIMESTAMP" })
  createdAt!: Date;

  @Column({ default: () => "CURRENT_TIMESTAMP", onUpdate: "CURRENT_TIMESTAMP" })
  updatedAt!: Date;

  @ManyToOne(() => User, (user: User) => user.parkingSpots, {
    nullable: true,
    onDelete: "SET NULL",
  })
  user!: User | null;

  @OneToMany(() => Booking, (booking: Booking) => booking.parkingSpot)
  bookings!: Booking[];
}
