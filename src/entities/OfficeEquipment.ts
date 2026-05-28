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

  @Column({ type: "varchar" })
  serialNumber!: string;

  @Column({ type: "enum", enum: OfficeEquipmentType })
  type!: OfficeEquipmentType;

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

  @ManyToOne(() => User, (user: User) => user.officeEquipments, {
    nullable: true,
    onDelete: "SET NULL",
  })
  user!: User | null;

  @OneToMany(() => Booking, (booking: Booking) => booking.equipment)
  bookings!: Booking[];
}
