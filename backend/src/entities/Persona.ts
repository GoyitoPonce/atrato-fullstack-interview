import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn
} from "typeorm";

export class CardInfo {
  @Column({ name: "card_number", type: "varchar", length: 32 })
  number!: string;

  @Column({ name: "card_type", type: "varchar", length: 50 })
  type!: string;

  @Column({ name: "card_cvv", type: "varchar", length: 8 })
  cvv!: string;

  @Column({ name: "card_pin", type: "varchar", length: 16 })
  pin!: string;

  @Column({ name: "card_expiration", type: "datetime" })
  expiration!: Date;
}

@Entity({ name: "personas" })
export class Persona {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", length: 255, unique: true })
  email!: string;

  @Column({ type: "varchar", length: 32 })
  phone!: string;

  @Column({ type: "varchar", length: 100 })
  name!: string;

  // 👇 Aquí el fix importante
  @Column({ type: "varchar", length: 100, nullable: true })
  middleName!: string | null;

  @Column({ type: "varchar", length: 100 })
  fLastName!: string;

  @Column({ type: "varchar", length: 100 })
  sLastName!: string;

  // Si la guardas como string YYYY-MM-DD, declara type: "date" y propiedad como string
  @Column({ type: "date" })
  birthday!: string;

  @Column({
    type: "enum",
    enum: ["PENDIENTE", "APROBADO", "RECHAZADO"],
    default: "PENDIENTE"
  })
  status!: "PENDIENTE" | "APROBADO" | "RECHAZADO";

  @Column({ type: "varchar", length: 100 })
  assignedAnalyst!: string;

  @Column(() => CardInfo)
  cardInfo!: CardInfo;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}
