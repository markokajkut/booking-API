/**
 * Reusable OpenAPI component schemas shared across all docs modules.
 */
export const schemas = {
  // ── Enums ────────────────────────────────────────────────────────────────

  Role: {
    type: "string",
    enum: ["USER", "ADMIN"],
    example: "USER",
  },

  BookingStatus: {
    type: "string",
    enum: ["PENDING", "CONFIRMED", "REJECTED", "CANCELLED", "EXPIRED"],
    example: "PENDING",
  },

  ResourceType: {
    type: "string",
    enum: ["vehicle", "parkingSpot", "meetingRoom", "equipment"],
    description:
      "Kind of resource being booked. Must match the entity referenced by `resourceId`.",
    example: "meetingRoom",
  },

  CreateBookingRequest: {
    type: "object",
    required: ["resourceType", "resourceId", "startTime", "endTime"],
    properties: {
      resourceType: { $ref: "#/components/schemas/ResourceType" },
      resourceId: {
        type: "string",
        format: "uuid",
        description: "UUID of the resource to book",
      },
      startTime: { type: "string", format: "date-time" },
      endTime: { type: "string", format: "date-time" },
    },
  },

  OfficeEquipmentType: {
    type: "string",
    enum: ["printer", "scanner", "copier", "projector", "laptop", "desk", "chair", "table", "other"],
    example: "laptop",
  },

  // ── Shared fields ────────────────────────────────────────────────────────

  UuidParam: {
    name: "id",
    in: "path",
    required: true,
    schema: { type: "string", format: "uuid" },
  },

  // ── Domain objects ───────────────────────────────────────────────────────

  User: {
    type: "object",
    properties: {
      id:        { type: "string", format: "uuid" },
      name:      { type: "string", example: "Jane Doe" },
      email:     { type: "string", format: "email", example: "jane@example.com" },
      role:      { $ref: "#/components/schemas/Role" },
      isActive:  { type: "boolean", example: true },
      createdAt: { type: "string", format: "date-time" },
      updatedAt: { type: "string", format: "date-time" },
    },
  },

  Vehicle: {
    type: "object",
    properties: {
      id:                       { type: "string", format: "uuid" },
      make:                     { type: "string", example: "Toyota" },
      model:                    { type: "string", example: "Camry" },
      yearOfManufacture:        { type: "integer", example: 2022 },
      color:                    { type: "string", example: "Blue" },
      registrationNumber:       { type: "string", example: "ABC-1234" },
      isAvailable:              { type: "boolean", example: true },
      allowOutsideWorkingHours: { type: "boolean", example: false },
      allowWeekends:            { type: "boolean", example: true },
      createdAt:                { type: "string", format: "date-time" },
      updatedAt:                { type: "string", format: "date-time" },
    },
  },

  ParkingSpot: {
    type: "object",
    properties: {
      id:                       { type: "string", format: "uuid" },
      spotNumber:               { type: "integer", example: 42 },
      isAvailable:              { type: "boolean", example: true },
      allowOutsideWorkingHours: { type: "boolean", example: false },
      allowWeekends:            { type: "boolean", example: false },
      createdAt:                { type: "string", format: "date-time" },
      updatedAt:                { type: "string", format: "date-time" },
    },
  },

  MeetingRoom: {
    type: "object",
    properties: {
      id:                       { type: "string", format: "uuid" },
      roomNumber:               { type: "integer", example: 3 },
      floor:                    { type: "integer", example: 2 },
      isAvailable:              { type: "boolean", example: true },
      allowOutsideWorkingHours: { type: "boolean", example: false },
      allowWeekends:            { type: "boolean", example: false },
      createdAt:                { type: "string", format: "date-time" },
      updatedAt:                { type: "string", format: "date-time" },
    },
  },

  OfficeEquipment: {
    type: "object",
    properties: {
      id:                       { type: "string", format: "uuid" },
      serialNumber:             { type: "string", example: "SN-00123" },
      type:                     { $ref: "#/components/schemas/OfficeEquipmentType" },
      isAvailable:              { type: "boolean", example: true },
      allowOutsideWorkingHours: { type: "boolean", example: false },
      allowWeekends:            { type: "boolean", example: false },
      createdAt:                { type: "string", format: "date-time" },
      updatedAt:                { type: "string", format: "date-time" },
    },
  },

  Booking: {
    type: "object",
    properties: {
      id:          { type: "string", format: "uuid" },
      startTime:   { type: "string", format: "date-time", example: "2026-06-10T09:00:00.000Z" },
      endTime:     { type: "string", format: "date-time", example: "2026-06-10T11:00:00.000Z" },
      status:      { $ref: "#/components/schemas/BookingStatus" },
      user:        { $ref: "#/components/schemas/User", nullable: true },
      vehicle:     { $ref: "#/components/schemas/Vehicle", nullable: true },
      parkingSpot: { $ref: "#/components/schemas/ParkingSpot", nullable: true },
      meetingRoom: { $ref: "#/components/schemas/MeetingRoom", nullable: true },
      equipment:   { $ref: "#/components/schemas/OfficeEquipment", nullable: true },
      createdAt:   { type: "string", format: "date-time" },
      updatedAt:   { type: "string", format: "date-time" },
    },
  },

  Holiday: {
    type: "object",
    properties: {
      id:        { type: "string", format: "uuid" },
      date:      { type: "string", format: "date", example: "2026-12-25" },
      name:      { type: "string", example: "Christmas Day" },
      createdAt: { type: "string", format: "date-time" },
    },
  },

  // ── Error responses ───────────────────────────────────────────────────────

  ErrorResponse: {
    type: "object",
    properties: {
      error: { type: "string", example: "Descriptive error message" },
    },
  },

  MessageResponse: {
    type: "object",
    properties: {
      message: { type: "string", example: "Operation completed successfully" },
    },
  },
};
