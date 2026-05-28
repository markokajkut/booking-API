import "reflect-metadata";
import "dotenv/config";

import { appDataSource } from "@/config/data-source";
import { Role, User } from "@/entities/User";
import { Vehicle } from "@/entities/Vehicle";
import { ParkingSpot } from "@/entities/ParkingSpot";
import { MeetingRoom } from "@/entities/MeetingRoom";
import { OfficeEquipment, OfficeEquipmentType } from "@/entities/OfficeEquipment";
import { hashPassword } from "@/utils/password";

// ── Admin user (matches default Swagger payload) ────────────────────────────

const ADMIN = {
  name: "Jane Doe",
  email: "jane@example.com",
  password: "secret123",
  role: Role.ADMIN,
};

// ── Vehicles ─────────────────────────────────────────────────────────────────

const VEHICLES: Omit<Vehicle, "id" | "createdAt" | "updatedAt" | "user" | "bookings">[] = [
  { make: "Toyota",     model: "Camry",      yearOfManufacture: 2022, color: "White",  registrationNumber: "AA-001", isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { make: "Toyota",     model: "RAV4",       yearOfManufacture: 2023, color: "Black",  registrationNumber: "AA-002", isAvailable: true,  allowOutsideWorkingHours: true,  allowWeekends: false },
  { make: "Volkswagen", model: "Passat",     yearOfManufacture: 2021, color: "Silver", registrationNumber: "AA-003", isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: true  },
  { make: "Volkswagen", model: "Golf",       yearOfManufacture: 2022, color: "Blue",   registrationNumber: "AA-004", isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { make: "Ford",       model: "Focus",      yearOfManufacture: 2021, color: "Red",    registrationNumber: "AA-005", isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { make: "Ford",       model: "Transit",    yearOfManufacture: 2020, color: "White",  registrationNumber: "AA-006", isAvailable: true,  allowOutsideWorkingHours: true,  allowWeekends: true  },
  { make: "BMW",        model: "3 Series",   yearOfManufacture: 2023, color: "Black",  registrationNumber: "AA-007", isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { make: "Audi",       model: "A4",         yearOfManufacture: 2022, color: "Grey",   registrationNumber: "AA-008", isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { make: "Mercedes",   model: "Sprinter",   yearOfManufacture: 2021, color: "White",  registrationNumber: "AA-009", isAvailable: false, allowOutsideWorkingHours: false, allowWeekends: false },
  { make: "Škoda",      model: "Octavia",    yearOfManufacture: 2023, color: "Green",  registrationNumber: "AA-010", isAvailable: true,  allowOutsideWorkingHours: true,  allowWeekends: false },
];

// ── Parking spots ─────────────────────────────────────────────────────────────

const PARKING_SPOTS: Omit<ParkingSpot, "id" | "createdAt" | "updatedAt" | "user" | "bookings">[] =
  Array.from({ length: 10 }, (_, i) => ({
    spotNumber: i + 1,
    isAvailable: true,
    allowOutsideWorkingHours: i < 3,
    allowWeekends: i < 2,
  }));

// ── Meeting rooms ─────────────────────────────────────────────────────────────

const MEETING_ROOMS: Omit<MeetingRoom, "id" | "createdAt" | "updatedAt" | "user" | "bookings">[] = [
  { roomNumber: 1,  floor: 1, isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { roomNumber: 2,  floor: 1, isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { roomNumber: 3,  floor: 1, isAvailable: true,  allowOutsideWorkingHours: true,  allowWeekends: false },
  { roomNumber: 4,  floor: 2, isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { roomNumber: 5,  floor: 2, isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { roomNumber: 6,  floor: 2, isAvailable: true,  allowOutsideWorkingHours: true,  allowWeekends: true  },
  { roomNumber: 7,  floor: 3, isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { roomNumber: 8,  floor: 3, isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: true  },
  { roomNumber: 9,  floor: 4, isAvailable: true,  allowOutsideWorkingHours: true,  allowWeekends: true  },
  { roomNumber: 10, floor: 4, isAvailable: false, allowOutsideWorkingHours: false, allowWeekends: false },
];

// ── Office equipment ──────────────────────────────────────────────────────────

const EQUIPMENT: Omit<OfficeEquipment, "id" | "createdAt" | "updatedAt" | "user" | "bookings">[] = [
  { serialNumber: "LAP-001", type: OfficeEquipmentType.LAPTOP,    isAvailable: true,  allowOutsideWorkingHours: true,  allowWeekends: true  },
  { serialNumber: "LAP-002", type: OfficeEquipmentType.LAPTOP,    isAvailable: true,  allowOutsideWorkingHours: true,  allowWeekends: true  },
  { serialNumber: "LAP-003", type: OfficeEquipmentType.LAPTOP,    isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { serialNumber: "PRN-001", type: OfficeEquipmentType.PRINTER,   isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { serialNumber: "PRN-002", type: OfficeEquipmentType.PRINTER,   isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { serialNumber: "PRJ-001", type: OfficeEquipmentType.PROJECTOR, isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { serialNumber: "PRJ-002", type: OfficeEquipmentType.PROJECTOR, isAvailable: false, allowOutsideWorkingHours: false, allowWeekends: false },
  { serialNumber: "SCN-001", type: OfficeEquipmentType.SCANNER,   isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { serialNumber: "CPR-001", type: OfficeEquipmentType.COPIER,    isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
  { serialNumber: "DSK-001", type: OfficeEquipmentType.DESK,      isAvailable: true,  allowOutsideWorkingHours: false, allowWeekends: false },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function log(msg: string) {
  console.log(`  ${msg}`);
}

// ── Main ──────────────────────────────────────────────────────────────────────

async function seed() {
  await appDataSource.initialize();

  // Admin user (idempotent — skip if email already exists)
  console.log("\n👤 Admin user");
  const userRepo = appDataSource.getRepository(User);
  const existing = await userRepo.findOne({ where: { email: ADMIN.email } });
  if (existing) {
    log(`Skipped — ${ADMIN.email} already exists (id: ${existing.id})`);
  } else {
    const admin = userRepo.create({
      ...ADMIN,
      password: hashPassword(ADMIN.password),
    });
    await userRepo.save(admin);
    log(`Created  — ${admin.email} (id: ${admin.id})`);
  }

  // Vehicles
  console.log("\n🚗 Vehicles");
  const vehicleRepo = appDataSource.getRepository(Vehicle);
  for (const v of VEHICLES) {
    const exists = await vehicleRepo.findOne({
      where: { registrationNumber: v.registrationNumber },
    });
    if (exists) {
      log(`Skipped  — ${v.registrationNumber} already exists`);
    } else {
      const entity = vehicleRepo.create(v);
      await vehicleRepo.save(entity);
      log(`Created  — ${v.make} ${v.model} (${v.registrationNumber})`);
    }
  }

  // Parking spots
  console.log("\n🅿️  Parking spots");
  const spotRepo = appDataSource.getRepository(ParkingSpot);
  for (const s of PARKING_SPOTS) {
    const exists = await spotRepo.findOne({ where: { spotNumber: s.spotNumber } });
    if (exists) {
      log(`Skipped  — spot #${s.spotNumber} already exists`);
    } else {
      const entity = spotRepo.create(s);
      await spotRepo.save(entity);
      log(`Created  — spot #${s.spotNumber}`);
    }
  }

  // Meeting rooms
  console.log("\n🚪 Meeting rooms");
  const roomRepo = appDataSource.getRepository(MeetingRoom);
  for (const r of MEETING_ROOMS) {
    const exists = await roomRepo.findOne({
      where: { roomNumber: r.roomNumber, floor: r.floor },
    });
    if (exists) {
      log(`Skipped  — room ${r.roomNumber} (floor ${r.floor}) already exists`);
    } else {
      const entity = roomRepo.create(r);
      await roomRepo.save(entity);
      log(`Created  — room ${r.roomNumber}, floor ${r.floor}`);
    }
  }

  // Office equipment
  console.log("\n🖨️  Office equipment");
  const equipRepo = appDataSource.getRepository(OfficeEquipment);
  for (const e of EQUIPMENT) {
    const exists = await equipRepo.findOne({ where: { serialNumber: e.serialNumber } });
    if (exists) {
      log(`Skipped  — ${e.serialNumber} already exists`);
    } else {
      const entity = equipRepo.create(e);
      await equipRepo.save(entity);
      log(`Created  — ${e.type} (${e.serialNumber})`);
    }
  }

  console.log("\n✅ Seed complete.\n");
  await appDataSource.destroy();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
