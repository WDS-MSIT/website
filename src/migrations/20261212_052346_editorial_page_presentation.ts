import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."pageRefTeamSec" AS ENUM('teacher', 'student');
  CREATE TYPE "public"."pageRefPubCat" AS ENUM('College Level', 'Departmental');
  CREATE TYPE "public"."pageRefPubType" AS ENUM('Magazine', 'Newsletter');
  CREATE TYPE "public"."pageRefPubIcon" AS ENUM('BookOpen', 'Building2', 'Cpu', 'Globe', 'Radio', 'Sparkles', 'FileText', 'Briefcase', 'PenTool');
  CREATE TYPE "public"."pageRefLayout" AS ENUM('sidebar', 'full');
  CREATE TABLE "pages_blocks_rich_html" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"html" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pageRefTeamContribs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "pageRefTeam" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"member_key" varchar,
  	"name" varchar,
  	"role" varchar,
  	"department" varchar,
  	"section" "pageRefTeamSec",
  	"img" varchar,
  	"bio" varchar,
  	"qualifications" varchar,
  	"experience" varchar,
  	"email" varchar,
  	"linkedin" varchar,
  	"github" varchar,
  	"portfolio" varchar
  );
  
  CREATE TABLE "pageRefBrochFeats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"anchor" varchar,
  	"badge" varchar,
  	"is_internal" boolean DEFAULT false
  );
  
  CREATE TABLE "pageRefCutoffs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"branch" varchar,
  	"code" varchar,
  	"shift" varchar,
  	"intake" varchar,
  	"delhi_opening" varchar,
  	"delhi_closing" varchar,
  	"outside_opening" varchar,
  	"outside_closing" varchar,
  	"top_recruiter" varchar
  );
  
  CREATE TABLE "pageRefOldBrochures" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pageRefFeeItems" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"amount" varchar
  );
  
  CREATE TABLE "pageRefAnnualFees" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year_label" varchar,
  	"heading" varchar,
  	"amount" varchar,
  	"details" varchar
  );
  
  CREATE TABLE "pageRefRefundTiers" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"timing" varchar,
  	"deduction" varchar,
  	"details" varchar
  );
  
  CREATE TABLE "pageRefRefundSteps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"step" varchar
  );
  
  CREATE TABLE "pageRefPubNotes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"icon_name" varchar
  );
  
  CREATE TABLE "pageRefPubs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"slug_id" varchar,
  	"title" varchar,
  	"department" varchar,
  	"category" "pageRefPubCat",
  	"type" "pageRefPubType",
  	"frequency" varchar,
  	"description" varchar,
  	"icon_name" "pageRefPubIcon",
  	"color_class" varchar,
  	"popularity" numeric,
  	"added_date" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "pageRefPrevIssues" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"title" varchar,
  	"volume" varchar,
  	"description" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_html" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"html" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pageRefTeamContribs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefTeam_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"member_key" varchar,
  	"name" varchar,
  	"role" varchar,
  	"department" varchar,
  	"section" "pageRefTeamSec",
  	"img" varchar,
  	"bio" varchar,
  	"qualifications" varchar,
  	"experience" varchar,
  	"email" varchar,
  	"linkedin" varchar,
  	"github" varchar,
  	"portfolio" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefBrochFeats_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"anchor" varchar,
  	"badge" varchar,
  	"is_internal" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefCutoffs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"branch" varchar,
  	"code" varchar,
  	"shift" varchar,
  	"intake" varchar,
  	"delhi_opening" varchar,
  	"delhi_closing" varchar,
  	"outside_opening" varchar,
  	"outside_closing" varchar,
  	"top_recruiter" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefOldBrochures_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefFeeItems_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"amount" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefAnnualFees_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year_label" varchar,
  	"heading" varchar,
  	"amount" varchar,
  	"details" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefRefundTiers_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"timing" varchar,
  	"deduction" varchar,
  	"details" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefRefundSteps_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"step" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefPubNotes_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"body" varchar,
  	"icon_name" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefPubs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug_id" varchar,
  	"title" varchar,
  	"department" varchar,
  	"category" "pageRefPubCat",
  	"type" "pageRefPubType",
  	"frequency" varchar,
  	"description" varchar,
  	"icon_name" "pageRefPubIcon",
  	"color_class" varchar,
  	"popularity" numeric,
  	"added_date" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefPrevIssues_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"year" varchar,
  	"title" varchar,
  	"volume" varchar,
  	"description" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  ALTER TABLE "pageRefMetrics" ADD COLUMN "url" varchar;
  ALTER TABLE "pageRefMetrics" ADD COLUMN "description" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_seo_description" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_layout" "pageRefLayout" DEFAULT 'sidebar';
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_stats_strip" boolean DEFAULT false;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_sidebar_html" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_brochure_data_session" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_brochure_data_cet_code_note" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_brochure_data_portal_url" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_brochure_data_advisory_note" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_brochure_data_latest_title" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_brochure_data_latest_summary" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_brochure_data_latest_pdf_url" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_fees_portal_url" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_fees_notice_pdf_url" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_fees_session_note" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_fees_payment_note" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_fees_refund_intro" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_fees_refund_footnote" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_catalog_overview" varchar;
  ALTER TABLE "_pageRefMetrics_v" ADD COLUMN "url" varchar;
  ALTER TABLE "_pageRefMetrics_v" ADD COLUMN "description" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_seo_description" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_layout" "pageRefLayout" DEFAULT 'sidebar';
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_stats_strip" boolean DEFAULT false;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_sidebar_html" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_brochure_data_session" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_brochure_data_cet_code_note" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_brochure_data_portal_url" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_brochure_data_advisory_note" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_brochure_data_latest_title" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_brochure_data_latest_summary" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_brochure_data_latest_pdf_url" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_fees_portal_url" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_fees_notice_pdf_url" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_fees_session_note" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_fees_payment_note" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_fees_refund_intro" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_fees_refund_footnote" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_catalog_overview" varchar;
  ALTER TABLE "pages_blocks_rich_html" ADD CONSTRAINT "pages_blocks_rich_html_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefTeamContribs" ADD CONSTRAINT "pageRefTeamContribs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pageRefTeam"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefTeam" ADD CONSTRAINT "pageRefTeam_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefBrochFeats" ADD CONSTRAINT "pageRefBrochFeats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefCutoffs" ADD CONSTRAINT "pageRefCutoffs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefOldBrochures" ADD CONSTRAINT "pageRefOldBrochures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefFeeItems" ADD CONSTRAINT "pageRefFeeItems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pageRefAnnualFees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefAnnualFees" ADD CONSTRAINT "pageRefAnnualFees_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefRefundTiers" ADD CONSTRAINT "pageRefRefundTiers_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefRefundSteps" ADD CONSTRAINT "pageRefRefundSteps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefPubNotes" ADD CONSTRAINT "pageRefPubNotes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefPubs" ADD CONSTRAINT "pageRefPubs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefPrevIssues" ADD CONSTRAINT "pageRefPrevIssues_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_html" ADD CONSTRAINT "_pages_v_blocks_rich_html_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefTeamContribs_v" ADD CONSTRAINT "_pageRefTeamContribs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pageRefTeam_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefTeam_v" ADD CONSTRAINT "_pageRefTeam_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefBrochFeats_v" ADD CONSTRAINT "_pageRefBrochFeats_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefCutoffs_v" ADD CONSTRAINT "_pageRefCutoffs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefOldBrochures_v" ADD CONSTRAINT "_pageRefOldBrochures_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefFeeItems_v" ADD CONSTRAINT "_pageRefFeeItems_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pageRefAnnualFees_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefAnnualFees_v" ADD CONSTRAINT "_pageRefAnnualFees_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefRefundTiers_v" ADD CONSTRAINT "_pageRefRefundTiers_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefRefundSteps_v" ADD CONSTRAINT "_pageRefRefundSteps_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefPubNotes_v" ADD CONSTRAINT "_pageRefPubNotes_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefPubs_v" ADD CONSTRAINT "_pageRefPubs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefPrevIssues_v" ADD CONSTRAINT "_pageRefPrevIssues_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_rich_html_order_idx" ON "pages_blocks_rich_html" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_html_parent_id_idx" ON "pages_blocks_rich_html" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_html_path_idx" ON "pages_blocks_rich_html" USING btree ("_path");
  CREATE INDEX "pageRefTeamContribs_order_idx" ON "pageRefTeamContribs" USING btree ("_order");
  CREATE INDEX "pageRefTeamContribs_parent_id_idx" ON "pageRefTeamContribs" USING btree ("_parent_id");
  CREATE INDEX "pageRefTeam_order_idx" ON "pageRefTeam" USING btree ("_order");
  CREATE INDEX "pageRefTeam_parent_id_idx" ON "pageRefTeam" USING btree ("_parent_id");
  CREATE INDEX "pageRefBrochFeats_order_idx" ON "pageRefBrochFeats" USING btree ("_order");
  CREATE INDEX "pageRefBrochFeats_parent_id_idx" ON "pageRefBrochFeats" USING btree ("_parent_id");
  CREATE INDEX "pageRefCutoffs_order_idx" ON "pageRefCutoffs" USING btree ("_order");
  CREATE INDEX "pageRefCutoffs_parent_id_idx" ON "pageRefCutoffs" USING btree ("_parent_id");
  CREATE INDEX "pageRefOldBrochures_order_idx" ON "pageRefOldBrochures" USING btree ("_order");
  CREATE INDEX "pageRefOldBrochures_parent_id_idx" ON "pageRefOldBrochures" USING btree ("_parent_id");
  CREATE INDEX "pageRefFeeItems_order_idx" ON "pageRefFeeItems" USING btree ("_order");
  CREATE INDEX "pageRefFeeItems_parent_id_idx" ON "pageRefFeeItems" USING btree ("_parent_id");
  CREATE INDEX "pageRefAnnualFees_order_idx" ON "pageRefAnnualFees" USING btree ("_order");
  CREATE INDEX "pageRefAnnualFees_parent_id_idx" ON "pageRefAnnualFees" USING btree ("_parent_id");
  CREATE INDEX "pageRefRefundTiers_order_idx" ON "pageRefRefundTiers" USING btree ("_order");
  CREATE INDEX "pageRefRefundTiers_parent_id_idx" ON "pageRefRefundTiers" USING btree ("_parent_id");
  CREATE INDEX "pageRefRefundSteps_order_idx" ON "pageRefRefundSteps" USING btree ("_order");
  CREATE INDEX "pageRefRefundSteps_parent_id_idx" ON "pageRefRefundSteps" USING btree ("_parent_id");
  CREATE INDEX "pageRefPubNotes_order_idx" ON "pageRefPubNotes" USING btree ("_order");
  CREATE INDEX "pageRefPubNotes_parent_id_idx" ON "pageRefPubNotes" USING btree ("_parent_id");
  CREATE INDEX "pageRefPubs_order_idx" ON "pageRefPubs" USING btree ("_order");
  CREATE INDEX "pageRefPubs_parent_id_idx" ON "pageRefPubs" USING btree ("_parent_id");
  CREATE INDEX "pageRefPrevIssues_order_idx" ON "pageRefPrevIssues" USING btree ("_order");
  CREATE INDEX "pageRefPrevIssues_parent_id_idx" ON "pageRefPrevIssues" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_html_order_idx" ON "_pages_v_blocks_rich_html" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_html_parent_id_idx" ON "_pages_v_blocks_rich_html" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_html_path_idx" ON "_pages_v_blocks_rich_html" USING btree ("_path");
  CREATE INDEX "_pageRefTeamContribs_v_order_idx" ON "_pageRefTeamContribs_v" USING btree ("_order");
  CREATE INDEX "_pageRefTeamContribs_v_parent_id_idx" ON "_pageRefTeamContribs_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefTeam_v_order_idx" ON "_pageRefTeam_v" USING btree ("_order");
  CREATE INDEX "_pageRefTeam_v_parent_id_idx" ON "_pageRefTeam_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefBrochFeats_v_order_idx" ON "_pageRefBrochFeats_v" USING btree ("_order");
  CREATE INDEX "_pageRefBrochFeats_v_parent_id_idx" ON "_pageRefBrochFeats_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefCutoffs_v_order_idx" ON "_pageRefCutoffs_v" USING btree ("_order");
  CREATE INDEX "_pageRefCutoffs_v_parent_id_idx" ON "_pageRefCutoffs_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefOldBrochures_v_order_idx" ON "_pageRefOldBrochures_v" USING btree ("_order");
  CREATE INDEX "_pageRefOldBrochures_v_parent_id_idx" ON "_pageRefOldBrochures_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefFeeItems_v_order_idx" ON "_pageRefFeeItems_v" USING btree ("_order");
  CREATE INDEX "_pageRefFeeItems_v_parent_id_idx" ON "_pageRefFeeItems_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefAnnualFees_v_order_idx" ON "_pageRefAnnualFees_v" USING btree ("_order");
  CREATE INDEX "_pageRefAnnualFees_v_parent_id_idx" ON "_pageRefAnnualFees_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefRefundTiers_v_order_idx" ON "_pageRefRefundTiers_v" USING btree ("_order");
  CREATE INDEX "_pageRefRefundTiers_v_parent_id_idx" ON "_pageRefRefundTiers_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefRefundSteps_v_order_idx" ON "_pageRefRefundSteps_v" USING btree ("_order");
  CREATE INDEX "_pageRefRefundSteps_v_parent_id_idx" ON "_pageRefRefundSteps_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefPubNotes_v_order_idx" ON "_pageRefPubNotes_v" USING btree ("_order");
  CREATE INDEX "_pageRefPubNotes_v_parent_id_idx" ON "_pageRefPubNotes_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefPubs_v_order_idx" ON "_pageRefPubs_v" USING btree ("_order");
  CREATE INDEX "_pageRefPubs_v_parent_id_idx" ON "_pageRefPubs_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefPrevIssues_v_order_idx" ON "_pageRefPrevIssues_v" USING btree ("_order");
  CREATE INDEX "_pageRefPrevIssues_v_parent_id_idx" ON "_pageRefPrevIssues_v" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_rich_html" CASCADE;
  DROP TABLE "pageRefTeamContribs" CASCADE;
  DROP TABLE "pageRefTeam" CASCADE;
  DROP TABLE "pageRefBrochFeats" CASCADE;
  DROP TABLE "pageRefCutoffs" CASCADE;
  DROP TABLE "pageRefOldBrochures" CASCADE;
  DROP TABLE "pageRefFeeItems" CASCADE;
  DROP TABLE "pageRefAnnualFees" CASCADE;
  DROP TABLE "pageRefRefundTiers" CASCADE;
  DROP TABLE "pageRefRefundSteps" CASCADE;
  DROP TABLE "pageRefPubNotes" CASCADE;
  DROP TABLE "pageRefPubs" CASCADE;
  DROP TABLE "pageRefPrevIssues" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_html" CASCADE;
  DROP TABLE "_pageRefTeamContribs_v" CASCADE;
  DROP TABLE "_pageRefTeam_v" CASCADE;
  DROP TABLE "_pageRefBrochFeats_v" CASCADE;
  DROP TABLE "_pageRefCutoffs_v" CASCADE;
  DROP TABLE "_pageRefOldBrochures_v" CASCADE;
  DROP TABLE "_pageRefFeeItems_v" CASCADE;
  DROP TABLE "_pageRefAnnualFees_v" CASCADE;
  DROP TABLE "_pageRefRefundTiers_v" CASCADE;
  DROP TABLE "_pageRefRefundSteps_v" CASCADE;
  DROP TABLE "_pageRefPubNotes_v" CASCADE;
  DROP TABLE "_pageRefPubs_v" CASCADE;
  DROP TABLE "_pageRefPrevIssues_v" CASCADE;
  ALTER TABLE "pageRefMetrics" DROP COLUMN "url";
  ALTER TABLE "pageRefMetrics" DROP COLUMN "description";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_seo_description";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_layout";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_stats_strip";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_sidebar_html";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_brochure_data_session";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_brochure_data_cet_code_note";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_brochure_data_portal_url";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_brochure_data_advisory_note";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_brochure_data_latest_title";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_brochure_data_latest_summary";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_brochure_data_latest_pdf_url";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_fees_portal_url";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_fees_notice_pdf_url";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_fees_session_note";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_fees_payment_note";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_fees_refund_intro";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_fees_refund_footnote";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_catalog_overview";
  ALTER TABLE "_pageRefMetrics_v" DROP COLUMN "url";
  ALTER TABLE "_pageRefMetrics_v" DROP COLUMN "description";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_seo_description";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_layout";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_stats_strip";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_sidebar_html";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_brochure_data_session";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_brochure_data_cet_code_note";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_brochure_data_portal_url";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_brochure_data_advisory_note";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_brochure_data_latest_title";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_brochure_data_latest_summary";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_brochure_data_latest_pdf_url";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_fees_portal_url";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_fees_notice_pdf_url";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_fees_session_note";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_fees_payment_note";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_fees_refund_intro";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_fees_refund_footnote";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_catalog_overview";
  DROP TYPE "public"."pageRefTeamSec";
  DROP TYPE "public"."pageRefPubCat";
  DROP TYPE "public"."pageRefPubType";
  DROP TYPE "public"."pageRefPubIcon";
  DROP TYPE "public"."pageRefLayout";`)
}
