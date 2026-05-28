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
export class MeetingRoom {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "integer" })
  roomNumber!: number;

  @Column({ type: "integer" })
  floor!: number;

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

  @ManyToOne(() => User, (user: User) => user.meetingRooms, {
    nullable: true,
    onDelete: "SET NULL",
  })
  user!: User | null;

  @OneToMany(() => Booking, (booking: Booking) => booking.meetingRoom)
  bookings!: Booking[];
}
