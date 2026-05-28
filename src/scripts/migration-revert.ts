import "reflect-metadata";
import "dotenv/config";

import { appDataSource } from "@/config/data-source";

async function revert() {
  await appDataSource.initialize();

  await appDataSource.undoLastMigration({ transaction: "all" });
  console.log("Last migration reverted.");

  await appDataSource.destroy();
}

revert().catch((err) => {
  console.error(err);
  process.exit(1);
});
