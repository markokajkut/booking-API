const idParam = { $ref: "#/components/schemas/UuidParam" };
const equipmentBody = {
  type: "object",
  properties: {
    serialNumber:             { type: "string", example: "SN-00123" },
    type:                     { $ref: "#/components/schemas/OfficeEquipmentType" },
    isAvailable:              { type: "boolean" },
    allowOutsideWorkingHours: { type: "boolean" },
    allowWeekends:            { type: "boolean" },
  },
};

export const officeEquipmentPaths = {
  "/equipment": {
    get: {
      tags: ["Office Equipment"],
      summary: "List all office equipment",
      description: "Returns every equipment item regardless of availability. **Admin only.**",
      security: [{ cookieAuth: [] }],
      responses: {
        200: { description: "List of equipment", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/OfficeEquipment" } } } } },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        500: { description: "Internal server error" },
      },
    },

    post: {
      tags: ["Office Equipment"],
      summary: "Create an office equipment item",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { ...equipmentBody, required: ["serialNumber", "type"] },
          },
        },
      },
      responses: {
        201: { description: "Equipment created", content: { "application/json": { schema: { $ref: "#/components/schemas/OfficeEquipment" } } } },
        400: { description: "Validation error" },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/equipment/available": {
    get: {
      tags: ["Office Equipment"],
      summary: "List available office equipment",
      description:
        "Returns equipment where `isAvailable` is `true`. Any authenticated user can use this when choosing a resource to book.",
      security: [{ cookieAuth: [] }],
      responses: {
        200: {
          description: "Available equipment",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/OfficeEquipment" },
              },
            },
          },
        },
        401: { description: "Unauthenticated" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/equipment/{id}": {
    get: {
      tags: ["Office Equipment"],
      summary: "Get an equipment item by ID",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "Equipment found", content: { "application/json": { schema: { $ref: "#/components/schemas/OfficeEquipment" } } } },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        404: { description: "Equipment not found" },
      },
    },

    put: {
      tags: ["Office Equipment"],
      summary: "Update an equipment item",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      requestBody: { required: true, content: { "application/json": { schema: equipmentBody } } },
      responses: {
        200: { description: "Updated", content: { "application/json": { schema: { $ref: "#/components/schemas/OfficeEquipment" } } } },
        404: { description: "Not found" },
        500: { description: "Internal server error" },
      },
    },

    delete: {
      tags: ["Office Equipment"],
      summary: "Delete an equipment item",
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
