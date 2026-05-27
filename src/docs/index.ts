import { schemas } from "./schemas.docs";
import { authPaths } from "./auth.docs";
import { userPaths } from "./user.docs";
import { bookingPaths } from "./booking.docs";
import { vehiclePaths } from "./vehicle.docs";
import { parkingSpotPaths } from "./parkingSpot.docs";
import { meetingRoomPaths } from "./meetingRoom.docs";
import { officeEquipmentPaths } from "./officeEquipment.docs";
import { holidayPaths } from "./holiday.docs";

export const swaggerSpec = {
  openapi: "3.0.3",

  info: {
    title: "Booking API",
    version: "1.0.0",
    description: `
## Overview
REST API for managing resource bookings within a company.

Users can browse available resources (vehicles, parking spots, meeting rooms, office equipment), submit booking requests, and manage their own reservations.

Administrators can approve or reject booking requests, manage all resources, and define company holidays.

## Authentication
All protected endpoints require a valid JWT issued at login or registration.  
Tokens are stored in **HTTP-only cookies** (\`access_token\`, \`refresh_token\`).  
When the access token expires, the refresh token is used automatically to reissue both tokens.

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
    `.trim(),
    contact: {
      name: "Booking API Support",
    },
  },

  servers: [
    { url: "http://localhost:3000", description: "Local development" },
  ],

  tags: [
    { name: "Auth",             description: "Registration, login, logout" },
    { name: "Users",            description: "User management (admin)" },
    { name: "Bookings",         description: "Create, view, cancel, approve, reject bookings" },
    { name: "Vehicles",         description: "Company vehicle management" },
    { name: "Parking Spots",    description: "Parking spot management" },
    { name: "Meeting Rooms",    description: "Meeting room management" },
    { name: "Office Equipment", description: "Office equipment management" },
    { name: "Holidays",         description: "Company holiday / non-working day management" },
  ],

  paths: {
    ...authPaths,
    ...userPaths,
    ...bookingPaths,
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
        description: "JWT stored in the `access_token` HTTP-only cookie. Obtained via `/auth/login` or `/auth/register`.",
      },
    },
  },
};
