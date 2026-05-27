import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from "typeorm";

import { User } from "./User";
import { Booking } from "./Booking";

export enum OfficeEquipmentType {
  PRINTER = "printer",
  SCANNER = "scanner",
  COPIER = "copier",
  PROJECTOR = "projector",
  LAPTOP = "laptop",
  DESK = "desk",
  CHAIR = "chair",
  TABLE = "table",
  OTHER = "other",
}

@Entity()
export class OfficeEquipment {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column()
  serialNumber!: string;

  @Column()
  type!: OfficeEquipmentType;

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

  @ManyToOne(() => User, (user: User) => user.officeEquipments, {
    nullable: true,
    onDelete: "SET NULL",
  })
  user!: User | null;

  @OneToMany(() => Booking, (booking: Booking) => booking.equipment)
  bookings!: Booking[];
}
