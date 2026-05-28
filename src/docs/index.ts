import { PORT } from "@/config/env";
import { schemas } from "./schemas.docs";
import { authPaths } from "./auth.docs";
import { userPaths } from "./user.docs";
import { buildBookingPaths } from "./booking.docs";
import { vehiclePaths } from "./vehicle.docs";
import { parkingSpotPaths } from "./parkingSpot.docs";
import { meetingRoomPaths } from "./meetingRoom.docs";
import { officeEquipmentPaths } from "./officeEquipment.docs";
import { holidayPaths } from "./holiday.docs";
import {
  emptyBookableResources,
  fetchBookableResources,
} from "./bookable-resources";

const infoDescription = `
## Overview
REST API for managing resource bookings within a company.

Users can browse available resources (vehicles, parking spots, meeting rooms, office equipment), submit booking requests, and manage their own reservations.

Administrators can approve or reject booking requests, manage all resources, and define company holidays.

## Authentication
All protected endpoints require a valid JWT issued at login or registration.  
Tokens are stored in **HTTP-only cookies** (\`access_token\`, \`refresh_token\`).  
When the access token expires, the refresh token is used automatically to reissue both tokens.

Use \`GET /auth/me\` to retrieve the currently authenticated user's profile.

## Creating a booking
Send \`POST /bookings\` with:
- \`resourceType\` — \`vehicle\`, \`parkingSpot\`, \`meetingRoom\`, or \`equipment\`
- \`resourceId\` — UUID of the resource to book (must match the selected type)
- \`startTime\` / \`endTime\` — ISO 8601 datetimes

In Swagger UI, the create-booking form provides dropdowns for resource type and available resources loaded from the database.

## Browsing bookable resources
Each resource type exposes a dedicated **available** endpoint for authenticated users:
- \`GET /vehicles/available\`
- \`GET /parking-spots/available\`
- \`GET /meeting-rooms/available\`
- \`GET /equipment/available\`

These return only items with \`isAvailable: true\` and are intended for booking flows. Full resource lists (including unavailable items) are admin-only where noted.

## Booking Rules
- Start time must be before end time
- Bookings cannot be created in the past
- Weekends and company holidays are blocked by default
- Working hours are enforced by default (08:00 – 17:00)
- Resources can individually opt in to \`allowWeekends\` or \`allowOutsideWorkingHours\`
- Overlapping active (PENDING / CONFIRMED) bookings for the same resource are rejected

## Background Jobs
- **Every hour** — pending bookings older than 48 h are automatically rejected
- **Every 15 minutes** — confirmed/pending bookings whose end time has passed are marked as expired
`.trim();

export const buildSwaggerSpec = async () => {
  const bookableResources = await fetchBookableResources().catch(
    () => emptyBookableResources(),
  );

  return {
    openapi: "3.0.3",

    info: {
      title: "Booking API",
      version: "1.0.0",
      description: infoDescription,
      contact: {
        name: "Booking API Support",
      },
    },

    servers: [
      { url: `http://localhost:${PORT}`, description: "Local development" },
    ],

    tags: [
      {
        name: "Auth",
        description: "Registration, login, logout, and current user profile",
      },
      { name: "Users", description: "User management (admin)" },
      {
        name: "Bookings",
        description:
          "Create, view, cancel, approve, and reject resource bookings",
      },
      { name: "Vehicles", description: "Company vehicle management" },
      { name: "Parking Spots", description: "Parking spot management" },
      { name: "Meeting Rooms", description: "Meeting room management" },
      {
        name: "Office Equipment",
        description: "Office equipment management",
      },
      {
        name: "Holidays",
        description: "Company holiday / non-working day management",
      },
    ],

    paths: {
      ...authPaths,
      ...userPaths,
      ...buildBookingPaths(bookableResources),
      ...vehiclePaths,
      ...parkingSpotPaths,
      ...meetingRoomPaths,
      ...officeEquipmentPaths,
      ...holidayPaths,
    },

    components: {
      schemas,
      securitySchemes: {
        cookieAuth: {
          type: "apiKey",
          in: "cookie",
          name: "access_token",
          description:
            "JWT stored in the `access_token` HTTP-only cookie. Obtained via `/auth/login` or `/auth/register`.",
        },
      },
    },
  };
};
