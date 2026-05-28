import { ResourceOption } from "./bookable-resources";

const dateTimeField = {
  type: "string",
  format: "date-time",
} as const;

export const resourceIdField = (
  options: ResourceOption[],
  resourceLabel: string,
) => {
  if (options.length === 0) {
    return {
      type: "string",
      format: "uuid",
      description: `No available ${resourceLabel} found. Create one via the ${resourceLabel} endpoints, then refresh this page.`,
    };
  }

  return {
    type: "string",
    format: "uuid",
    enum: options.map((option) => option.id),
    "x-enum-varnames": options.map((option) => option.label),
    description: `Select an available ${resourceLabel}`,
  };
};

export const buildCreateBookingSchema = (
  resourceType: string,
  title: string,
  resourceId: Record<string, unknown>,
) => ({
  title,
  type: "object",
  required: ["resourceType", "resourceId", "startTime", "endTime"],
  properties: {
    resourceType: { type: "string", enum: [resourceType] },
    resourceId,
    startTime: {
      ...dateTimeField,
      example: "2026-06-10T09:00:00.000Z",
    },
    endTime: {
      ...dateTimeField,
      example: "2026-06-10T11:00:00.000Z",
    },
  },
});
