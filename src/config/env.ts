const { env } = process;

export const PORT = parseInt(env.PORT as string);
export const DB_HOST = env.DB_HOST as string;
export const DB_PORT = parseInt(env.DB_PORT as string);
export const DB_USER = env.DB_USER as string;
export const DB_PASSWORD = env.DB_PASSWORD as string;
export const DB_NAME = env.DB_NAME as string;
export const DATABASE_URL = env.DATABASE_URL as string;
export const JWT_SECRET = env.JWT_SECRET as string;
export const ACCESS_TOKEN_EXPIRES_IN_MINUTES = parseInt(
  env.ACCESS_TOKEN_EXPIRES_IN_MINUTES as string,
);
export const REFRESH_TOKEN_EXPIRES_IN_MINUTES = parseInt(
  env.REFRESH_TOKEN_EXPIRES_IN_MINUTES as string,
);
