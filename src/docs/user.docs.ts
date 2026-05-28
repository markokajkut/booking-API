const idParam = { $ref: "#/components/schemas/UuidParam" };

export const userPaths = {
  "/users": {
    get: {
      tags: ["Users"],
      summary: "List all users",
      description: "Returns all users ordered by creation date (newest first). Admin only.",
      security: [{ cookieAuth: [] }],
      responses: {
        200: {
          description: "List of users",
          content: {
            "application/json": {
              schema: { type: "array", items: { $ref: "#/components/schemas/User" } },
            },
          },
        },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        500: { description: "Internal server error" },
      },
    },

    post: {
      tags: ["Users"],
      summary: "Create a user",
      description: "Creates a new user (admin management, not self-registration — use `/auth/register` for that). **Admin only.**",
      security: [{ cookieAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["name", "email", "password"],
              properties: {
                name:     { type: "string", example: "Jane Doe" },
                email:    { type: "string", format: "email", example: "jane@example.com" },
                password: { type: "string", minLength: 8, example: "secret123" },
                role:     { $ref: "#/components/schemas/Role" },
              },
            },
          },
        },
      },
      responses: {
        201: { description: "User created", content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
        400: { description: "Validation error" },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        409: { description: "Email already exists" },
        500: { description: "Internal server error" },
      },
    },
  },

  "/users/{id}": {
    get: {
      tags: ["Users"],
      summary: "Get a user by ID",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "User found", content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        404: { description: "User not found" },
        500: { description: "Internal server error" },
      },
    },

    put: {
      tags: ["Users"],
      summary: "Update a user",
      description: "**Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              properties: {
                name:     { type: "string" },
                email:    { type: "string", format: "email" },
                password: { type: "string", minLength: 8 },
                role:     { $ref: "#/components/schemas/Role" },
                isActive: { type: "boolean" },
              },
            },
          },
        },
      },
      responses: {
        200: { description: "User updated", content: { "application/json": { schema: { $ref: "#/components/schemas/User" } } } },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        404: { description: "User not found" },
        409: { description: "Email already in use" },
        500: { description: "Internal server error" },
      },
    },

    delete: {
      tags: ["Users"],
      summary: "Delete a user",
      description: "Hard-deletes the user record from the database. **Admin only.**",
      security: [{ cookieAuth: [] }],
      parameters: [idParam],
      responses: {
        200: { description: "User deleted", content: { "application/json": { schema: { $ref: "#/components/schemas/MessageResponse" } } } },
        401: { description: "Unauthenticated" },
        403: { description: "Admin access required" },
        404: { description: "User not found" },
        500: { description: "Internal server error" },
      },
    },
  },
};
