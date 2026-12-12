import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_site_top_links_destination_type" AS ENUM('page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum_site_footer_columns_links_destination_type" AS ENUM('page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum_site_social_links_platform" AS ENUM('facebook', 'instagram', 'linkedin', 'x', 'youtube');
  CREATE TYPE "public"."enum_site_social_links_destination_type" AS ENUM('page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum_site_legal_links_destination_type" AS ENUM('page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum_site_header_action_destination_type" AS ENUM('none', 'page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum_site_publication_link_destination_type" AS ENUM('none', 'page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum__site_v_version_top_links_destination_type" AS ENUM('page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum__site_v_version_footer_columns_links_destination_type" AS ENUM('page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum__site_v_version_social_links_platform" AS ENUM('facebook', 'instagram', 'linkedin', 'x', 'youtube');
  CREATE TYPE "public"."enum__site_v_version_social_links_destination_type" AS ENUM('page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum__site_v_version_legal_links_destination_type" AS ENUM('page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum__site_v_version_header_action_destination_type" AS ENUM('none', 'page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum__site_v_version_publication_link_destination_type" AS ENUM('none', 'page', 'internal-path', 'external-url', 'document');
  CREATE TABLE "site_top_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"destination_type" "enum_site_top_links_destination_type" DEFAULT 'internal-path',
  	"page_id" integer,
  	"internal_path" varchar,
  	"external_url" varchar,
  	"document_id" integer,
  	"open_in_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "site_footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"destination_type" "enum_site_footer_columns_links_destination_type" DEFAULT 'internal-path',
  	"page_id" integer,
  	"internal_path" varchar,
  	"external_url" varchar,
  	"document_id" integer,
  	"open_in_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "site_footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "site_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_site_social_links_platform",
  	"label" varchar,
  	"destination_type" "enum_site_social_links_destination_type" DEFAULT 'internal-path',
  	"page_id" integer,
  	"internal_path" varchar,
  	"external_url" varchar,
  	"document_id" integer,
  	"open_in_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "site_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"destination_type" "enum_site_legal_links_destination_type" DEFAULT 'internal-path',
  	"page_id" integer,
  	"internal_path" varchar,
  	"external_url" varchar,
  	"document_id" integer,
  	"open_in_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "_site_v_version_top_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"destination_type" "enum__site_v_version_top_links_destination_type" DEFAULT 'internal-path',
  	"page_id" integer,
  	"internal_path" varchar,
  	"external_url" varchar,
  	"document_id" integer,
  	"open_in_new_tab" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"destination_type" "enum__site_v_version_footer_columns_links_destination_type" DEFAULT 'internal-path',
  	"page_id" integer,
  	"internal_path" varchar,
  	"external_url" varchar,
  	"document_id" integer,
  	"open_in_new_tab" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"platform" "enum__site_v_version_social_links_platform",
  	"label" varchar,
  	"destination_type" "enum__site_v_version_social_links_destination_type" DEFAULT 'internal-path',
  	"page_id" integer,
  	"internal_path" varchar,
  	"external_url" varchar,
  	"document_id" integer,
  	"open_in_new_tab" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_site_v_version_legal_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"destination_type" "enum__site_v_version_legal_links_destination_type" DEFAULT 'internal-path',
  	"page_id" integer,
  	"internal_path" varchar,
  	"external_url" varchar,
  	"document_id" integer,
  	"open_in_new_tab" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  ALTER TABLE "site" ADD COLUMN "address_map_url" varchar;
  ALTER TABLE "site" ADD COLUMN "header_action_label" varchar;
  ALTER TABLE "site" ADD COLUMN "header_action_destination_type" "enum_site_header_action_destination_type" DEFAULT 'none';
  ALTER TABLE "site" ADD COLUMN "header_action_page_id" integer;
  ALTER TABLE "site" ADD COLUMN "header_action_internal_path" varchar;
  ALTER TABLE "site" ADD COLUMN "header_action_external_url" varchar;
  ALTER TABLE "site" ADD COLUMN "header_action_document_id" integer;
  ALTER TABLE "site" ADD COLUMN "header_action_open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "site" ADD COLUMN "footer_tagline" varchar;
  ALTER TABLE "site" ADD COLUMN "publication_link_label" varchar;
  ALTER TABLE "site" ADD COLUMN "publication_link_destination_type" "enum_site_publication_link_destination_type" DEFAULT 'none';
  ALTER TABLE "site" ADD COLUMN "publication_link_page_id" integer;
  ALTER TABLE "site" ADD COLUMN "publication_link_internal_path" varchar;
  ALTER TABLE "site" ADD COLUMN "publication_link_external_url" varchar;
  ALTER TABLE "site" ADD COLUMN "publication_link_document_id" integer;
  ALTER TABLE "site" ADD COLUMN "publication_link_open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "site" ADD COLUMN "footer_disclaimer" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_address_map_url" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_header_action_label" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_header_action_destination_type" "enum__site_v_version_header_action_destination_type" DEFAULT 'none';
  ALTER TABLE "_site_v" ADD COLUMN "version_header_action_page_id" integer;
  ALTER TABLE "_site_v" ADD COLUMN "version_header_action_internal_path" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_header_action_external_url" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_header_action_document_id" integer;
  ALTER TABLE "_site_v" ADD COLUMN "version_header_action_open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "_site_v" ADD COLUMN "version_footer_tagline" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_publication_link_label" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_publication_link_destination_type" "enum__site_v_version_publication_link_destination_type" DEFAULT 'none';
  ALTER TABLE "_site_v" ADD COLUMN "version_publication_link_page_id" integer;
  ALTER TABLE "_site_v" ADD COLUMN "version_publication_link_internal_path" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_publication_link_external_url" varchar;
  ALTER TABLE "_site_v" ADD COLUMN "version_publication_link_document_id" integer;
  ALTER TABLE "_site_v" ADD COLUMN "version_publication_link_open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "_site_v" ADD COLUMN "version_footer_disclaimer" varchar;
  ALTER TABLE "home" ADD COLUMN "hero_image_id" integer;
  ALTER TABLE "home" ADD COLUMN "legacy_hero_image_url" varchar;
  ALTER TABLE "home" ADD COLUMN "hero_image_alt" varchar;
  ALTER TABLE "home" ADD COLUMN "updates_heading" varchar;
  ALTER TABLE "home" ADD COLUMN "updates_introduction" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_hero_image_id" integer;
  ALTER TABLE "_home_v" ADD COLUMN "version_legacy_hero_image_url" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_hero_image_alt" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_updates_heading" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_updates_introduction" varchar;
  ALTER TABLE "site_top_links" ADD CONSTRAINT "site_top_links_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_top_links" ADD CONSTRAINT "site_top_links_document_id_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_top_links" ADD CONSTRAINT "site_top_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_footer_columns_links" ADD CONSTRAINT "site_footer_columns_links_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_footer_columns_links" ADD CONSTRAINT "site_footer_columns_links_document_id_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_footer_columns_links" ADD CONSTRAINT "site_footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_footer_columns" ADD CONSTRAINT "site_footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_social_links" ADD CONSTRAINT "site_social_links_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_social_links" ADD CONSTRAINT "site_social_links_document_id_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_social_links" ADD CONSTRAINT "site_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_legal_links" ADD CONSTRAINT "site_legal_links_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_legal_links" ADD CONSTRAINT "site_legal_links_document_id_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_legal_links" ADD CONSTRAINT "site_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_top_links" ADD CONSTRAINT "_site_v_version_top_links_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_top_links" ADD CONSTRAINT "_site_v_version_top_links_document_id_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_top_links" ADD CONSTRAINT "_site_v_version_top_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_footer_columns_links" ADD CONSTRAINT "_site_v_version_footer_columns_links_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_footer_columns_links" ADD CONSTRAINT "_site_v_version_footer_columns_links_document_id_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_footer_columns_links" ADD CONSTRAINT "_site_v_version_footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v_version_footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_footer_columns" ADD CONSTRAINT "_site_v_version_footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_social_links" ADD CONSTRAINT "_site_v_version_social_links_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_social_links" ADD CONSTRAINT "_site_v_version_social_links_document_id_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_social_links" ADD CONSTRAINT "_site_v_version_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_v_version_legal_links" ADD CONSTRAINT "_site_v_version_legal_links_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_legal_links" ADD CONSTRAINT "_site_v_version_legal_links_document_id_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v_version_legal_links" ADD CONSTRAINT "_site_v_version_legal_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "site_top_links_order_idx" ON "site_top_links" USING btree ("_order");
  CREATE INDEX "site_top_links_parent_id_idx" ON "site_top_links" USING btree ("_parent_id");
  CREATE INDEX "site_top_links_page_idx" ON "site_top_links" USING btree ("page_id");
  CREATE INDEX "site_top_links_document_idx" ON "site_top_links" USING btree ("document_id");
  CREATE INDEX "site_footer_columns_links_order_idx" ON "site_footer_columns_links" USING btree ("_order");
  CREATE INDEX "site_footer_columns_links_parent_id_idx" ON "site_footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "site_footer_columns_links_page_idx" ON "site_footer_columns_links" USING btree ("page_id");
  CREATE INDEX "site_footer_columns_links_document_idx" ON "site_footer_columns_links" USING btree ("document_id");
  CREATE INDEX "site_footer_columns_order_idx" ON "site_footer_columns" USING btree ("_order");
  CREATE INDEX "site_footer_columns_parent_id_idx" ON "site_footer_columns" USING btree ("_parent_id");
  CREATE INDEX "site_social_links_order_idx" ON "site_social_links" USING btree ("_order");
  CREATE INDEX "site_social_links_parent_id_idx" ON "site_social_links" USING btree ("_parent_id");
  CREATE INDEX "site_social_links_page_idx" ON "site_social_links" USING btree ("page_id");
  CREATE INDEX "site_social_links_document_idx" ON "site_social_links" USING btree ("document_id");
  CREATE INDEX "site_legal_links_order_idx" ON "site_legal_links" USING btree ("_order");
  CREATE INDEX "site_legal_links_parent_id_idx" ON "site_legal_links" USING btree ("_parent_id");
  CREATE INDEX "site_legal_links_page_idx" ON "site_legal_links" USING btree ("page_id");
  CREATE INDEX "site_legal_links_document_idx" ON "site_legal_links" USING btree ("document_id");
  CREATE INDEX "_site_v_version_top_links_order_idx" ON "_site_v_version_top_links" USING btree ("_order");
  CREATE INDEX "_site_v_version_top_links_parent_id_idx" ON "_site_v_version_top_links" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_top_links_page_idx" ON "_site_v_version_top_links" USING btree ("page_id");
  CREATE INDEX "_site_v_version_top_links_document_idx" ON "_site_v_version_top_links" USING btree ("document_id");
  CREATE INDEX "_site_v_version_footer_columns_links_order_idx" ON "_site_v_version_footer_columns_links" USING btree ("_order");
  CREATE INDEX "_site_v_version_footer_columns_links_parent_id_idx" ON "_site_v_version_footer_columns_links" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_footer_columns_links_page_idx" ON "_site_v_version_footer_columns_links" USING btree ("page_id");
  CREATE INDEX "_site_v_version_footer_columns_links_document_idx" ON "_site_v_version_footer_columns_links" USING btree ("document_id");
  CREATE INDEX "_site_v_version_footer_columns_order_idx" ON "_site_v_version_footer_columns" USING btree ("_order");
  CREATE INDEX "_site_v_version_footer_columns_parent_id_idx" ON "_site_v_version_footer_columns" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_social_links_order_idx" ON "_site_v_version_social_links" USING btree ("_order");
  CREATE INDEX "_site_v_version_social_links_parent_id_idx" ON "_site_v_version_social_links" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_social_links_page_idx" ON "_site_v_version_social_links" USING btree ("page_id");
  CREATE INDEX "_site_v_version_social_links_document_idx" ON "_site_v_version_social_links" USING btree ("document_id");
  CREATE INDEX "_site_v_version_legal_links_order_idx" ON "_site_v_version_legal_links" USING btree ("_order");
  CREATE INDEX "_site_v_version_legal_links_parent_id_idx" ON "_site_v_version_legal_links" USING btree ("_parent_id");
  CREATE INDEX "_site_v_version_legal_links_page_idx" ON "_site_v_version_legal_links" USING btree ("page_id");
  CREATE INDEX "_site_v_version_legal_links_document_idx" ON "_site_v_version_legal_links" USING btree ("document_id");
  ALTER TABLE "site" ADD CONSTRAINT "site_header_action_page_id_pages_id_fk" FOREIGN KEY ("header_action_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_header_action_document_id_documents_id_fk" FOREIGN KEY ("header_action_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_publication_link_page_id_pages_id_fk" FOREIGN KEY ("publication_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site" ADD CONSTRAINT "site_publication_link_document_id_documents_id_fk" FOREIGN KEY ("publication_link_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_header_action_page_id_pages_id_fk" FOREIGN KEY ("version_header_action_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_header_action_document_id_documents_id_fk" FOREIGN KEY ("version_header_action_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_publication_link_page_id_pages_id_fk" FOREIGN KEY ("version_publication_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_v" ADD CONSTRAINT "_site_v_version_publication_link_document_id_documents_id_fk" FOREIGN KEY ("version_publication_link_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_hero_image_id_media_id_fk" FOREIGN KEY ("hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_hero_image_id_media_id_fk" FOREIGN KEY ("version_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "site_header_action_header_action_page_idx" ON "site" USING btree ("header_action_page_id");
  CREATE INDEX "site_header_action_header_action_document_idx" ON "site" USING btree ("header_action_document_id");
  CREATE INDEX "site_publication_link_publication_link_page_idx" ON "site" USING btree ("publication_link_page_id");
  CREATE INDEX "site_publication_link_publication_link_document_idx" ON "site" USING btree ("publication_link_document_id");
  CREATE INDEX "_site_v_version_header_action_version_header_action_page_idx" ON "_site_v" USING btree ("version_header_action_page_id");
  CREATE INDEX "_site_v_version_header_action_version_header_action_docu_idx" ON "_site_v" USING btree ("version_header_action_document_id");
  CREATE INDEX "_site_v_version_publication_link_version_publication_lin_idx" ON "_site_v" USING btree ("version_publication_link_page_id");
  CREATE INDEX "_site_v_version_publication_link_version_publication_l_1_idx" ON "_site_v" USING btree ("version_publication_link_document_id");
  CREATE INDEX "home_hero_image_idx" ON "home" USING btree ("hero_image_id");
  CREATE INDEX "_home_v_version_version_hero_image_idx" ON "_home_v" USING btree ("version_hero_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_top_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_footer_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_footer_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_social_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "site_legal_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_version_top_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_version_footer_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_version_footer_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_version_social_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_site_v_version_legal_links" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "site_top_links" CASCADE;
  DROP TABLE "site_footer_columns_links" CASCADE;
  DROP TABLE "site_footer_columns" CASCADE;
  DROP TABLE "site_social_links" CASCADE;
  DROP TABLE "site_legal_links" CASCADE;
  DROP TABLE "_site_v_version_top_links" CASCADE;
  DROP TABLE "_site_v_version_footer_columns_links" CASCADE;
  DROP TABLE "_site_v_version_footer_columns" CASCADE;
  DROP TABLE "_site_v_version_social_links" CASCADE;
  DROP TABLE "_site_v_version_legal_links" CASCADE;
  ALTER TABLE "site" DROP CONSTRAINT "site_header_action_page_id_pages_id_fk";
  
  ALTER TABLE "site" DROP CONSTRAINT "site_header_action_document_id_documents_id_fk";
  
  ALTER TABLE "site" DROP CONSTRAINT "site_publication_link_page_id_pages_id_fk";
  
  ALTER TABLE "site" DROP CONSTRAINT "site_publication_link_document_id_documents_id_fk";
  
  ALTER TABLE "_site_v" DROP CONSTRAINT "_site_v_version_header_action_page_id_pages_id_fk";
  
  ALTER TABLE "_site_v" DROP CONSTRAINT "_site_v_version_header_action_document_id_documents_id_fk";
  
  ALTER TABLE "_site_v" DROP CONSTRAINT "_site_v_version_publication_link_page_id_pages_id_fk";
  
  ALTER TABLE "_site_v" DROP CONSTRAINT "_site_v_version_publication_link_document_id_documents_id_fk";
  
  ALTER TABLE "home" DROP CONSTRAINT "home_hero_image_id_media_id_fk";
  
  ALTER TABLE "_home_v" DROP CONSTRAINT "_home_v_version_hero_image_id_media_id_fk";
  
  DROP INDEX "site_header_action_header_action_page_idx";
  DROP INDEX "site_header_action_header_action_document_idx";
  DROP INDEX "site_publication_link_publication_link_page_idx";
  DROP INDEX "site_publication_link_publication_link_document_idx";
  DROP INDEX "_site_v_version_header_action_version_header_action_page_idx";
  DROP INDEX "_site_v_version_header_action_version_header_action_docu_idx";
  DROP INDEX "_site_v_version_publication_link_version_publication_lin_idx";
  DROP INDEX "_site_v_version_publication_link_version_publication_l_1_idx";
  DROP INDEX "home_hero_image_idx";
  DROP INDEX "_home_v_version_version_hero_image_idx";
  ALTER TABLE "site" DROP COLUMN "address_map_url";
  ALTER TABLE "site" DROP COLUMN "header_action_label";
  ALTER TABLE "site" DROP COLUMN "header_action_destination_type";
  ALTER TABLE "site" DROP COLUMN "header_action_page_id";
  ALTER TABLE "site" DROP COLUMN "header_action_internal_path";
  ALTER TABLE "site" DROP COLUMN "header_action_external_url";
  ALTER TABLE "site" DROP COLUMN "header_action_document_id";
  ALTER TABLE "site" DROP COLUMN "header_action_open_in_new_tab";
  ALTER TABLE "site" DROP COLUMN "footer_tagline";
  ALTER TABLE "site" DROP COLUMN "publication_link_label";
  ALTER TABLE "site" DROP COLUMN "publication_link_destination_type";
  ALTER TABLE "site" DROP COLUMN "publication_link_page_id";
  ALTER TABLE "site" DROP COLUMN "publication_link_internal_path";
  ALTER TABLE "site" DROP COLUMN "publication_link_external_url";
  ALTER TABLE "site" DROP COLUMN "publication_link_document_id";
  ALTER TABLE "site" DROP COLUMN "publication_link_open_in_new_tab";
  ALTER TABLE "site" DROP COLUMN "footer_disclaimer";
  ALTER TABLE "_site_v" DROP COLUMN "version_address_map_url";
  ALTER TABLE "_site_v" DROP COLUMN "version_header_action_label";
  ALTER TABLE "_site_v" DROP COLUMN "version_header_action_destination_type";
  ALTER TABLE "_site_v" DROP COLUMN "version_header_action_page_id";
  ALTER TABLE "_site_v" DROP COLUMN "version_header_action_internal_path";
  ALTER TABLE "_site_v" DROP COLUMN "version_header_action_external_url";
  ALTER TABLE "_site_v" DROP COLUMN "version_header_action_document_id";
  ALTER TABLE "_site_v" DROP COLUMN "version_header_action_open_in_new_tab";
  ALTER TABLE "_site_v" DROP COLUMN "version_footer_tagline";
  ALTER TABLE "_site_v" DROP COLUMN "version_publication_link_label";
  ALTER TABLE "_site_v" DROP COLUMN "version_publication_link_destination_type";
  ALTER TABLE "_site_v" DROP COLUMN "version_publication_link_page_id";
  ALTER TABLE "_site_v" DROP COLUMN "version_publication_link_internal_path";
  ALTER TABLE "_site_v" DROP COLUMN "version_publication_link_external_url";
  ALTER TABLE "_site_v" DROP COLUMN "version_publication_link_document_id";
  ALTER TABLE "_site_v" DROP COLUMN "version_publication_link_open_in_new_tab";
  ALTER TABLE "_site_v" DROP COLUMN "version_footer_disclaimer";
  ALTER TABLE "home" DROP COLUMN "hero_image_id";
  ALTER TABLE "home" DROP COLUMN "legacy_hero_image_url";
  ALTER TABLE "home" DROP COLUMN "hero_image_alt";
  ALTER TABLE "home" DROP COLUMN "updates_heading";
  ALTER TABLE "home" DROP COLUMN "updates_introduction";
  ALTER TABLE "_home_v" DROP COLUMN "version_hero_image_id";
  ALTER TABLE "_home_v" DROP COLUMN "version_legacy_hero_image_url";
  ALTER TABLE "_home_v" DROP COLUMN "version_hero_image_alt";
  ALTER TABLE "_home_v" DROP COLUMN "version_updates_heading";
  ALTER TABLE "_home_v" DROP COLUMN "version_updates_introduction";
  DROP TYPE "public"."enum_site_top_links_destination_type";
  DROP TYPE "public"."enum_site_footer_columns_links_destination_type";
  DROP TYPE "public"."enum_site_social_links_platform";
  DROP TYPE "public"."enum_site_social_links_destination_type";
  DROP TYPE "public"."enum_site_legal_links_destination_type";
  DROP TYPE "public"."enum_site_header_action_destination_type";
  DROP TYPE "public"."enum_site_publication_link_destination_type";
  DROP TYPE "public"."enum__site_v_version_top_links_destination_type";
  DROP TYPE "public"."enum__site_v_version_footer_columns_links_destination_type";
  DROP TYPE "public"."enum__site_v_version_social_links_platform";
  DROP TYPE "public"."enum__site_v_version_social_links_destination_type";
  DROP TYPE "public"."enum__site_v_version_legal_links_destination_type";
  DROP TYPE "public"."enum__site_v_version_header_action_destination_type";
  DROP TYPE "public"."enum__site_v_version_publication_link_destination_type";`)
}
