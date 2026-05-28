import "reflect-metadata";
import "dotenv/config";

import { appDataSource } from "@/config/data-source";

async function run() {
  await appDataSource.initialize();

  const pending = await appDataSource.showMigrations();
  if (!pending) {
    console.log("No pending migrations.");
    await appDataSource.destroy();
    return;
  }

  const ran = await appDataSource.runMigrations({ transaction: "all" });
  console.log(`Ran ${ran.length} migration(s):`);
  ran.forEach((m) => console.log(`  ✓ ${m.name}`));

  await appDataSource.destroy();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
