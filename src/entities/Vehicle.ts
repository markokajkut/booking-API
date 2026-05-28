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
export class Vehicle {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar" })
  make!: string;

  @Column({ type: "varchar" })
  model!: string;

  @Column({ type: "integer" })
  yearOfManufacture!: number;

  @Column({ type: "varchar" })
  color!: string;

  @Column({ type: "varchar" })
  registrationNumber!: string;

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

  @ManyToOne(() => User, (user: User) => user.vehicles, {
    nullable: true,
    onDelete: "SET NULL",
  })
  user!: User | null;

  @OneToMany(() => Booking, (booking: Booking) => booking.vehicle)
  bookings!: Booking[];
}
