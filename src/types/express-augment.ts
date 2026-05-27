declare global {
  namespace Express {
    interface Request {
      parsedQuery?: unknown;
    }
  }
}

export {};
