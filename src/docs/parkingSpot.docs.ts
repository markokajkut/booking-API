const idParam = { $ref: "#/components/schemas/UuidParam" };
const spotBody = {
  type: "object",
  properties: {
    spotNumber:               { type: "integer", example: 42 },
    isAvailable:              { type: "boolean" },
    allowOutsideWorkingHours: { type: "boolean" },
    allowWeekends:            { type: "boolean" },
  },
};

export const parkingSpotPaths = {
  "/parking-spots": {
    get: {
      tags: ["Parking Spots"],
      summary: "List all parking spots",
      security: [{ cookieAuth: [] }],
      responses: {
        200: { description: "List of parking spots", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/ParkingSpot" } } } } },
        401: { description: "Unauthenticated" },
        500: { description: "Internal server error" },
      },
    },

    post: {
      tags: ["Parking Spots"],
      summary: "Create a parking spot",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { ...spotBody, required: ["spotNumber"] },
          },
        },
      },
      responses: {
        201: { description: "Parking spot created", content: { "application/json": { schema: { $ref: "#/components/schemas/ParkingSpot" } } } },
        400: { description: "Validation error" },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/parking-spots/available": {
    get: {
      tags: ["Parking Spots"],
      summary: "List available parking spots",
      description:
        "Returns parking spots where `isAvailable` is `true`. Any authenticated user can use this when choosing a resource to book.",
      security: [{ cookieAuth: [] }],
      responses: {
        200: {
          description: "Available parking spots",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/ParkingSpot" },
              },
            },
          },
        },
        401: { description: "Unauthenticated" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/parking-spots/{id}": {
    get: {
      tags: ["Parking Spots"],
      summary: "Get a parking spot by ID",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "Parking spot found", content: { "application/json": { schema: { $ref: "#/components/schemas/ParkingSpot" } } } },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        404: { description: "Parking spot not found" },
      },
    },

    put: {
      tags: ["Parking Spots"],
      summary: "Update a parking spot",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      requestBody: { required: true, content: { "application/json": { schema: spotBody } } },
      responses: {
        200: { description: "Updated", content: { "application/json": { schema: { $ref: "#/components/schemas/ParkingSpot" } } } },
        404: { description: "Not found" },
        500: { description: "Internal server error" },
      },
    },

    delete: {
      tags: ["Parking Spots"],
      summary: "Delete a parking spot",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "Deleted", content: { "application/json": { schema: { $ref: "#/components/schemas/MessageResponse" } } } },
        404: { description: "Not found" },
        500: { description: "Internal server error" },
      },
    },
  },
};
