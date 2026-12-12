import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "societies" ADD COLUMN "directory_category" varchar;
  ALTER TABLE "societies" ADD COLUMN "featured_in_directory" boolean DEFAULT false;
  ALTER TABLE "_societies_v" ADD COLUMN "version_directory_category" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_featured_in_directory" boolean DEFAULT false;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "societies" DROP COLUMN "directory_category";
  ALTER TABLE "societies" DROP COLUMN "featured_in_directory";
  ALTER TABLE "_societies_v" DROP COLUMN "version_directory_category";
  ALTER TABLE "_societies_v" DROP COLUMN "version_featured_in_directory";`)
}
