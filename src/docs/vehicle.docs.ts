const idParam = { $ref: "#/components/schemas/UuidParam" };
const vehicleBody = {
  type: "object",
  properties: {
    make:                     { type: "string", example: "Toyota" },
    model:                    { type: "string", example: "Camry" },
    yearOfManufacture:        { type: "integer", example: 2022 },
    color:                    { type: "string", example: "Blue" },
    registrationNumber:       { type: "string", example: "ABC-1234" },
    isAvailable:              { type: "boolean" },
    allowOutsideWorkingHours: { type: "boolean", description: "Allow bookings outside 08:00–17:00" },
    allowWeekends:            { type: "boolean", description: "Allow bookings on weekends and holidays" },
  },
};

export const vehiclePaths = {
  "/vehicles": {
    get: {
      tags: ["Vehicles"],
      summary: "List all vehicles",
      description: "Returns every vehicle regardless of availability. **Admin only.**",
      security: [{ cookieAuth: [] }],
      responses: {
        200: { description: "List of vehicles", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/Vehicle" } } } } },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        500: { description: "Internal server error" },
      },
    },

    post: {
      tags: ["Vehicles"],
      summary: "Create a vehicle",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              ...vehicleBody,
              required: ["make", "model", "yearOfManufacture", "color", "registrationNumber"],
            },
          },
        },
      },
      responses: {
        201: { description: "Vehicle created", content: { "application/json": { schema: { $ref: "#/components/schemas/Vehicle" } } } },
        400: { description: "Validation error" },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/vehicles/available": {
    get: {
      tags: ["Vehicles"],
      summary: "List available vehicles",
      description:
        "Returns vehicles where `isAvailable` is `true`. Any authenticated user can use this when choosing a resource to book.",
      security: [{ cookieAuth: [] }],
      responses: {
        200: {
          description: "Available vehicles",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/Vehicle" },
              },
            },
          },
        },
        401: { description: "Unauthenticated" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/vehicles/{id}": {
    get: {
      tags: ["Vehicles"],
      summary: "Get a vehicle by ID",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "Vehicle found", content: { "application/json": { schema: { $ref: "#/components/schemas/Vehicle" } } } },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        404: { description: "Vehicle not found" },
        500: { description: "Internal server error" },
      },
    },

    put: {
      tags: ["Vehicles"],
      summary: "Update a vehicle",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      requestBody: { required: true, content: { "application/json": { schema: vehicleBody } } },
      responses: {
        200: { description: "Vehicle updated", content: { "application/json": { schema: { $ref: "#/components/schemas/Vehicle" } } } },
        404: { description: "Vehicle not found" },
        500: { description: "Internal server error" },
      },
    },

    delete: {
      tags: ["Vehicles"],
      summary: "Delete a vehicle",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "Vehicle deleted", content: { "application/json": { schema: { $ref: "#/components/schemas/MessageResponse" } } } },
        404: { description: "Vehicle not found" },
        500: { description: "Internal server error" },
      },
    },
  },
};
