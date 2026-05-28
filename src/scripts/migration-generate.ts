/**
 * Generates a TypeORM migration by diffing the current entity definitions
 * against the live database schema.
 *
 * Usage:
 *   pnpm run migration:generate -- MyMigrationName
 *
 * IMPORTANT: Run this against a database whose schema matches the last applied
 * migration (not one kept up to date by synchronize). If the DB is already
 * in sync, the generated migration will be empty — that is expected.
 */

import "reflect-metadata";
import "dotenv/config";

import { writeFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";

import { appDataSource } from "@/config/data-source";

async function generate(name: string) {
  // Connect without synchronising so we get an accurate diff.
  const ds = appDataSource.setOptions({ synchronize: false });
  await ds.initialize();

  const sqlInMemory = await ds.driver.createSchemaBuilder().log();
  await ds.destroy();

  if (!sqlInMemory.upQueries.length) {
    console.log("No schema changes detected. Migration not created.");
    return;
  }

  const timestamp = Date.now();
  const className = `${name}${timestamp}`;

  const escape = (sql: string) => sql.replace(/`/g, "\\`");

  const up = sqlInMemory.upQueries
    .map(
      (q) =>
        `        await queryRunner.query(\`${escape(q.query)}\`${q.parameters?.length ? `, ${JSON.stringify(q.parameters)}` : ""});`,
    )
    .join("\n");

  const down = sqlInMemory.downQueries
    .map(
      (q) =>
        `        await queryRunner.query(\`${escape(q.query)}\`${q.parameters?.length ? `, ${JSON.stringify(q.parameters)}` : ""});`,
    )
    .join("\n");

  const content = `import { MigrationInterface, QueryRunner } from "typeorm";

export class ${className} implements MigrationInterface {
    name = "${className}";

    public async up(queryRunner: QueryRunner): Promise<void> {
${up}
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
${down}
    }
}
`;

  const dir = join("src", "migrations");
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

  const filepath = join(dir, `${timestamp}-${name}.ts`);
  writeFileSync(filepath, content, "utf8");
  console.log(`Migration generated: ${filepath}`);
  console.log(
    `  up:   ${sqlInMemory.upQueries.length} statement(s)`,
  );
  console.log(
    `  down: ${sqlInMemory.downQueries.length} statement(s)`,
  );
}

const name = process.argv[2];
if (!name) {
  console.error("Usage: pnpm run migration:generate -- <MigrationName>");
  process.exit(1);
}

generate(name).catch((err) => {
  console.error(err);
  process.exit(1);
});
