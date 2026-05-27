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

  @Column()
  make!: string;

  @Column()
  model!: string;

  @Column({ type: "integer" })
  yearOfManufacture!: number;

  @Column()
  color!: string;

  @Column()
  registrationNumber!: string;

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

  @ManyToOne(() => User, (user: User) => user.vehicles, {
    nullable: true,
    onDelete: "SET NULL",
  })
  user!: User | null;

  @OneToMany(() => Booking, (booking: Booking) => booking.vehicle)
  bookings!: Booking[];
}
