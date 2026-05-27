const idParam = { $ref: "#/components/schemas/UuidParam" };

export const holidayPaths = {
  "/holidays": {
    get: {
      tags: ["Holidays"],
      summary: "List all holidays",
      description: "Returns all defined company holidays and non-working days, ordered by date.",
      security: [{ cookieAuth: [] }],
      responses: {
        200: {
          description: "List of holidays",
          content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Holiday" } } } },
        },
        401: { description: "Unauthenticated" },
        500: { description: "Internal server error" },
      },
    },

    post: {
      tags: ["Holidays"],
      summary: "Create a holiday",
      description: "Defines a holiday or non-working day. Bookings will be blocked on this date for resources that do not have `allowWeekends` enabled. **Admin only.**",
      security: [{ cookieAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["date", "name"],
              properties: {
                date: { type: "string", format: "date", example: "2026-12-25" },
                name: { type: "string", example: "Christmas Day" },
              },
            },
          },
        },
      },
      responses: {
        201: { description: "Holiday created", content: { "application/json": { schema: { $ref: "#/components/schemas/Holiday" } } } },
        400: { description: "Validation error" },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        409: { description: "A holiday already exists for this date" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/holidays/{id}": {
    delete: {
      tags: ["Holidays"],
      summary: "Delete a holiday",
      description: "Removes a holiday entry. **Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "Holiday deleted", content: { "application/json": { schema: { $ref: "#/components/schemas/MessageResponse" } } } },
        404: { description: "Holiday not found" },
        500: { description: "Internal server error" },
      },
    },
  },
};
