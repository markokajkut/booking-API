import cron from "node-cron";
import { LessThan, In } from "typeorm";

import { db } from "@/db";
import { Booking, BookingStatus } from "@/entities/Booking";

const STALE_THRESHOLD_HOURS = 48;

/**
 * Job 1 — Reject stale pending bookings.
 * Runs every hour. Any booking still PENDING after 48 hours is automatically REJECTED.
 */
const rejectStalePendingBookings = async (): Promise<void> => {
  const cutoff = new Date(Date.now() - STALE_THRESHOLD_HOURS * 60 * 60 * 1000);

  const stale = await db.getRepository(Booking).find({
    where: {
      status: BookingStatus.PENDING,
      createdAt: LessThan(cutoff),
    },
  });

  if (stale.length === 0) return;

  await db.getRepository(Booking).update(
    stale.map((b) => b.id),
    { status: BookingStatus.REJECTED },
  );

  console.log(
    `[job:stale-bookings] Rejected ${stale.length} pending booking(s) older than ${STALE_THRESHOLD_HOURS}h`,
  );
};

/**
 * Job 2 — Expire past confirmed bookings.
 * Runs every 15 minutes. Any CONFIRMED booking whose endTime is in the past is marked EXPIRED.
 */
const expirePastBookings = async (): Promise<void> => {
  const now = new Date();

  const expired = await db.getRepository(Booking).find({
    where: {
      status: In([BookingStatus.CONFIRMED, BookingStatus.PENDING]),
      endTime: LessThan(now),
    },
  });

  if (expired.length === 0) return;

  await db.getRepository(Booking).update(
    expired.map((b) => b.id),
    { status: BookingStatus.EXPIRED },
  );

  console.log(
    `[job:expire-bookings] Marked ${expired.length} booking(s) as EXPIRED`,
  );
};

export const registerBookingJobs = (): void => {
  // Every hour at :00 — reject bookings pending for more than 48 h
  cron.schedule("0 * * * *", async () => {
    console.log("[job:stale-bookings] Running...");
    try {
      await rejectStalePendingBookings();
    } catch (err) {
      console.error("[job:stale-bookings] Error:", err);
    }
  });

  // Every 15 minutes — expire confirmed/pending bookings whose end time has passed
  cron.schedule("*/15 * * * *", async () => {
    console.log("[job:expire-bookings] Running...");
    try {
      await expirePastBookings();
    } catch (err) {
      console.error("[job:expire-bookings] Error:", err);
    }
  });

  console.log("[jobs] Booking background jobs registered");
};
