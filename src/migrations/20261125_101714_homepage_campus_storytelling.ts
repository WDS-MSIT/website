import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."camp_dest" AS ENUM('none', 'page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."tour_primary" AS ENUM('none', 'page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."tour_secondary" AS ENUM('none', 'page', 'internal-path', 'external-url', 'document');
  ALTER TABLE "home_campus_tour_gallery" ADD COLUMN "category" varchar;
  ALTER TABLE "home_campus_tour_gallery" ADD COLUMN "description" varchar;
  ALTER TABLE "home_campus_tour_gallery" ADD COLUMN "destination_type" "camp_dest" DEFAULT 'none';
  ALTER TABLE "home_campus_tour_gallery" ADD COLUMN "page_id" integer;
  ALTER TABLE "home_campus_tour_gallery" ADD COLUMN "internal_path" varchar;
  ALTER TABLE "home_campus_tour_gallery" ADD COLUMN "external_url" varchar;
  ALTER TABLE "home_campus_tour_gallery" ADD COLUMN "document_id" integer;
  ALTER TABLE "home_campus_tour_gallery" ADD COLUMN "open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "home" ADD COLUMN "campus_tour_eyebrow" varchar;
  ALTER TABLE "home" ADD COLUMN "campus_tour_introduction" varchar;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_eyebrow" varchar;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_heading" varchar;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_body" varchar;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_primary_label" varchar;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_primary_destination_type" "tour_primary" DEFAULT 'none';
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_primary_page_id" integer;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_primary_internal_path" varchar;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_primary_external_url" varchar;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_primary_document_id" integer;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_primary_open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_secondary_label" varchar;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_secondary_destination_type" "tour_secondary" DEFAULT 'none';
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_secondary_page_id" integer;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_secondary_internal_path" varchar;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_secondary_external_url" varchar;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_secondary_document_id" integer;
  ALTER TABLE "home" ADD COLUMN "campus_tour_cta_secondary_open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "_home_v_version_campus_tour_gallery" ADD COLUMN "category" varchar;
  ALTER TABLE "_home_v_version_campus_tour_gallery" ADD COLUMN "description" varchar;
  ALTER TABLE "_home_v_version_campus_tour_gallery" ADD COLUMN "destination_type" "camp_dest" DEFAULT 'none';
  ALTER TABLE "_home_v_version_campus_tour_gallery" ADD COLUMN "page_id" integer;
  ALTER TABLE "_home_v_version_campus_tour_gallery" ADD COLUMN "internal_path" varchar;
  ALTER TABLE "_home_v_version_campus_tour_gallery" ADD COLUMN "external_url" varchar;
  ALTER TABLE "_home_v_version_campus_tour_gallery" ADD COLUMN "document_id" integer;
  ALTER TABLE "_home_v_version_campus_tour_gallery" ADD COLUMN "open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_eyebrow" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_introduction" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_eyebrow" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_heading" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_body" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_primary_label" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_primary_destination_type" "tour_primary" DEFAULT 'none';
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_primary_page_id" integer;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_primary_internal_path" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_primary_external_url" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_primary_document_id" integer;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_primary_open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_secondary_label" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_secondary_destination_type" "tour_secondary" DEFAULT 'none';
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_secondary_page_id" integer;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_secondary_internal_path" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_secondary_external_url" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_secondary_document_id" integer;
  ALTER TABLE "_home_v" ADD COLUMN "version_campus_tour_cta_secondary_open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "home_campus_tour_gallery" ADD CONSTRAINT "home_campus_tour_gallery_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_campus_tour_gallery" ADD CONSTRAINT "home_campus_tour_gallery_document_id_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_campus_tour_cta_primary_page_id_pages_id_fk" FOREIGN KEY ("campus_tour_cta_primary_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_campus_tour_cta_primary_document_id_documents_id_fk" FOREIGN KEY ("campus_tour_cta_primary_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_campus_tour_cta_secondary_page_id_pages_id_fk" FOREIGN KEY ("campus_tour_cta_secondary_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_campus_tour_cta_secondary_document_id_documents_id_fk" FOREIGN KEY ("campus_tour_cta_secondary_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_campus_tour_gallery" ADD CONSTRAINT "_home_v_version_campus_tour_gallery_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_version_campus_tour_gallery" ADD CONSTRAINT "_home_v_version_campus_tour_gallery_document_id_documents_id_fk" FOREIGN KEY ("document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_campus_tour_cta_primary_page_id_pages_id_fk" FOREIGN KEY ("version_campus_tour_cta_primary_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_campus_tour_cta_primary_document_id_documents_id_fk" FOREIGN KEY ("version_campus_tour_cta_primary_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_campus_tour_cta_secondary_page_id_pages_id_fk" FOREIGN KEY ("version_campus_tour_cta_secondary_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_campus_tour_cta_secondary_document_id_documents_id_fk" FOREIGN KEY ("version_campus_tour_cta_secondary_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "home_campus_tour_gallery_page_idx" ON "home_campus_tour_gallery" USING btree ("page_id");
  CREATE INDEX "home_campus_tour_gallery_document_idx" ON "home_campus_tour_gallery" USING btree ("document_id");
  CREATE INDEX "home_campus_tour_cta_primary_campus_tour_cta_primary_pag_idx" ON "home" USING btree ("campus_tour_cta_primary_page_id");
  CREATE INDEX "home_campus_tour_cta_primary_campus_tour_cta_primary_doc_idx" ON "home" USING btree ("campus_tour_cta_primary_document_id");
  CREATE INDEX "home_campus_tour_cta_secondary_campus_tour_cta_secondary_idx" ON "home" USING btree ("campus_tour_cta_secondary_page_id");
  CREATE INDEX "home_campus_tour_cta_secondary_campus_tour_cta_seconda_1_idx" ON "home" USING btree ("campus_tour_cta_secondary_document_id");
  CREATE INDEX "_home_v_version_campus_tour_gallery_page_idx" ON "_home_v_version_campus_tour_gallery" USING btree ("page_id");
  CREATE INDEX "_home_v_version_campus_tour_gallery_document_idx" ON "_home_v_version_campus_tour_gallery" USING btree ("document_id");
  CREATE INDEX "_home_v_version_campus_tour_cta_primary_version_campus_t_idx" ON "_home_v" USING btree ("version_campus_tour_cta_primary_page_id");
  CREATE INDEX "_home_v_version_campus_tour_cta_primary_version_campus_1_idx" ON "_home_v" USING btree ("version_campus_tour_cta_primary_document_id");
  CREATE INDEX "_home_v_version_campus_tour_cta_secondary_version_campus_idx" ON "_home_v" USING btree ("version_campus_tour_cta_secondary_page_id");
  CREATE INDEX "_home_v_version_campus_tour_cta_secondary_version_camp_1_idx" ON "_home_v" USING btree ("version_campus_tour_cta_secondary_document_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home_campus_tour_gallery" DROP CONSTRAINT "home_campus_tour_gallery_page_id_pages_id_fk";
  
  ALTER TABLE "home_campus_tour_gallery" DROP CONSTRAINT "home_campus_tour_gallery_document_id_documents_id_fk";
  
  ALTER TABLE "home" DROP CONSTRAINT "home_campus_tour_cta_primary_page_id_pages_id_fk";
  
  ALTER TABLE "home" DROP CONSTRAINT "home_campus_tour_cta_primary_document_id_documents_id_fk";
  
  ALTER TABLE "home" DROP CONSTRAINT "home_campus_tour_cta_secondary_page_id_pages_id_fk";
  
  ALTER TABLE "home" DROP CONSTRAINT "home_campus_tour_cta_secondary_document_id_documents_id_fk";
  
  ALTER TABLE "_home_v_version_campus_tour_gallery" DROP CONSTRAINT "_home_v_version_campus_tour_gallery_page_id_pages_id_fk";
  
  ALTER TABLE "_home_v_version_campus_tour_gallery" DROP CONSTRAINT "_home_v_version_campus_tour_gallery_document_id_documents_id_fk";
  
  ALTER TABLE "_home_v" DROP CONSTRAINT "_home_v_version_campus_tour_cta_primary_page_id_pages_id_fk";
  
  ALTER TABLE "_home_v" DROP CONSTRAINT "_home_v_version_campus_tour_cta_primary_document_id_documents_id_fk";
  
  ALTER TABLE "_home_v" DROP CONSTRAINT "_home_v_version_campus_tour_cta_secondary_page_id_pages_id_fk";
  
  ALTER TABLE "_home_v" DROP CONSTRAINT "_home_v_version_campus_tour_cta_secondary_document_id_documents_id_fk";
  
  DROP INDEX "home_campus_tour_gallery_page_idx";
  DROP INDEX "home_campus_tour_gallery_document_idx";
  DROP INDEX "home_campus_tour_cta_primary_campus_tour_cta_primary_pag_idx";
  DROP INDEX "home_campus_tour_cta_primary_campus_tour_cta_primary_doc_idx";
  DROP INDEX "home_campus_tour_cta_secondary_campus_tour_cta_secondary_idx";
  DROP INDEX "home_campus_tour_cta_secondary_campus_tour_cta_seconda_1_idx";
  DROP INDEX "_home_v_version_campus_tour_gallery_page_idx";
  DROP INDEX "_home_v_version_campus_tour_gallery_document_idx";
  DROP INDEX "_home_v_version_campus_tour_cta_primary_version_campus_t_idx";
  DROP INDEX "_home_v_version_campus_tour_cta_primary_version_campus_1_idx";
  DROP INDEX "_home_v_version_campus_tour_cta_secondary_version_campus_idx";
  DROP INDEX "_home_v_version_campus_tour_cta_secondary_version_camp_1_idx";
  ALTER TABLE "home_campus_tour_gallery" DROP COLUMN "category";
  ALTER TABLE "home_campus_tour_gallery" DROP COLUMN "description";
  ALTER TABLE "home_campus_tour_gallery" DROP COLUMN "destination_type";
  ALTER TABLE "home_campus_tour_gallery" DROP COLUMN "page_id";
  ALTER TABLE "home_campus_tour_gallery" DROP COLUMN "internal_path";
  ALTER TABLE "home_campus_tour_gallery" DROP COLUMN "external_url";
  ALTER TABLE "home_campus_tour_gallery" DROP COLUMN "document_id";
  ALTER TABLE "home_campus_tour_gallery" DROP COLUMN "open_in_new_tab";
  ALTER TABLE "home" DROP COLUMN "campus_tour_eyebrow";
  ALTER TABLE "home" DROP COLUMN "campus_tour_introduction";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_eyebrow";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_heading";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_body";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_primary_label";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_primary_destination_type";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_primary_page_id";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_primary_internal_path";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_primary_external_url";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_primary_document_id";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_primary_open_in_new_tab";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_secondary_label";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_secondary_destination_type";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_secondary_page_id";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_secondary_internal_path";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_secondary_external_url";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_secondary_document_id";
  ALTER TABLE "home" DROP COLUMN "campus_tour_cta_secondary_open_in_new_tab";
  ALTER TABLE "_home_v_version_campus_tour_gallery" DROP COLUMN "category";
  ALTER TABLE "_home_v_version_campus_tour_gallery" DROP COLUMN "description";
  ALTER TABLE "_home_v_version_campus_tour_gallery" DROP COLUMN "destination_type";
  ALTER TABLE "_home_v_version_campus_tour_gallery" DROP COLUMN "page_id";
  ALTER TABLE "_home_v_version_campus_tour_gallery" DROP COLUMN "internal_path";
  ALTER TABLE "_home_v_version_campus_tour_gallery" DROP COLUMN "external_url";
  ALTER TABLE "_home_v_version_campus_tour_gallery" DROP COLUMN "document_id";
  ALTER TABLE "_home_v_version_campus_tour_gallery" DROP COLUMN "open_in_new_tab";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_eyebrow";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_introduction";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_eyebrow";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_heading";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_body";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_primary_label";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_primary_destination_type";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_primary_page_id";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_primary_internal_path";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_primary_external_url";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_primary_document_id";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_primary_open_in_new_tab";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_secondary_label";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_secondary_destination_type";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_secondary_page_id";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_secondary_internal_path";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_secondary_external_url";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_secondary_document_id";
  ALTER TABLE "_home_v" DROP COLUMN "version_campus_tour_cta_secondary_open_in_new_tab";
  DROP TYPE "public"."camp_dest";
  DROP TYPE "public"."tour_primary";
  DROP TYPE "public"."tour_secondary";`)
}
