export const authPaths = {
  "/auth/register": {
    post: {
      tags: ["Auth"],
      summary: "Register a new user",
      description: "Creates a new user account and returns JWT tokens in cookies along with the access token in the response body.",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["name", "email", "password"],
              properties: {
                name:     { type: "string", minLength: 1, example: "Jane Doe" },
                email:    { type: "string", format: "email", example: "jane@example.com" },
                password: { type: "string", minLength: 8, example: "secret123" },
              },
            },
          },
        },
      },
      responses: {
        201: {
          description: "User registered successfully",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  user:         { $ref: "#/components/schemas/User" },
                  access_token: { type: "string" },
                },
              },
            },
          },
        },
        400: { description: "Validation error", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
        409: { description: "Email already exists", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
        500: { description: "Internal server error" },
      },
    },
  },

  "/auth/login": {
    post: {
      tags: ["Auth"],
      summary: "Log in",
      description: "Authenticates a user and returns JWT tokens in cookies and the access token in the response body.",
      requestBody: {
        required: true,
        content: {
          "application/json": {
            schema: {
              type: "object",
              required: ["email", "password"],
              properties: {
                email:    { type: "string", format: "email", example: "jane@example.com" },
                password: { type: "string", example: "secret123" },
              },
            },
          },
        },
      },
      responses: {
        200: {
          description: "Login successful",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  user:         { $ref: "#/components/schemas/User" },
                  access_token: { type: "string" },
                },
              },
            },
          },
        },
        400: { description: "Validation error" },
        401: { description: "Invalid credentials", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
        500: { description: "Internal server error" },
      },
    },
  },

  "/auth/me": {
    get: {
      tags: ["Auth"],
      summary: "Get current user",
      description: "Returns the full profile of the authenticated user.",
      security: [{ cookieAuth: [] }],
      responses: {
        200: {
          description: "Current user profile",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  user: { $ref: "#/components/schemas/User" },
                },
              },
            },
          },
        },
        401: { description: "Not authenticated" },
        404: { description: "User not found", content: { "application/json": { schema: { $ref: "#/components/schemas/ErrorResponse" } } } },
        500: { description: "Internal server error" },
      },
    },
  },

  "/auth/logout": {
    post: {
      tags: ["Auth"],
      summary: "Log out",
      description: "Clears the `access_token` and `refresh_token` cookies. Requires authentication.",
      security: [{ cookieAuth: [] }],
      responses: {
        200: {
          description: "Logged out successfully",
          content: { "application/json": { schema: { $ref: "#/components/schemas/MessageResponse" } } },
        },
        401: { description: "Not authenticated" },
      },
    },
  },
};
