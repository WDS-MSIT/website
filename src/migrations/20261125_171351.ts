import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_peopleDirectory_review_status" AS ENUM('unreviewed', 'needs-confirmation', 'verified', 'rejected');
  CREATE TYPE "public"."enum_peopleDirectory_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__peopleDirectory_v_version_review_status" AS ENUM('unreviewed', 'needs-confirmation', 'verified', 'rejected');
  CREATE TYPE "public"."enum__peopleDirectory_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "peopleDirectory_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "peopleDirectory_source_references" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"snapshot_file" varchar
  );
  
  CREATE TABLE "peopleDirectory" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"introduction" varchar,
  	"hero_image_id" integer,
  	"legacy_hero_image_url" varchar,
  	"hero_image_alt" varchar,
  	"review_status" "enum_peopleDirectory_review_status" DEFAULT 'unreviewed',
  	"_status" "enum_peopleDirectory_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_peopleDirectory_v_version_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_peopleDirectory_v_version_source_references" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"snapshot_file" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_peopleDirectory_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar,
  	"version_heading" varchar,
  	"version_introduction" varchar,
  	"version_hero_image_id" integer,
  	"version_legacy_hero_image_url" varchar,
  	"version_hero_image_alt" varchar,
  	"version_review_status" "enum__peopleDirectory_v_version_review_status" DEFAULT 'unreviewed',
  	"version__status" "enum__peopleDirectory_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "peopleDirectory_metrics" ADD CONSTRAINT "peopleDirectory_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."peopleDirectory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "peopleDirectory_source_references" ADD CONSTRAINT "peopleDirectory_source_references_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."peopleDirectory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "peopleDirectory" ADD CONSTRAINT "peopleDirectory_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_peopleDirectory_v_version_metrics" ADD CONSTRAINT "_peopleDirectory_v_version_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_peopleDirectory_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_peopleDirectory_v_version_source_references" ADD CONSTRAINT "_peopleDirectory_v_version_source_references_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_peopleDirectory_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_peopleDirectory_v" ADD CONSTRAINT "_peopleDirectory_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "peopleDirectory_metrics_order_idx" ON "peopleDirectory_metrics" USING btree ("_order");
  CREATE INDEX "peopleDirectory_metrics_parent_id_idx" ON "peopleDirectory_metrics" USING btree ("_parent_id");
  CREATE INDEX "peopleDirectory_source_references_order_idx" ON "peopleDirectory_source_references" USING btree ("_order");
  CREATE INDEX "peopleDirectory_source_references_parent_id_idx" ON "peopleDirectory_source_references" USING btree ("_parent_id");
  CREATE INDEX "peopleDirectory_hero_image_idx" ON "peopleDirectory" USING btree ("hero_image_id");
  CREATE INDEX "peopleDirectory__status_idx" ON "peopleDirectory" USING btree ("_status");
  CREATE INDEX "_peopleDirectory_v_version_metrics_order_idx" ON "_peopleDirectory_v_version_metrics" USING btree ("_order");
  CREATE INDEX "_peopleDirectory_v_version_metrics_parent_id_idx" ON "_peopleDirectory_v_version_metrics" USING btree ("_parent_id");
  CREATE INDEX "_peopleDirectory_v_version_source_references_order_idx" ON "_peopleDirectory_v_version_source_references" USING btree ("_order");
  CREATE INDEX "_peopleDirectory_v_version_source_references_parent_id_idx" ON "_peopleDirectory_v_version_source_references" USING btree ("_parent_id");
  CREATE INDEX "_peopleDirectory_v_version_version_hero_image_idx" ON "_peopleDirectory_v" USING btree ("version_hero_image_id");
  CREATE INDEX "_peopleDirectory_v_version_version__status_idx" ON "_peopleDirectory_v" USING btree ("version__status");
  CREATE INDEX "_peopleDirectory_v_created_at_idx" ON "_peopleDirectory_v" USING btree ("created_at");
  CREATE INDEX "_peopleDirectory_v_updated_at_idx" ON "_peopleDirectory_v" USING btree ("updated_at");
  CREATE INDEX "_peopleDirectory_v_latest_idx" ON "_peopleDirectory_v" USING btree ("latest");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "peopleDirectory_metrics" CASCADE;
  DROP TABLE "peopleDirectory_source_references" CASCADE;
  DROP TABLE "peopleDirectory" CASCADE;
  DROP TABLE "_peopleDirectory_v_version_metrics" CASCADE;
  DROP TABLE "_peopleDirectory_v_version_source_references" CASCADE;
  DROP TABLE "_peopleDirectory_v" CASCADE;
  DROP TYPE "public"."enum_peopleDirectory_review_status";
  DROP TYPE "public"."enum_peopleDirectory_status";
  DROP TYPE "public"."enum__peopleDirectory_v_version_review_status";
  DROP TYPE "public"."enum__peopleDirectory_v_version_status";`)
}
