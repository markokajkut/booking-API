const idParam = { $ref: "#/components/schemas/UuidParam" };
const roomBody = {
  type: "object",
  properties: {
    roomNumber:               { type: "integer", example: 3 },
    floor:                    { type: "integer", example: 2 },
    isAvailable:              { type: "boolean" },
    allowOutsideWorkingHours: { type: "boolean" },
    allowWeekends:            { type: "boolean" },
  },
};

export const meetingRoomPaths = {
  "/meeting-rooms": {
    get: {
      tags: ["Meeting Rooms"],
      summary: "List all meeting rooms",
      description: "Returns every meeting room regardless of availability. **Admin only.**",
      security: [{ cookieAuth: [] }],
      responses: {
        200: { description: "List of meeting rooms", content: { "application/json": { schema: { type: "array", items: { $ref: "#/components/schemas/MeetingRoom" } } } } },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        500: { description: "Internal server error" },
      },
    },

    post: {
      tags: ["Meeting Rooms"],
      summary: "Create a meeting room",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: { ...roomBody, required: ["roomNumber", "floor"] },
          },
        },
      },
      responses: {
        201: { description: "Meeting room created", content: { "application/json": { schema: { $ref: "#/components/schemas/MeetingRoom" } } } },
        400: { description: "Validation error" },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/meeting-rooms/available": {
    get: {
      tags: ["Meeting Rooms"],
      summary: "List available meeting rooms",
      description:
        "Returns meeting rooms where `isAvailable` is `true`. Any authenticated user can use this when choosing a resource to book.",
      security: [{ cookieAuth: [] }],
      responses: {
        200: {
          description: "Available meeting rooms",
          content: {
            "application/json": {
              schema: {
                type: "array",
                items: { $ref: "#/components/schemas/MeetingRoom" },
              },
            },
          },
        },
        401: { description: "Unauthenticated" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/meeting-rooms/{id}": {
    get: {
      tags: ["Meeting Rooms"],
      summary: "Get a meeting room by ID",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "Meeting room found", content: { "application/json": { schema: { $ref: "#/components/schemas/MeetingRoom" } } } },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        404: { description: "Meeting room not found" },
      },
    },

    put: {
      tags: ["Meeting Rooms"],
      summary: "Update a meeting room",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      requestBody: { required: true, content: { "application/json": { schema: roomBody } } },
      responses: {
        200: { description: "Updated", content: { "application/json": { schema: { $ref: "#/components/schemas/MeetingRoom" } } } },
        404: { description: "Not found" },
        500: { description: "Internal server error" },
      },
    },

    delete: {
      tags: ["Meeting Rooms"],
      summary: "Delete a meeting room",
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
