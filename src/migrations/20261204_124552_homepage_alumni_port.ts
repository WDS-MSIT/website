import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_home_alumni_section_review_status" AS ENUM('unreviewed', 'needs-confirmation', 'verified', 'rejected');
  CREATE TYPE "public"."enum__home_v_version_alumni_section_review_status" AS ENUM('unreviewed', 'needs-confirmation', 'verified', 'rejected');
  CREATE TABLE "homeAlumni" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"year" varchar,
  	"batch" varchar,
  	"major" varchar,
  	"role" varchar,
  	"company" varchar,
  	"location" varchar,
  	"photo_id" integer,
  	"legacy_image_url" varchar,
  	"quote" varchar,
  	"advice_for_juniors" varchar,
  	"socials_linkedin" varchar,
  	"socials_github" varchar,
  	"socials_email" varchar
  );
  
  CREATE TABLE "home_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_homeAlumni_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"year" varchar,
  	"batch" varchar,
  	"major" varchar,
  	"role" varchar,
  	"company" varchar,
  	"location" varchar,
  	"photo_id" integer,
  	"legacy_image_url" varchar,
  	"quote" varchar,
  	"advice_for_juniors" varchar,
  	"socials_linkedin" varchar,
  	"socials_github" varchar,
  	"socials_email" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  ALTER TABLE "home" ADD COLUMN "advantage_section_annotation" varchar;
  ALTER TABLE "home" ADD COLUMN "alumni_section_eyebrow" varchar;
  ALTER TABLE "home" ADD COLUMN "alumni_section_heading" varchar;
  ALTER TABLE "home" ADD COLUMN "alumni_section_introduction" varchar;
  ALTER TABLE "home" ADD COLUMN "alumni_section_review_status" "enum_home_alumni_section_review_status";
  ALTER TABLE "home" ADD COLUMN "alumni_section_source_snapshot_file" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_advantage_section_annotation" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_alumni_section_eyebrow" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_alumni_section_heading" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_alumni_section_introduction" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_alumni_section_review_status" "enum__home_v_version_alumni_section_review_status";
  ALTER TABLE "_home_v" ADD COLUMN "version_alumni_section_source_snapshot_file" varchar;
  ALTER TABLE "homeAlumni" ADD CONSTRAINT "homeAlumni_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "homeAlumni" ADD CONSTRAINT "homeAlumni_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_texts" ADD CONSTRAINT "home_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_homeAlumni_v" ADD CONSTRAINT "_homeAlumni_v_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_homeAlumni_v" ADD CONSTRAINT "_homeAlumni_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_texts" ADD CONSTRAINT "_home_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "homeAlumni_order_idx" ON "homeAlumni" USING btree ("_order");
  CREATE INDEX "homeAlumni_parent_id_idx" ON "homeAlumni" USING btree ("_parent_id");
  CREATE INDEX "homeAlumni_photo_idx" ON "homeAlumni" USING btree ("photo_id");
  CREATE INDEX "home_texts_order_parent" ON "home_texts" USING btree ("order","parent_id");
  CREATE INDEX "_homeAlumni_v_order_idx" ON "_homeAlumni_v" USING btree ("_order");
  CREATE INDEX "_homeAlumni_v_parent_id_idx" ON "_homeAlumni_v" USING btree ("_parent_id");
  CREATE INDEX "_homeAlumni_v_photo_idx" ON "_homeAlumni_v" USING btree ("photo_id");
  CREATE INDEX "_home_v_texts_order_parent" ON "_home_v_texts" USING btree ("order","parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "homeAlumni" CASCADE;
  DROP TABLE "home_texts" CASCADE;
  DROP TABLE "_homeAlumni_v" CASCADE;
  DROP TABLE "_home_v_texts" CASCADE;
  ALTER TABLE "home" DROP COLUMN "advantage_section_annotation";
  ALTER TABLE "home" DROP COLUMN "alumni_section_eyebrow";
  ALTER TABLE "home" DROP COLUMN "alumni_section_heading";
  ALTER TABLE "home" DROP COLUMN "alumni_section_introduction";
  ALTER TABLE "home" DROP COLUMN "alumni_section_review_status";
  ALTER TABLE "home" DROP COLUMN "alumni_section_source_snapshot_file";
  ALTER TABLE "_home_v" DROP COLUMN "version_advantage_section_annotation";
  ALTER TABLE "_home_v" DROP COLUMN "version_alumni_section_eyebrow";
  ALTER TABLE "_home_v" DROP COLUMN "version_alumni_section_heading";
  ALTER TABLE "_home_v" DROP COLUMN "version_alumni_section_introduction";
  ALTER TABLE "_home_v" DROP COLUMN "version_alumni_section_review_status";
  ALTER TABLE "_home_v" DROP COLUMN "version_alumni_section_source_snapshot_file";
  DROP TYPE "public"."enum_home_alumni_section_review_status";
  DROP TYPE "public"."enum__home_v_version_alumni_section_review_status";`)
}
