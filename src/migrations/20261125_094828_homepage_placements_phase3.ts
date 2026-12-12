import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_home_placements_section_selection_mode" AS ENUM('latest', 'manual');
  CREATE TYPE "public"."place_dest" AS ENUM('none', 'page', 'internal-path', 'external-url', 'document');
  CREATE TYPE "public"."enum__home_v_version_placements_section_selection_mode" AS ENUM('latest', 'manual');
  ALTER TABLE "home" ADD COLUMN "placements_section_eyebrow" varchar;
  ALTER TABLE "home" ADD COLUMN "placements_section_heading" varchar;
  ALTER TABLE "home" ADD COLUMN "placements_section_introduction" varchar;
  ALTER TABLE "home" ADD COLUMN "placements_section_selection_mode" "enum_home_placements_section_selection_mode" DEFAULT 'latest';
  ALTER TABLE "home" ADD COLUMN "placements_section_item_limit" numeric DEFAULT 3;
  ALTER TABLE "home" ADD COLUMN "placements_section_view_all_link_label" varchar;
  ALTER TABLE "home" ADD COLUMN "placements_section_view_all_link_destination_type" "place_dest" DEFAULT 'none';
  ALTER TABLE "home" ADD COLUMN "placements_section_view_all_link_page_id" integer;
  ALTER TABLE "home" ADD COLUMN "placements_section_view_all_link_internal_path" varchar;
  ALTER TABLE "home" ADD COLUMN "placements_section_view_all_link_external_url" varchar;
  ALTER TABLE "home" ADD COLUMN "placements_section_view_all_link_document_id" integer;
  ALTER TABLE "home" ADD COLUMN "placements_section_view_all_link_open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "home_rels" ADD COLUMN "placement_years_id" integer;
  ALTER TABLE "_home_v" ADD COLUMN "version_placements_section_eyebrow" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_placements_section_heading" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_placements_section_introduction" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_placements_section_selection_mode" "enum__home_v_version_placements_section_selection_mode" DEFAULT 'latest';
  ALTER TABLE "_home_v" ADD COLUMN "version_placements_section_item_limit" numeric DEFAULT 3;
  ALTER TABLE "_home_v" ADD COLUMN "version_placements_section_view_all_link_label" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_placements_section_view_all_link_destination_type" "place_dest" DEFAULT 'none';
  ALTER TABLE "_home_v" ADD COLUMN "version_placements_section_view_all_link_page_id" integer;
  ALTER TABLE "_home_v" ADD COLUMN "version_placements_section_view_all_link_internal_path" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_placements_section_view_all_link_external_url" varchar;
  ALTER TABLE "_home_v" ADD COLUMN "version_placements_section_view_all_link_document_id" integer;
  ALTER TABLE "_home_v" ADD COLUMN "version_placements_section_view_all_link_open_in_new_tab" boolean DEFAULT false;
  ALTER TABLE "_home_v_rels" ADD COLUMN "placement_years_id" integer;
  ALTER TABLE "home" ADD CONSTRAINT "home_placements_section_view_all_link_page_id_pages_id_fk" FOREIGN KEY ("placements_section_view_all_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home" ADD CONSTRAINT "home_placements_section_view_all_link_document_id_documents_id_fk" FOREIGN KEY ("placements_section_view_all_link_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_rels" ADD CONSTRAINT "home_rels_placement_years_fk" FOREIGN KEY ("placement_years_id") REFERENCES "public"."placement_years"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_placements_section_view_all_link_page_id_pages_id_fk" FOREIGN KEY ("version_placements_section_view_all_link_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v" ADD CONSTRAINT "_home_v_version_placements_section_view_all_link_document_id_documents_id_fk" FOREIGN KEY ("version_placements_section_view_all_link_document_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_home_v_rels" ADD CONSTRAINT "_home_v_rels_placement_years_fk" FOREIGN KEY ("placement_years_id") REFERENCES "public"."placement_years"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "home_placements_section_view_all_link_placements_section_idx" ON "home" USING btree ("placements_section_view_all_link_page_id");
  CREATE INDEX "home_placements_section_view_all_link_placements_secti_1_idx" ON "home" USING btree ("placements_section_view_all_link_document_id");
  CREATE INDEX "home_rels_placement_years_id_idx" ON "home_rels" USING btree ("placement_years_id");
  CREATE INDEX "_home_v_version_placements_section_view_all_link_version_idx" ON "_home_v" USING btree ("version_placements_section_view_all_link_page_id");
  CREATE INDEX "_home_v_version_placements_section_view_all_link_versi_1_idx" ON "_home_v" USING btree ("version_placements_section_view_all_link_document_id");
  CREATE INDEX "_home_v_rels_placement_years_id_idx" ON "_home_v_rels" USING btree ("placement_years_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "home" DROP CONSTRAINT "home_placements_section_view_all_link_page_id_pages_id_fk";
  
  ALTER TABLE "home" DROP CONSTRAINT "home_placements_section_view_all_link_document_id_documents_id_fk";
  
  ALTER TABLE "home_rels" DROP CONSTRAINT "home_rels_placement_years_fk";
  
  ALTER TABLE "_home_v" DROP CONSTRAINT "_home_v_version_placements_section_view_all_link_page_id_pages_id_fk";
  
  ALTER TABLE "_home_v" DROP CONSTRAINT "_home_v_version_placements_section_view_all_link_document_id_documents_id_fk";
  
  ALTER TABLE "_home_v_rels" DROP CONSTRAINT "_home_v_rels_placement_years_fk";
  
  DROP INDEX "home_placements_section_view_all_link_placements_section_idx";
  DROP INDEX "home_placements_section_view_all_link_placements_secti_1_idx";
  DROP INDEX "home_rels_placement_years_id_idx";
  DROP INDEX "_home_v_version_placements_section_view_all_link_version_idx";
  DROP INDEX "_home_v_version_placements_section_view_all_link_versi_1_idx";
  DROP INDEX "_home_v_rels_placement_years_id_idx";
  ALTER TABLE "home" DROP COLUMN "placements_section_eyebrow";
  ALTER TABLE "home" DROP COLUMN "placements_section_heading";
  ALTER TABLE "home" DROP COLUMN "placements_section_introduction";
  ALTER TABLE "home" DROP COLUMN "placements_section_selection_mode";
  ALTER TABLE "home" DROP COLUMN "placements_section_item_limit";
  ALTER TABLE "home" DROP COLUMN "placements_section_view_all_link_label";
  ALTER TABLE "home" DROP COLUMN "placements_section_view_all_link_destination_type";
  ALTER TABLE "home" DROP COLUMN "placements_section_view_all_link_page_id";
  ALTER TABLE "home" DROP COLUMN "placements_section_view_all_link_internal_path";
  ALTER TABLE "home" DROP COLUMN "placements_section_view_all_link_external_url";
  ALTER TABLE "home" DROP COLUMN "placements_section_view_all_link_document_id";
  ALTER TABLE "home" DROP COLUMN "placements_section_view_all_link_open_in_new_tab";
  ALTER TABLE "home_rels" DROP COLUMN "placement_years_id";
  ALTER TABLE "_home_v" DROP COLUMN "version_placements_section_eyebrow";
  ALTER TABLE "_home_v" DROP COLUMN "version_placements_section_heading";
  ALTER TABLE "_home_v" DROP COLUMN "version_placements_section_introduction";
  ALTER TABLE "_home_v" DROP COLUMN "version_placements_section_selection_mode";
  ALTER TABLE "_home_v" DROP COLUMN "version_placements_section_item_limit";
  ALTER TABLE "_home_v" DROP COLUMN "version_placements_section_view_all_link_label";
  ALTER TABLE "_home_v" DROP COLUMN "version_placements_section_view_all_link_destination_type";
  ALTER TABLE "_home_v" DROP COLUMN "version_placements_section_view_all_link_page_id";
  ALTER TABLE "_home_v" DROP COLUMN "version_placements_section_view_all_link_internal_path";
  ALTER TABLE "_home_v" DROP COLUMN "version_placements_section_view_all_link_external_url";
  ALTER TABLE "_home_v" DROP COLUMN "version_placements_section_view_all_link_document_id";
  ALTER TABLE "_home_v" DROP COLUMN "version_placements_section_view_all_link_open_in_new_tab";
  ALTER TABLE "_home_v_rels" DROP COLUMN "placement_years_id";
  DROP TYPE "public"."enum_home_placements_section_selection_mode";
  DROP TYPE "public"."place_dest";
  DROP TYPE "public"."enum__home_v_version_placements_section_selection_mode";`)
}
