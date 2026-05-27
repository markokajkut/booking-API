import { appDataSource } from "./config/data-source";

export const initDataSource = async () => {
  try {
    await appDataSource.initialize();
    console.log("Data Source has been initialized!");
  } catch (error) {
    console.error("Error initializing Data Source", error);
    process.exit(1);
  }
};

export const db = appDataSource;
