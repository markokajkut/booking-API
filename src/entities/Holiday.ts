import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Holiday {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "date", unique: true })
  date!: string;

  @Column({ type: "varchar" })
  name!: string;

  @Column({ type: "timestamp", default: () => "CURRENT_TIMESTAMP" })
  createdAt!: Date;
}
