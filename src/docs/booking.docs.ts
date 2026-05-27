const idParam = { $ref: "#/components/schemas/UuidParam" };
const bookingResponse = { "application/json": { schema: { $ref: "#/components/schemas/Booking" } } };

export const bookingPaths = {
  "/bookings/mine": {
    get: {
      tags: ["Bookings"],
      summary: "List my bookings",
      description: "Returns all bookings belonging to the authenticated user, ordered by creation date.",
      security: [{ cookieAuth: [] }],
      responses: {
        200: {
          description: "User's bookings",
          content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Booking" } } } },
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
      description: "Returns all bookings in the system. **Admin only.**",
      security: [{ cookieAuth: [] }],
      responses: {
        200: {
          description: "All bookings",
          content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Booking" } } } },
        },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        500: { description: "Internal server error" },
      },
    },

    post: {
      tags: ["Bookings"],
      summary: "Create a booking request",
      description: `Submits a new booking request with status **PENDING**.

**Validation rules enforced:**
- \`startTime\` must be before \`endTime\`
- \`startTime\` must be in the future
- The resource must be available
- Bookings on weekends/holidays are blocked unless the resource has \`allowWeekends: true\`
- Bookings outside 08:00–17:00 are blocked unless the resource has \`allowOutsideWorkingHours: true\`
- Overlapping active bookings (PENDING or CONFIRMED) on the same resource are rejected`,
      security: [{ cookieAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["resourceType", "resourceId", "startTime", "endTime"],
              properties: {
                resourceType: { $ref: "#/components/schemas/ResourceType" },
                resourceId:   { type: "string", format: "uuid" },
                startTime:    { type: "string", format: "date-time", example: "2026-06-10T09:00:00.000Z" },
                endTime:      { type: "string", format: "date-time", example: "2026-06-10T11:00:00.000Z" },
              },
            },
          },
        },
      },
      responses: {
        201: { description: "Booking created (pending approval)", content: bookingResponse },
        400: { description: "Validation error or booking rule violation", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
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
      description: "Cancels a booking. Users may only cancel their own bookings.",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "Booking cancelled", content: bookingResponse },
        400: { description: "Booking is already cancelled or rejected" },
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
};
