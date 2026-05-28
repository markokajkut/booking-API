import { BookableResources } from "./bookable-resources";
import {
  buildCreateBookingSchema,
  resourceIdField,
} from "./swagger-helpers";

const idParam = { $ref: "#/components/schemas/UuidParam" };
const bookingResponse = {
  "application/json": { schema: { $ref: "#/components/schemas/Booking" } },
};

const createBookingDescription = `Submits a new booking request with status **PENDING**.

Use the **resource type** dropdown to pick what you want to book, then choose a specific **resource** from the second dropdown (populated from currently available items in the database).

**Request body**
- \`resourceType\` — one of \`vehicle\`, \`parkingSpot\`, \`meetingRoom\`, \`equipment\`
- \`resourceId\` — UUID of the selected resource (must match the chosen type)

**Validation rules enforced**
- \`startTime\` must be before \`endTime\`
- \`startTime\` must be in the future
- The resource must be available
- Bookings on weekends/holidays are blocked unless the resource has \`allowWeekends: true\`
- Bookings outside 08:00–17:00 are blocked unless the resource has \`allowOutsideWorkingHours: true\`
- Overlapping active bookings (PENDING or CONFIRMED) on the same resource are rejected`;

const buildCreateBookingRequestBody = (resources: BookableResources) => ({
  required: true,
  content: {
    "application/json": {
      schema: {
        oneOf: [
          buildCreateBookingSchema(
            "vehicle",
            "Vehicle booking",
            resourceIdField(resources.vehicles, "vehicle"),
          ),
          buildCreateBookingSchema(
            "parkingSpot",
            "Parking spot booking",
            resourceIdField(resources.parkingSpots, "parking spot"),
          ),
          buildCreateBookingSchema(
            "meetingRoom",
            "Meeting room booking",
            resourceIdField(resources.meetingRooms, "meeting room"),
          ),
          buildCreateBookingSchema(
            "equipment",
            "Office equipment booking",
            resourceIdField(resources.equipment, "equipment item"),
          ),
        ],
        discriminator: {
          propertyName: "resourceType",
        },
      },
    },
  },
});

export const buildBookingPaths = (resources: BookableResources) => ({
  "/bookings/mine": {
    get: {
      tags: ["Bookings"],
      summary: "List my bookings",
      description:
        "Returns all bookings belonging to the authenticated user, ordered by creation date (newest first). Each booking includes the linked resource relation when present.",
      security: [{ cookieAuth: [] }],
      responses: {
        200: {
          description: "User's bookings",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/Booking" },
              },
            },
          },
        },
        401: { description: "Unauthenticated" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/bookings": {
    get: {
      tags: ["Bookings"],
      summary: "List all bookings",
      description:
        "Returns all bookings in the system with user and resource relations loaded. **Admin only.**",
      security: [{ cookieAuth: [] }],
      responses: {
        200: {
          description: "All bookings",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/Booking" },
              },
            },
          },
        },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        500: { description: "Internal server error" },
      },
    },

    post: {
      tags: ["Bookings"],
      summary: "Create a booking request",
      description: createBookingDescription,
      security: [{ cookieAuth: [] }],
      requestBody: buildCreateBookingRequestBody(resources),
      responses: {
        201: {
          description: "Booking created (pending approval)",
          content: bookingResponse,
        },
        400: {
          description: "Validation error or booking rule violation",
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ErrorResponse" },
            },
          },
        },
        401: { description: "Unauthenticated" },
        404: { description: "Resource not found" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/bookings/{id}/cancel": {
    patch: {
      tags: ["Bookings"],
      summary: "Cancel a booking",
      description:
        "Cancels a booking owned by the authenticated user. Cannot cancel bookings that are already cancelled or rejected.",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "Booking cancelled", content: bookingResponse },
        400: {
          description: "Booking is already cancelled or rejected",
        },
        401: { description: "Unauthenticated" },
        403: { description: "You can only cancel your own bookings" },
        404: { description: "Booking not found" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/bookings/{id}/approve": {
    patch: {
      tags: ["Bookings"],
      summary: "Approve a booking",
      description: "Transitions a PENDING booking to CONFIRMED. **Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "Booking approved", content: bookingResponse },
        400: { description: "Only pending bookings can be approved" },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        404: { description: "Booking not found" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/bookings/{id}/reject": {
    patch: {
      tags: ["Bookings"],
      summary: "Reject a booking",
      description: "Transitions a PENDING booking to REJECTED. **Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "Booking rejected", content: bookingResponse },
        400: { description: "Only pending bookings can be rejected" },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        404: { description: "Booking not found" },
        500: { description: "Internal server error" },
      },
    },
  },
});
