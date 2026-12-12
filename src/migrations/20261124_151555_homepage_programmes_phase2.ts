import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_home_advantage_section_features_icon" AS ENUM('globe', 'idea', 'target');
  CREATE TYPE "public"."enum_home_programmes_section_selection_mode" AS ENUM('all', 'manual');
  CREATE TYPE "public"."dest" AS ENUM('none', 'page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum__home_v_version_advantage_section_features_icon" AS ENUM('globe', 'idea', 'target');
  CREATE TYPE "public"."enum__home_v_version_programmes_section_selection_mode" AS ENUM('all', 'manual');
  CREATE TABLE "programmes_specializations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "_programmes_v_version_specializations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "home_advantage_section_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_home_advantage_section_features_icon",
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "home_source_references" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"snapshot_file" varchar
  );
  
  CREATE TABLE "_home_v_version_advantage_section_features" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon" "enum__home_v_version_advantage_section_features_icon",
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_home_v_version_source_references" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"snapshot_file" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "programmes" ADD COLUMN "card_description" varchar;
  ALTER TABLE "programmes" ADD COLUMN "established_year" numeric;
  ALTER TABLE "_programmes_v" ADD COLUMN "version_card_description" varchar;
  ALTER TABLE "_programmes_v" ADD COLUMN "version_established_year" numeric;
  ALTER TABLE "home_hero_slides" ADD COLUMN "source_label" varchar;
  ALTER TABLE "home" ADD COLUMN "advantage_section_eyebrow" varchar;
  ALTER TABLE "home" ADD COLUMN "advantage_section_heading" varchar;
  ALTER TABLE "home" ADD COLUMN "advantage_section_body" varchar;
  ALTER TABLE "home" ADD COLUMN "advantage_section_watermark" varchar;
  ALTER TABLE "home" ADD COLUMN "advantage_section_card_action_label" varchar;
  ALTER TABLE "home" ADD COLUMN "programmes_section_eyebrow" varchar;
  ALTER TABLE "home" ADD COLUMN "programmes_section_heading" varchar;
  ALTER TABLE "home" ADD COLUMN "programmes_section_introduction" varchar;
  ALTER TABLE "home" ADD COLUMN "programmes_section_selection_mode" "enum_home_programmes_section_selection_mode" DEFAULT 'all';
  ALTER TABLE "home" ADD COLUMN "programmes_section_intake_summary" varchar;
  ALTER TABLE "home" ADD COLUMN "programmes_section_foundation_link_label" varchar;
  ALTER TABLE "home" ADD COLUMN "programmes_section_foundation_link_destination_type" "dest" DEFAULT 'none';
  ALTER TABLE "home" ADD COLUMN "programmes_section_foundation_link_page_id" integer;
  ALTER TABLE "home" ADD COLUMN "programmes_section_foundation_link_internal_path" varchar;
  ALTER TABLE "home" ADD COLUMN "programmes_section_foundation_link_external_url" varchar;
  ALTER TABLE "home" ADD COLUMN "programmes_section_foundation_link_document_id" integer;
  ALTER TABLE "home" ADD COLUMN "programmes_section_foundation_link_open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "home_rels" ADD COLUMN "programmes_id" integer;
  ALTER TABLE "_home_v_version_hero_slides" ADD COLUMN "source_label" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_advantage_section_eyebrow" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_advantage_section_heading" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_advantage_section_body" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_advantage_section_watermark" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_advantage_section_card_action_label" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_programmes_section_eyebrow" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_programmes_section_heading" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_programmes_section_introduction" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_programmes_section_selection_mode" "enum__home_v_version_programmes_section_selection_mode" DEFAULT 'all';
  ALTER TABLE "_home_v" ADD COLUMN "version_programmes_section_intake_summary" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_programmes_section_foundation_link_label" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_programmes_section_foundation_link_destination_type" "dest" DEFAULT 'none';
  ALTER TABLE "_home_v" ADD COLUMN "version_programmes_section_foundation_link_page_id" integer;
  ALTER TABLE "_home_v" ADD COLUMN "version_programmes_section_foundation_link_internal_path" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_programmes_section_foundation_link_external_url" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_programmes_section_foundation_link_document_id" integer;
  ALTER TABLE "_home_v" ADD COLUMN "version_programmes_section_foundation_link_open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "_home_v_rels" ADD COLUMN "programmes_id" integer;
  ALTER TABLE "programmes_specializations" ADD CONSTRAINT "programmes_specializations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programmes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programmes_v_version_specializations" ADD CONSTRAINT "_programmes_v_version_specializations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programmes_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_advantage_section_features" ADD CONSTRAINT "home_advantage_section_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_source_references" ADD CONSTRAINT "home_source_references_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_advantage_section_features" ADD CONSTRAINT "_home_v_version_advantage_section_features_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v_version_source_references" ADD CONSTRAINT "_home_v_version_source_references_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_home_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "programmes_specializations_order_idx" ON "programmes_specializations" USING btree ("_order");
  CREATE INDEX "programmes_specializations_parent_id_idx" ON "programmes_specializations" USING btree ("_parent_id");
  CREATE INDEX "_programmes_v_version_specializations_order_idx" ON "_programmes_v_version_specializations" USING btree ("_order");
  CREATE INDEX "_programmes_v_version_specializations_parent_id_idx" ON "_programmes_v_version_specializations" USING btree ("_parent_id");
  CREATE INDEX "home_advantage_section_features_order_idx" ON "home_advantage_section_features" USING btree ("_order");
  CREATE INDEX "home_advantage_section_features_parent_id_idx" ON "home_advantage_section_features" USING btree ("_parent_id");
  CREATE INDEX "home_source_references_order_idx" ON "home_source_references" USING btree ("_order");
  CREATE INDEX "home_source_references_parent_id_idx" ON "home_source_references" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_advantage_section_features_order_idx" ON "_home_v_version_advantage_section_features" USING btree ("_order");
  CREATE INDEX "_home_v_version_advantage_section_features_parent_id_idx" ON "_home_v_version_advantage_section_features" USING btree ("_parent_id");
  CREATE INDEX "_home_v_version_source_references_order_idx" ON "_home_v_version_source_references" USING btree ("_order");
  CREATE INDEX "_home_v_version_source_references_parent_id_idx" ON "_home_v_version_source_references" USING btree ("_parent_id");
  ALTER TABLE "home" ADD CONSTRAINT "home_programmes_section_foundation_link_page_id_pages_id_fk" FOREIGN KEY ("programmes_section_foundation_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_programmes_section_foundation_link_document_id_documents_id_fk" FOREIGN KEY ("programmes_section_foundation_link_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_programmes_fk" FOREIGN KEY ("programmes_id") REFERENCES "public"."programmes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_programmes_section_foundation_link_page_id_pages_id_fk" FOREIGN KEY ("version_programmes_section_foundation_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_programmes_section_foundation_link_document_id_documents_id_fk" FOREIGN KEY ("version_programmes_section_foundation_link_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_programmes_fk" FOREIGN KEY ("programmes_id") REFERENCES "public"."programmes"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_programmes_section_foundation_link_programmes_secti_idx" ON "home" USING btree ("programmes_section_foundation_link_page_id");
  CREATE INDEX "home_programmes_section_foundation_link_programmes_sec_1_idx" ON "home" USING btree ("programmes_section_foundation_link_document_id");
  CREATE INDEX "home_rels_programmes_id_idx" ON "home_rels" USING btree ("programmes_id");
  CREATE INDEX "_home_v_version_programmes_section_foundation_link_versi_idx" ON "_home_v" USING btree ("version_programmes_section_foundation_link_page_id");
  CREATE INDEX "_home_v_version_programmes_section_foundation_link_ver_1_idx" ON "_home_v" USING btree ("version_programmes_section_foundation_link_document_id");
  CREATE INDEX "_home_v_rels_programmes_id_idx" ON "_home_v_rels" USING btree ("programmes_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "programmes_specializations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_programmes_v_version_specializations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_advantage_section_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "home_source_references" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_version_advantage_section_features" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_home_v_version_source_references" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "programmes_specializations" CASCADE;
  DROP TABLE "_programmes_v_version_specializations" CASCADE;
  DROP TABLE "home_advantage_section_features" CASCADE;
  DROP TABLE "home_source_references" CASCADE;
  DROP TABLE "_home_v_version_advantage_section_features" CASCADE;
  DROP TABLE "_home_v_version_source_references" CASCADE;
  ALTER TABLE "home" DROP CONSTRAINT "home_programmes_section_foundation_link_page_id_pages_id_fk";
  
  ALTER TABLE "home" DROP CONSTRAINT "home_programmes_section_foundation_link_document_id_documents_id_fk";
  
  ALTER TABLE "home_rels" DROP CONSTRAINT "home_rels_programmes_fk";
  
  ALTER TABLE "_home_v" DROP CONSTRAINT "_home_v_version_programmes_section_foundation_link_page_id_pages_id_fk";
  
  ALTER TABLE "_home_v" DROP CONSTRAINT "_home_v_version_programmes_section_foundation_link_document_id_documents_id_fk";
  
  ALTER TABLE "_home_v_rels" DROP CONSTRAINT "_home_v_rels_programmes_fk";
  
  DROP INDEX "home_programmes_section_foundation_link_programmes_secti_idx";
  DROP INDEX "home_programmes_section_foundation_link_programmes_sec_1_idx";
  DROP INDEX "home_rels_programmes_id_idx";
  DROP INDEX "_home_v_version_programmes_section_foundation_link_versi_idx";
  DROP INDEX "_home_v_version_programmes_section_foundation_link_ver_1_idx";
  DROP INDEX "_home_v_rels_programmes_id_idx";
  ALTER TABLE "programmes" DROP COLUMN "card_description";
  ALTER TABLE "programmes" DROP COLUMN "established_year";
  ALTER TABLE "_programmes_v" DROP COLUMN "version_card_description";
  ALTER TABLE "_programmes_v" DROP COLUMN "version_established_year";
  ALTER TABLE "home_hero_slides" DROP COLUMN "source_label";
  ALTER TABLE "home" DROP COLUMN "advantage_section_eyebrow";
  ALTER TABLE "home" DROP COLUMN "advantage_section_heading";
  ALTER TABLE "home" DROP COLUMN "advantage_section_body";
  ALTER TABLE "home" DROP COLUMN "advantage_section_watermark";
  ALTER TABLE "home" DROP COLUMN "advantage_section_card_action_label";
  ALTER TABLE "home" DROP COLUMN "programmes_section_eyebrow";
  ALTER TABLE "home" DROP COLUMN "programmes_section_heading";
  ALTER TABLE "home" DROP COLUMN "programmes_section_introduction";
  ALTER TABLE "home" DROP COLUMN "programmes_section_selection_mode";
  ALTER TABLE "home" DROP COLUMN "programmes_section_intake_summary";
  ALTER TABLE "home" DROP COLUMN "programmes_section_foundation_link_label";
  ALTER TABLE "home" DROP COLUMN "programmes_section_foundation_link_destination_type";
  ALTER TABLE "home" DROP COLUMN "programmes_section_foundation_link_page_id";
  ALTER TABLE "home" DROP COLUMN "programmes_section_foundation_link_internal_path";
  ALTER TABLE "home" DROP COLUMN "programmes_section_foundation_link_external_url";
  ALTER TABLE "home" DROP COLUMN "programmes_section_foundation_link_document_id";
  ALTER TABLE "home" DROP COLUMN "programmes_section_foundation_link_open_in_new_tab";
  ALTER TABLE "home_rels" DROP COLUMN "programmes_id";
  ALTER TABLE "_home_v_version_hero_slides" DROP COLUMN "source_label";
  ALTER TABLE "_home_v" DROP COLUMN "version_advantage_section_eyebrow";
  ALTER TABLE "_home_v" DROP COLUMN "version_advantage_section_heading";
  ALTER TABLE "_home_v" DROP COLUMN "version_advantage_section_body";
  ALTER TABLE "_home_v" DROP COLUMN "version_advantage_section_watermark";
  ALTER TABLE "_home_v" DROP COLUMN "version_advantage_section_card_action_label";
  ALTER TABLE "_home_v" DROP COLUMN "version_programmes_section_eyebrow";
  ALTER TABLE "_home_v" DROP COLUMN "version_programmes_section_heading";
  ALTER TABLE "_home_v" DROP COLUMN "version_programmes_section_introduction";
  ALTER TABLE "_home_v" DROP COLUMN "version_programmes_section_selection_mode";
  ALTER TABLE "_home_v" DROP COLUMN "version_programmes_section_intake_summary";
  ALTER TABLE "_home_v" DROP COLUMN "version_programmes_section_foundation_link_label";
  ALTER TABLE "_home_v" DROP COLUMN "version_programmes_section_foundation_link_destination_type";
  ALTER TABLE "_home_v" DROP COLUMN "version_programmes_section_foundation_link_page_id";
  ALTER TABLE "_home_v" DROP COLUMN "version_programmes_section_foundation_link_internal_path";
  ALTER TABLE "_home_v" DROP COLUMN "version_programmes_section_foundation_link_external_url";
  ALTER TABLE "_home_v" DROP COLUMN "version_programmes_section_foundation_link_document_id";
  ALTER TABLE "_home_v" DROP COLUMN "version_programmes_section_foundation_link_open_in_new_tab";
  ALTER TABLE "_home_v_rels" DROP COLUMN "programmes_id";
  DROP TYPE "public"."enum_home_advantage_section_features_icon";
  DROP TYPE "public"."enum_home_programmes_section_selection_mode";
  DROP TYPE "public"."dest";
  DROP TYPE "public"."enum__home_v_version_advantage_section_features_icon";
  DROP TYPE "public"."enum__home_v_version_programmes_section_selection_mode";`)
}
