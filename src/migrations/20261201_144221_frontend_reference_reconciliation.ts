import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_committees_review_status" AS ENUM('unreviewed', 'needs-confirmation', 'verified', 'rejected');
  CREATE TYPE "public"."enum__committees_v_version_review_status" AS ENUM('unreviewed', 'needs-confirmation', 'verified', 'rejected');
  CREATE TYPE "public"."enum_facilitiesPage_partnerships_status" AS ENUM('active', 'in-process');
  CREATE TYPE "public"."enum_facilitiesPage_review_status" AS ENUM('unreviewed', 'needs-confirmation', 'verified', 'rejected');
  CREATE TYPE "public"."enum_facilitiesPage_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__facilitiesPage_v_version_partnerships_status" AS ENUM('active', 'in-process');
  CREATE TYPE "public"."enum__facilitiesPage_v_version_review_status" AS ENUM('unreviewed', 'needs-confirmation', 'verified', 'rejected');
  CREATE TYPE "public"."enum__facilitiesPage_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."memberGroup" AS ENUM('leadership', 'convener');
  CREATE TYPE "public"."inputType" AS ENUM('text', 'email', 'select');
  CREATE TYPE "public"."enum_referenceContent_review_status" AS ENUM('unreviewed', 'needs-confirmation', 'verified', 'rejected');
  CREATE TYPE "public"."enum_referenceContent_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__referenceContent_v_version_review_status" AS ENUM('unreviewed', 'needs-confirmation', 'verified', 'rejected');
  CREATE TYPE "public"."enum__referenceContent_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_virtualTourPage_review_status" AS ENUM('unreviewed', 'needs-confirmation', 'verified', 'rejected');
  CREATE TYPE "public"."enum_virtualTourPage_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__virtualTourPage_v_version_review_status" AS ENUM('unreviewed', 'needs-confirmation', 'verified', 'rejected');
  CREATE TYPE "public"."enum__virtualTourPage_v_version_status" AS ENUM('draft', 'published');
  CREATE TABLE "pageRefMetrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "pageRefBullets" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"detail" varchar,
  	"url" varchar,
  	"action_text" varchar
  );
  
  CREATE TABLE "pageRefFaqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "_pageRefMetrics_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefBullets_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"detail" varchar,
  	"url" varchar,
  	"action_text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pageRefFaqs_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "people_research_interests" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "people_courses_taught" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "people_profile_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "people_profile_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"type" varchar
  );
  
  CREATE TABLE "_people_v_version_research_interests" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_people_v_version_courses_taught" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_people_v_version_profile_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_people_v_version_profile_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"type" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "committees_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "committees_reference_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" varchar
  );
  
  CREATE TABLE "committeeFieldOptions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "committeeFormFields" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"input_type" varchar,
  	"required" boolean DEFAULT false
  );
  
  CREATE TABLE "committeeForms" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar
  );
  
  CREATE TABLE "_committees_v_version_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committees_v_version_reference_sections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committeeFieldOptions_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committeeFormFields_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"input_type" varchar,
  	"required" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_committeeForms_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "societies_objectives" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "societies_what_we_do" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" varchar
  );
  
  CREATE TABLE "societies_programme_past" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"date" varchar,
  	"legacy_image_url" varchar
  );
  
  CREATE TABLE "societies_achievements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" varchar
  );
  
  CREATE TABLE "societies_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" varchar
  );
  
  CREATE TABLE "societies_resources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" varchar
  );
  
  CREATE TABLE "societies_core_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"legacy_image_url" varchar
  );
  
  CREATE TABLE "societies_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "_societies_v_version_objectives" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_societies_v_version_what_we_do" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_societies_v_version_programme_past" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"date" varchar,
  	"legacy_image_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_societies_v_version_achievements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_societies_v_version_projects" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_societies_v_version_resources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"icon" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_societies_v_version_core_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"legacy_image_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_societies_v_version_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "updateSectionItems" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "updateSections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" varchar
  );
  
  CREATE TABLE "updateLinks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "_updateSectionItems_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updateSections_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"heading" varchar,
  	"content" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_updateLinks_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "facilitiesPage_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "facilitiesPage_campus_highlights_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "highlightFeatures" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "facilitiesPage_campus_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"category" varchar,
  	"description" varchar,
  	"legacy_image_url" varchar
  );
  
  CREATE TABLE "facilitiesPage_partnerships" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"partner" varchar,
  	"mou_date" varchar,
  	"expiry_date" varchar,
  	"beneficiaries" varchar,
  	"domain" varchar,
  	"status" "enum_facilitiesPage_partnerships_status"
  );
  
  CREATE TABLE "facilitiesPage_source_references" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"snapshot_file" varchar
  );
  
  CREATE TABLE "facilitiesPage" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"introduction" varchar,
  	"legacy_hero_image_url" varchar,
  	"hero_image_alt" varchar,
  	"review_status" "enum_facilitiesPage_review_status" DEFAULT 'unreviewed',
  	"_status" "enum_facilitiesPage_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_facilitiesPage_v_version_metrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_facilitiesPage_v_version_campus_highlights_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_highlightFeatures_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_facilitiesPage_v_version_campus_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"category" varchar,
  	"description" varchar,
  	"legacy_image_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_facilitiesPage_v_version_partnerships" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"partner" varchar,
  	"mou_date" varchar,
  	"expiry_date" varchar,
  	"beneficiaries" varchar,
  	"domain" varchar,
  	"status" "enum__facilitiesPage_v_version_partnerships_status",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_facilitiesPage_v_version_source_references" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"snapshot_file" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_facilitiesPage_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar,
  	"version_heading" varchar,
  	"version_introduction" varchar,
  	"version_legacy_hero_image_url" varchar,
  	"version_hero_image_alt" varchar,
  	"version_review_status" "enum__facilitiesPage_v_version_review_status" DEFAULT 'unreviewed',
  	"version__status" "enum__facilitiesPage_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "placementMetrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar
  );
  
  CREATE TABLE "placementRecruiters" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"category" varchar,
  	"legacy_logo_url" varchar
  );
  
  CREATE TABLE "placementTraining" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "placementPolicies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "placementCommittee" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"unit" varchar,
  	"group" "memberGroup"
  );
  
  CREATE TABLE "placementCoordinators" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"branch" varchar
  );
  
  CREATE TABLE "festivalItems" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"tag" varchar,
  	"external_url" varchar
  );
  
  CREATE TABLE "fieldOptions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "eventRegFields" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"input_type" "inputType",
  	"validation_note" varchar
  );
  
  CREATE TABLE "eventFestivals" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"kind" varchar,
  	"date" varchar,
  	"place" varchar,
  	"description" varchar,
  	"registration_note" varchar,
  	"registration_enabled" boolean DEFAULT false
  );
  
  CREATE TABLE "societyMetrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "referenceSources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"snapshot_file" varchar
  );
  
  CREATE TABLE "referenceContent" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"placements_page_eyebrow" varchar,
  	"placements_page_heading" varchar,
  	"placements_page_introduction" varchar,
  	"placements_page_legacy_hero_image_url" varchar,
  	"placements_page_training_introduction" varchar,
  	"placements_page_committee_introduction" varchar,
  	"placements_page_records_introduction" varchar,
  	"placements_page_contact_heading" varchar,
  	"placements_page_contact_description" varchar,
  	"placements_page_contact_phone" varchar,
  	"placements_page_contact_email" varchar,
  	"events_page_eyebrow" varchar,
  	"events_page_heading" varchar,
  	"events_page_introduction" varchar,
  	"societies_page_eyebrow" varchar,
  	"societies_page_heading" varchar,
  	"societies_page_introduction" varchar,
  	"placements" jsonb,
  	"events" jsonb,
  	"societies" jsonb,
  	"review_status" "enum_referenceContent_review_status" DEFAULT 'unreviewed',
  	"_status" "enum_referenceContent_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_placementMetrics_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_placementRecruiters_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"category" varchar,
  	"legacy_logo_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_placementTraining_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_placementPolicies_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_placementCommittee_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" varchar,
  	"unit" varchar,
  	"group" "memberGroup",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_placementCoordinators_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"branch" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_festivalItems_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"tag" varchar,
  	"external_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_fieldOptions_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_eventRegFields_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"input_type" "inputType",
  	"validation_note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_eventFestivals_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"kind" varchar,
  	"date" varchar,
  	"place" varchar,
  	"description" varchar,
  	"registration_note" varchar,
  	"registration_enabled" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_societyMetrics_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_referenceSources_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"url" varchar,
  	"snapshot_file" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_referenceContent_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_placements_page_eyebrow" varchar,
  	"version_placements_page_heading" varchar,
  	"version_placements_page_introduction" varchar,
  	"version_placements_page_legacy_hero_image_url" varchar,
  	"version_placements_page_training_introduction" varchar,
  	"version_placements_page_committee_introduction" varchar,
  	"version_placements_page_records_introduction" varchar,
  	"version_placements_page_contact_heading" varchar,
  	"version_placements_page_contact_description" varchar,
  	"version_placements_page_contact_phone" varchar,
  	"version_placements_page_contact_email" varchar,
  	"version_events_page_eyebrow" varchar,
  	"version_events_page_heading" varchar,
  	"version_events_page_introduction" varchar,
  	"version_societies_page_eyebrow" varchar,
  	"version_societies_page_heading" varchar,
  	"version_societies_page_introduction" varchar,
  	"version_placements" jsonb,
  	"version_events" jsonb,
  	"version_societies" jsonb,
  	"version_review_status" "enum__referenceContent_v_version_review_status" DEFAULT 'unreviewed',
  	"version__status" "enum__referenceContent_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "tourMetrics" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "tourCategories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "locationHighlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar
  );
  
  CREATE TABLE "tourLocations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"title" varchar,
  	"category" varchar,
  	"description" varchar,
  	"legacy_image_url" varchar,
  	"legacy_panorama_url" varchar,
  	"media_type" varchar
  );
  
  CREATE TABLE "photoCategories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"name" varchar,
  	"short_name" varchar,
  	"description" varchar,
  	"count" numeric,
  	"legacy_preview_url" varchar
  );
  
  CREATE TABLE "tourPhotos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"title" varchar,
  	"description" varchar,
  	"category_key" varchar,
  	"category_name" varchar,
  	"category_short_name" varchar,
  	"resolution" varchar,
  	"legacy_image_url" varchar
  );
  
  CREATE TABLE "tourSources" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"snapshot_file" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "virtualTourPage" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"heading" varchar,
  	"introduction" varchar,
  	"visit_heading" varchar,
  	"visit_description" varchar,
  	"visit_path" varchar,
  	"review_status" "enum_virtualTourPage_review_status" DEFAULT 'unreviewed',
  	"_status" "enum_virtualTourPage_status" DEFAULT 'draft',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_tourMetrics_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tourCategories_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_locationHighlights_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tourLocations_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"title" varchar,
  	"category" varchar,
  	"description" varchar,
  	"legacy_image_url" varchar,
  	"legacy_panorama_url" varchar,
  	"media_type" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_photoCategories_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"name" varchar,
  	"short_name" varchar,
  	"description" varchar,
  	"count" numeric,
  	"legacy_preview_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tourPhotos_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"title" varchar,
  	"description" varchar,
  	"category_key" varchar,
  	"category_name" varchar,
  	"category_short_name" varchar,
  	"resolution" varchar,
  	"legacy_image_url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_tourSources_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"snapshot_file" varchar,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_virtualTourPage_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_eyebrow" varchar,
  	"version_heading" varchar,
  	"version_introduction" varchar,
  	"version_visit_heading" varchar,
  	"version_visit_description" varchar,
  	"version_visit_path" varchar,
  	"version_review_status" "enum__virtualTourPage_v_version_review_status" DEFAULT 'unreviewed',
  	"version__status" "enum__virtualTourPage_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_category" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_subtitle" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_legacy_hero_image_url" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_hero_image_alt" varchar;
  ALTER TABLE "pages" ADD COLUMN "reference_presentation_source_profile" jsonb;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_category" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_subtitle" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_legacy_hero_image_url" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_hero_image_alt" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_reference_presentation_source_profile" jsonb;
  ALTER TABLE "committees" ADD COLUMN "category" varchar;
  ALTER TABLE "committees" ADD COLUMN "subtitle" varchar;
  ALTER TABLE "committees" ADD COLUMN "legacy_hero_image_url" varchar;
  ALTER TABLE "committees" ADD COLUMN "hero_image_alt" varchar;
  ALTER TABLE "committees" ADD COLUMN "reference_profile" jsonb;
  ALTER TABLE "committees" ADD COLUMN "review_status" "enum_committees_review_status" DEFAULT 'unreviewed';
  ALTER TABLE "_committees_v" ADD COLUMN "version_category" varchar;
  ALTER TABLE "_committees_v" ADD COLUMN "version_subtitle" varchar;
  ALTER TABLE "_committees_v" ADD COLUMN "version_legacy_hero_image_url" varchar;
  ALTER TABLE "_committees_v" ADD COLUMN "version_hero_image_alt" varchar;
  ALTER TABLE "_committees_v" ADD COLUMN "version_reference_profile" jsonb;
  ALTER TABLE "_committees_v" ADD COLUMN "version_review_status" "enum__committees_v_version_review_status" DEFAULT 'unreviewed';
  ALTER TABLE "societies_faculty_coordinators" ADD COLUMN "legacy_image_url" varchar;
  ALTER TABLE "societies_student_leaders" ADD COLUMN "legacy_image_url" varchar;
  ALTER TABLE "societies_legacy_images" ADD COLUMN "caption" varchar;
  ALTER TABLE "societies_legacy_images" ADD COLUMN "category" varchar;
  ALTER TABLE "societies" ADD COLUMN "tagline" varchar;
  ALTER TABLE "societies" ADD COLUMN "short_name" varchar;
  ALTER TABLE "societies" ADD COLUMN "logo_text" varchar;
  ALTER TABLE "societies" ADD COLUMN "logo_symbol" varchar;
  ALTER TABLE "societies" ADD COLUMN "department_scope" varchar;
  ALTER TABLE "societies" ADD COLUMN "location" varchar;
  ALTER TABLE "societies" ADD COLUMN "office_room" varchar;
  ALTER TABLE "societies" ADD COLUMN "detailed_about" varchar;
  ALTER TABLE "societies" ADD COLUMN "membership" varchar;
  ALTER TABLE "societies" ADD COLUMN "member_count_label" varchar;
  ALTER TABLE "societies" ADD COLUMN "mission" varchar;
  ALTER TABLE "societies" ADD COLUMN "vision" varchar;
  ALTER TABLE "societies" ADD COLUMN "programme_upcoming_title" varchar;
  ALTER TABLE "societies" ADD COLUMN "programme_upcoming_date" varchar;
  ALTER TABLE "societies" ADD COLUMN "programme_upcoming_time" varchar;
  ALTER TABLE "societies" ADD COLUMN "programme_upcoming_location" varchar;
  ALTER TABLE "societies" ADD COLUMN "programme_upcoming_description" varchar;
  ALTER TABLE "societies" ADD COLUMN "core_team_count_label" varchar;
  ALTER TABLE "societies" ADD COLUMN "recruitment_is_open" boolean DEFAULT false;
  ALTER TABLE "societies" ADD COLUMN "recruitment_badge" varchar;
  ALTER TABLE "societies" ADD COLUMN "recruitment_title" varchar;
  ALTER TABLE "societies" ADD COLUMN "recruitment_description" varchar;
  ALTER TABLE "societies" ADD COLUMN "recruitment_url" varchar;
  ALTER TABLE "societies" ADD COLUMN "reference_profile" jsonb;
  ALTER TABLE "societies" ADD COLUMN "legacy_logo_url" varchar;
  ALTER TABLE "societies" ADD COLUMN "legacy_hero_image_url" varchar;
  ALTER TABLE "_societies_v_version_faculty_coordinators" ADD COLUMN "legacy_image_url" varchar;
  ALTER TABLE "_societies_v_version_student_leaders" ADD COLUMN "legacy_image_url" varchar;
  ALTER TABLE "_societies_v_version_legacy_images" ADD COLUMN "caption" varchar;
  ALTER TABLE "_societies_v_version_legacy_images" ADD COLUMN "category" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_tagline" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_short_name" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_logo_text" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_logo_symbol" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_department_scope" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_location" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_office_room" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_detailed_about" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_membership" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_member_count_label" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_mission" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_vision" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_programme_upcoming_title" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_programme_upcoming_date" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_programme_upcoming_time" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_programme_upcoming_location" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_programme_upcoming_description" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_core_team_count_label" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_recruitment_is_open" boolean DEFAULT false;
  ALTER TABLE "_societies_v" ADD COLUMN "version_recruitment_badge" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_recruitment_title" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_recruitment_description" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_recruitment_url" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_reference_profile" jsonb;
  ALTER TABLE "_societies_v" ADD COLUMN "version_legacy_logo_url" varchar;
  ALTER TABLE "_societies_v" ADD COLUMN "version_legacy_hero_image_url" varchar;
  ALTER TABLE "updates_legacy_attachments" ADD COLUMN "size" varchar;
  ALTER TABLE "updates" ADD COLUMN "reference_label" varchar;
  ALTER TABLE "updates" ADD COLUMN "legacy_thumbnail_url" varchar;
  ALTER TABLE "updates" ADD COLUMN "reference_profile" jsonb;
  ALTER TABLE "_updates_v_version_legacy_attachments" ADD COLUMN "size" varchar;
  ALTER TABLE "_updates_v" ADD COLUMN "version_reference_label" varchar;
  ALTER TABLE "_updates_v" ADD COLUMN "version_legacy_thumbnail_url" varchar;
  ALTER TABLE "_updates_v" ADD COLUMN "version_reference_profile" jsonb;
  ALTER TABLE "pageRefMetrics" ADD CONSTRAINT "pageRefMetrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefBullets" ADD CONSTRAINT "pageRefBullets_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pageRefFaqs" ADD CONSTRAINT "pageRefFaqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefMetrics_v" ADD CONSTRAINT "_pageRefMetrics_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefBullets_v" ADD CONSTRAINT "_pageRefBullets_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pageRefFaqs_v" ADD CONSTRAINT "_pageRefFaqs_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "people_research_interests" ADD CONSTRAINT "people_research_interests_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "people_courses_taught" ADD CONSTRAINT "people_courses_taught_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "people_profile_metrics" ADD CONSTRAINT "people_profile_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "people_profile_links" ADD CONSTRAINT "people_profile_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_people_v_version_research_interests" ADD CONSTRAINT "_people_v_version_research_interests_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_people_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_people_v_version_courses_taught" ADD CONSTRAINT "_people_v_version_courses_taught_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_people_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_people_v_version_profile_metrics" ADD CONSTRAINT "_people_v_version_profile_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_people_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_people_v_version_profile_links" ADD CONSTRAINT "_people_v_version_profile_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_people_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committees_metrics" ADD CONSTRAINT "committees_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committees_reference_sections" ADD CONSTRAINT "committees_reference_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committeeFieldOptions" ADD CONSTRAINT "committeeFieldOptions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committeeFormFields"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committeeFormFields" ADD CONSTRAINT "committeeFormFields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committeeForms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "committeeForms" ADD CONSTRAINT "committeeForms_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."committees"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committees_v_version_metrics" ADD CONSTRAINT "_committees_v_version_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committees_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committees_v_version_reference_sections" ADD CONSTRAINT "_committees_v_version_reference_sections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committees_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committeeFieldOptions_v" ADD CONSTRAINT "_committeeFieldOptions_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committeeFormFields_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committeeFormFields_v" ADD CONSTRAINT "_committeeFormFields_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committeeForms_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_committeeForms_v" ADD CONSTRAINT "_committeeForms_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_committees_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "societies_objectives" ADD CONSTRAINT "societies_objectives_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."societies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "societies_what_we_do" ADD CONSTRAINT "societies_what_we_do_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."societies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "societies_programme_past" ADD CONSTRAINT "societies_programme_past_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."societies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "societies_achievements" ADD CONSTRAINT "societies_achievements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."societies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "societies_projects" ADD CONSTRAINT "societies_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."societies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "societies_resources" ADD CONSTRAINT "societies_resources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."societies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "societies_core_team" ADD CONSTRAINT "societies_core_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."societies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "societies_faqs" ADD CONSTRAINT "societies_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."societies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_societies_v_version_objectives" ADD CONSTRAINT "_societies_v_version_objectives_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_societies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_societies_v_version_what_we_do" ADD CONSTRAINT "_societies_v_version_what_we_do_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_societies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_societies_v_version_programme_past" ADD CONSTRAINT "_societies_v_version_programme_past_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_societies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_societies_v_version_achievements" ADD CONSTRAINT "_societies_v_version_achievements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_societies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_societies_v_version_projects" ADD CONSTRAINT "_societies_v_version_projects_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_societies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_societies_v_version_resources" ADD CONSTRAINT "_societies_v_version_resources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_societies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_societies_v_version_core_team" ADD CONSTRAINT "_societies_v_version_core_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_societies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_societies_v_version_faqs" ADD CONSTRAINT "_societies_v_version_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_societies_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updateSectionItems" ADD CONSTRAINT "updateSectionItems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updateSections"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updateSections" ADD CONSTRAINT "updateSections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "updateLinks" ADD CONSTRAINT "updateLinks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updateSectionItems_v" ADD CONSTRAINT "_updateSectionItems_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updateSections_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updateSections_v" ADD CONSTRAINT "_updateSections_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_updateLinks_v" ADD CONSTRAINT "_updateLinks_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "facilitiesPage_metrics" ADD CONSTRAINT "facilitiesPage_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."facilitiesPage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "facilitiesPage_campus_highlights_facts" ADD CONSTRAINT "facilitiesPage_campus_highlights_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."facilitiesPage_campus_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "highlightFeatures" ADD CONSTRAINT "highlightFeatures_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."facilitiesPage_campus_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "facilitiesPage_campus_highlights" ADD CONSTRAINT "facilitiesPage_campus_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."facilitiesPage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "facilitiesPage_partnerships" ADD CONSTRAINT "facilitiesPage_partnerships_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."facilitiesPage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "facilitiesPage_source_references" ADD CONSTRAINT "facilitiesPage_source_references_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."facilitiesPage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_facilitiesPage_v_version_metrics" ADD CONSTRAINT "_facilitiesPage_v_version_metrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_facilitiesPage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_facilitiesPage_v_version_campus_highlights_facts" ADD CONSTRAINT "_facilitiesPage_v_version_campus_highlights_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_facilitiesPage_v_version_campus_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_highlightFeatures_v" ADD CONSTRAINT "_highlightFeatures_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_facilitiesPage_v_version_campus_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_facilitiesPage_v_version_campus_highlights" ADD CONSTRAINT "_facilitiesPage_v_version_campus_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_facilitiesPage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_facilitiesPage_v_version_partnerships" ADD CONSTRAINT "_facilitiesPage_v_version_partnerships_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_facilitiesPage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_facilitiesPage_v_version_source_references" ADD CONSTRAINT "_facilitiesPage_v_version_source_references_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_facilitiesPage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "placementMetrics" ADD CONSTRAINT "placementMetrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."referenceContent"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "placementRecruiters" ADD CONSTRAINT "placementRecruiters_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."referenceContent"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "placementTraining" ADD CONSTRAINT "placementTraining_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."referenceContent"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "placementPolicies" ADD CONSTRAINT "placementPolicies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."referenceContent"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "placementCommittee" ADD CONSTRAINT "placementCommittee_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."referenceContent"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "placementCoordinators" ADD CONSTRAINT "placementCoordinators_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."referenceContent"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "festivalItems" ADD CONSTRAINT "festivalItems_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."eventFestivals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "fieldOptions" ADD CONSTRAINT "fieldOptions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."eventRegFields"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "eventRegFields" ADD CONSTRAINT "eventRegFields_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."eventFestivals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "eventFestivals" ADD CONSTRAINT "eventFestivals_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."referenceContent"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "societyMetrics" ADD CONSTRAINT "societyMetrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."referenceContent"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "referenceSources" ADD CONSTRAINT "referenceSources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."referenceContent"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_placementMetrics_v" ADD CONSTRAINT "_placementMetrics_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_referenceContent_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_placementRecruiters_v" ADD CONSTRAINT "_placementRecruiters_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_referenceContent_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_placementTraining_v" ADD CONSTRAINT "_placementTraining_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_referenceContent_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_placementPolicies_v" ADD CONSTRAINT "_placementPolicies_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_referenceContent_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_placementCommittee_v" ADD CONSTRAINT "_placementCommittee_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_referenceContent_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_placementCoordinators_v" ADD CONSTRAINT "_placementCoordinators_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_referenceContent_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_festivalItems_v" ADD CONSTRAINT "_festivalItems_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_eventFestivals_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_fieldOptions_v" ADD CONSTRAINT "_fieldOptions_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_eventRegFields_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_eventRegFields_v" ADD CONSTRAINT "_eventRegFields_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_eventFestivals_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_eventFestivals_v" ADD CONSTRAINT "_eventFestivals_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_referenceContent_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_societyMetrics_v" ADD CONSTRAINT "_societyMetrics_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_referenceContent_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_referenceSources_v" ADD CONSTRAINT "_referenceSources_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_referenceContent_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tourMetrics" ADD CONSTRAINT "tourMetrics_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."virtualTourPage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tourCategories" ADD CONSTRAINT "tourCategories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."virtualTourPage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locationHighlights" ADD CONSTRAINT "locationHighlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tourLocations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tourLocations" ADD CONSTRAINT "tourLocations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."virtualTourPage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "photoCategories" ADD CONSTRAINT "photoCategories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."virtualTourPage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tourPhotos" ADD CONSTRAINT "tourPhotos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."virtualTourPage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tourSources" ADD CONSTRAINT "tourSources_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."virtualTourPage"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tourMetrics_v" ADD CONSTRAINT "_tourMetrics_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_virtualTourPage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tourCategories_v" ADD CONSTRAINT "_tourCategories_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_virtualTourPage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_locationHighlights_v" ADD CONSTRAINT "_locationHighlights_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_tourLocations_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tourLocations_v" ADD CONSTRAINT "_tourLocations_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_virtualTourPage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_photoCategories_v" ADD CONSTRAINT "_photoCategories_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_virtualTourPage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tourPhotos_v" ADD CONSTRAINT "_tourPhotos_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_virtualTourPage_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_tourSources_v" ADD CONSTRAINT "_tourSources_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_virtualTourPage_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pageRefMetrics_order_idx" ON "pageRefMetrics" USING btree ("_order");
  CREATE INDEX "pageRefMetrics_parent_id_idx" ON "pageRefMetrics" USING btree ("_parent_id");
  CREATE INDEX "pageRefBullets_order_idx" ON "pageRefBullets" USING btree ("_order");
  CREATE INDEX "pageRefBullets_parent_id_idx" ON "pageRefBullets" USING btree ("_parent_id");
  CREATE INDEX "pageRefFaqs_order_idx" ON "pageRefFaqs" USING btree ("_order");
  CREATE INDEX "pageRefFaqs_parent_id_idx" ON "pageRefFaqs" USING btree ("_parent_id");
  CREATE INDEX "_pageRefMetrics_v_order_idx" ON "_pageRefMetrics_v" USING btree ("_order");
  CREATE INDEX "_pageRefMetrics_v_parent_id_idx" ON "_pageRefMetrics_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefBullets_v_order_idx" ON "_pageRefBullets_v" USING btree ("_order");
  CREATE INDEX "_pageRefBullets_v_parent_id_idx" ON "_pageRefBullets_v" USING btree ("_parent_id");
  CREATE INDEX "_pageRefFaqs_v_order_idx" ON "_pageRefFaqs_v" USING btree ("_order");
  CREATE INDEX "_pageRefFaqs_v_parent_id_idx" ON "_pageRefFaqs_v" USING btree ("_parent_id");
  CREATE INDEX "people_research_interests_order_idx" ON "people_research_interests" USING btree ("_order");
  CREATE INDEX "people_research_interests_parent_id_idx" ON "people_research_interests" USING btree ("_parent_id");
  CREATE INDEX "people_courses_taught_order_idx" ON "people_courses_taught" USING btree ("_order");
  CREATE INDEX "people_courses_taught_parent_id_idx" ON "people_courses_taught" USING btree ("_parent_id");
  CREATE INDEX "people_profile_metrics_order_idx" ON "people_profile_metrics" USING btree ("_order");
  CREATE INDEX "people_profile_metrics_parent_id_idx" ON "people_profile_metrics" USING btree ("_parent_id");
  CREATE INDEX "people_profile_links_order_idx" ON "people_profile_links" USING btree ("_order");
  CREATE INDEX "people_profile_links_parent_id_idx" ON "people_profile_links" USING btree ("_parent_id");
  CREATE INDEX "_people_v_version_research_interests_order_idx" ON "_people_v_version_research_interests" USING btree ("_order");
  CREATE INDEX "_people_v_version_research_interests_parent_id_idx" ON "_people_v_version_research_interests" USING btree ("_parent_id");
  CREATE INDEX "_people_v_version_courses_taught_order_idx" ON "_people_v_version_courses_taught" USING btree ("_order");
  CREATE INDEX "_people_v_version_courses_taught_parent_id_idx" ON "_people_v_version_courses_taught" USING btree ("_parent_id");
  CREATE INDEX "_people_v_version_profile_metrics_order_idx" ON "_people_v_version_profile_metrics" USING btree ("_order");
  CREATE INDEX "_people_v_version_profile_metrics_parent_id_idx" ON "_people_v_version_profile_metrics" USING btree ("_parent_id");
  CREATE INDEX "_people_v_version_profile_links_order_idx" ON "_people_v_version_profile_links" USING btree ("_order");
  CREATE INDEX "_people_v_version_profile_links_parent_id_idx" ON "_people_v_version_profile_links" USING btree ("_parent_id");
  CREATE INDEX "committees_metrics_order_idx" ON "committees_metrics" USING btree ("_order");
  CREATE INDEX "committees_metrics_parent_id_idx" ON "committees_metrics" USING btree ("_parent_id");
  CREATE INDEX "committees_reference_sections_order_idx" ON "committees_reference_sections" USING btree ("_order");
  CREATE INDEX "committees_reference_sections_parent_id_idx" ON "committees_reference_sections" USING btree ("_parent_id");
  CREATE INDEX "committeeFieldOptions_order_idx" ON "committeeFieldOptions" USING btree ("_order");
  CREATE INDEX "committeeFieldOptions_parent_id_idx" ON "committeeFieldOptions" USING btree ("_parent_id");
  CREATE INDEX "committeeFormFields_order_idx" ON "committeeFormFields" USING btree ("_order");
  CREATE INDEX "committeeFormFields_parent_id_idx" ON "committeeFormFields" USING btree ("_parent_id");
  CREATE INDEX "committeeForms_order_idx" ON "committeeForms" USING btree ("_order");
  CREATE INDEX "committeeForms_parent_id_idx" ON "committeeForms" USING btree ("_parent_id");
  CREATE INDEX "_committees_v_version_metrics_order_idx" ON "_committees_v_version_metrics" USING btree ("_order");
  CREATE INDEX "_committees_v_version_metrics_parent_id_idx" ON "_committees_v_version_metrics" USING btree ("_parent_id");
  CREATE INDEX "_committees_v_version_reference_sections_order_idx" ON "_committees_v_version_reference_sections" USING btree ("_order");
  CREATE INDEX "_committees_v_version_reference_sections_parent_id_idx" ON "_committees_v_version_reference_sections" USING btree ("_parent_id");
  CREATE INDEX "_committeeFieldOptions_v_order_idx" ON "_committeeFieldOptions_v" USING btree ("_order");
  CREATE INDEX "_committeeFieldOptions_v_parent_id_idx" ON "_committeeFieldOptions_v" USING btree ("_parent_id");
  CREATE INDEX "_committeeFormFields_v_order_idx" ON "_committeeFormFields_v" USING btree ("_order");
  CREATE INDEX "_committeeFormFields_v_parent_id_idx" ON "_committeeFormFields_v" USING btree ("_parent_id");
  CREATE INDEX "_committeeForms_v_order_idx" ON "_committeeForms_v" USING btree ("_order");
  CREATE INDEX "_committeeForms_v_parent_id_idx" ON "_committeeForms_v" USING btree ("_parent_id");
  CREATE INDEX "societies_objectives_order_idx" ON "societies_objectives" USING btree ("_order");
  CREATE INDEX "societies_objectives_parent_id_idx" ON "societies_objectives" USING btree ("_parent_id");
  CREATE INDEX "societies_what_we_do_order_idx" ON "societies_what_we_do" USING btree ("_order");
  CREATE INDEX "societies_what_we_do_parent_id_idx" ON "societies_what_we_do" USING btree ("_parent_id");
  CREATE INDEX "societies_programme_past_order_idx" ON "societies_programme_past" USING btree ("_order");
  CREATE INDEX "societies_programme_past_parent_id_idx" ON "societies_programme_past" USING btree ("_parent_id");
  CREATE INDEX "societies_achievements_order_idx" ON "societies_achievements" USING btree ("_order");
  CREATE INDEX "societies_achievements_parent_id_idx" ON "societies_achievements" USING btree ("_parent_id");
  CREATE INDEX "societies_projects_order_idx" ON "societies_projects" USING btree ("_order");
  CREATE INDEX "societies_projects_parent_id_idx" ON "societies_projects" USING btree ("_parent_id");
  CREATE INDEX "societies_resources_order_idx" ON "societies_resources" USING btree ("_order");
  CREATE INDEX "societies_resources_parent_id_idx" ON "societies_resources" USING btree ("_parent_id");
  CREATE INDEX "societies_core_team_order_idx" ON "societies_core_team" USING btree ("_order");
  CREATE INDEX "societies_core_team_parent_id_idx" ON "societies_core_team" USING btree ("_parent_id");
  CREATE INDEX "societies_faqs_order_idx" ON "societies_faqs" USING btree ("_order");
  CREATE INDEX "societies_faqs_parent_id_idx" ON "societies_faqs" USING btree ("_parent_id");
  CREATE INDEX "_societies_v_version_objectives_order_idx" ON "_societies_v_version_objectives" USING btree ("_order");
  CREATE INDEX "_societies_v_version_objectives_parent_id_idx" ON "_societies_v_version_objectives" USING btree ("_parent_id");
  CREATE INDEX "_societies_v_version_what_we_do_order_idx" ON "_societies_v_version_what_we_do" USING btree ("_order");
  CREATE INDEX "_societies_v_version_what_we_do_parent_id_idx" ON "_societies_v_version_what_we_do" USING btree ("_parent_id");
  CREATE INDEX "_societies_v_version_programme_past_order_idx" ON "_societies_v_version_programme_past" USING btree ("_order");
  CREATE INDEX "_societies_v_version_programme_past_parent_id_idx" ON "_societies_v_version_programme_past" USING btree ("_parent_id");
  CREATE INDEX "_societies_v_version_achievements_order_idx" ON "_societies_v_version_achievements" USING btree ("_order");
  CREATE INDEX "_societies_v_version_achievements_parent_id_idx" ON "_societies_v_version_achievements" USING btree ("_parent_id");
  CREATE INDEX "_societies_v_version_projects_order_idx" ON "_societies_v_version_projects" USING btree ("_order");
  CREATE INDEX "_societies_v_version_projects_parent_id_idx" ON "_societies_v_version_projects" USING btree ("_parent_id");
  CREATE INDEX "_societies_v_version_resources_order_idx" ON "_societies_v_version_resources" USING btree ("_order");
  CREATE INDEX "_societies_v_version_resources_parent_id_idx" ON "_societies_v_version_resources" USING btree ("_parent_id");
  CREATE INDEX "_societies_v_version_core_team_order_idx" ON "_societies_v_version_core_team" USING btree ("_order");
  CREATE INDEX "_societies_v_version_core_team_parent_id_idx" ON "_societies_v_version_core_team" USING btree ("_parent_id");
  CREATE INDEX "_societies_v_version_faqs_order_idx" ON "_societies_v_version_faqs" USING btree ("_order");
  CREATE INDEX "_societies_v_version_faqs_parent_id_idx" ON "_societies_v_version_faqs" USING btree ("_parent_id");
  CREATE INDEX "updateSectionItems_order_idx" ON "updateSectionItems" USING btree ("_order");
  CREATE INDEX "updateSectionItems_parent_id_idx" ON "updateSectionItems" USING btree ("_parent_id");
  CREATE INDEX "updateSections_order_idx" ON "updateSections" USING btree ("_order");
  CREATE INDEX "updateSections_parent_id_idx" ON "updateSections" USING btree ("_parent_id");
  CREATE INDEX "updateLinks_order_idx" ON "updateLinks" USING btree ("_order");
  CREATE INDEX "updateLinks_parent_id_idx" ON "updateLinks" USING btree ("_parent_id");
  CREATE INDEX "_updateSectionItems_v_order_idx" ON "_updateSectionItems_v" USING btree ("_order");
  CREATE INDEX "_updateSectionItems_v_parent_id_idx" ON "_updateSectionItems_v" USING btree ("_parent_id");
  CREATE INDEX "_updateSections_v_order_idx" ON "_updateSections_v" USING btree ("_order");
  CREATE INDEX "_updateSections_v_parent_id_idx" ON "_updateSections_v" USING btree ("_parent_id");
  CREATE INDEX "_updateLinks_v_order_idx" ON "_updateLinks_v" USING btree ("_order");
  CREATE INDEX "_updateLinks_v_parent_id_idx" ON "_updateLinks_v" USING btree ("_parent_id");
  CREATE INDEX "facilitiesPage_metrics_order_idx" ON "facilitiesPage_metrics" USING btree ("_order");
  CREATE INDEX "facilitiesPage_metrics_parent_id_idx" ON "facilitiesPage_metrics" USING btree ("_parent_id");
  CREATE INDEX "facilitiesPage_campus_highlights_facts_order_idx" ON "facilitiesPage_campus_highlights_facts" USING btree ("_order");
  CREATE INDEX "facilitiesPage_campus_highlights_facts_parent_id_idx" ON "facilitiesPage_campus_highlights_facts" USING btree ("_parent_id");
  CREATE INDEX "highlightFeatures_order_idx" ON "highlightFeatures" USING btree ("_order");
  CREATE INDEX "highlightFeatures_parent_id_idx" ON "highlightFeatures" USING btree ("_parent_id");
  CREATE INDEX "facilitiesPage_campus_highlights_order_idx" ON "facilitiesPage_campus_highlights" USING btree ("_order");
  CREATE INDEX "facilitiesPage_campus_highlights_parent_id_idx" ON "facilitiesPage_campus_highlights" USING btree ("_parent_id");
  CREATE INDEX "facilitiesPage_partnerships_order_idx" ON "facilitiesPage_partnerships" USING btree ("_order");
  CREATE INDEX "facilitiesPage_partnerships_parent_id_idx" ON "facilitiesPage_partnerships" USING btree ("_parent_id");
  CREATE INDEX "facilitiesPage_source_references_order_idx" ON "facilitiesPage_source_references" USING btree ("_order");
  CREATE INDEX "facilitiesPage_source_references_parent_id_idx" ON "facilitiesPage_source_references" USING btree ("_parent_id");
  CREATE INDEX "facilitiesPage__status_idx" ON "facilitiesPage" USING btree ("_status");
  CREATE INDEX "_facilitiesPage_v_version_metrics_order_idx" ON "_facilitiesPage_v_version_metrics" USING btree ("_order");
  CREATE INDEX "_facilitiesPage_v_version_metrics_parent_id_idx" ON "_facilitiesPage_v_version_metrics" USING btree ("_parent_id");
  CREATE INDEX "_facilitiesPage_v_version_campus_highlights_facts_order_idx" ON "_facilitiesPage_v_version_campus_highlights_facts" USING btree ("_order");
  CREATE INDEX "_facilitiesPage_v_version_campus_highlights_facts_parent_id_idx" ON "_facilitiesPage_v_version_campus_highlights_facts" USING btree ("_parent_id");
  CREATE INDEX "_highlightFeatures_v_order_idx" ON "_highlightFeatures_v" USING btree ("_order");
  CREATE INDEX "_highlightFeatures_v_parent_id_idx" ON "_highlightFeatures_v" USING btree ("_parent_id");
  CREATE INDEX "_facilitiesPage_v_version_campus_highlights_order_idx" ON "_facilitiesPage_v_version_campus_highlights" USING btree ("_order");
  CREATE INDEX "_facilitiesPage_v_version_campus_highlights_parent_id_idx" ON "_facilitiesPage_v_version_campus_highlights" USING btree ("_parent_id");
  CREATE INDEX "_facilitiesPage_v_version_partnerships_order_idx" ON "_facilitiesPage_v_version_partnerships" USING btree ("_order");
  CREATE INDEX "_facilitiesPage_v_version_partnerships_parent_id_idx" ON "_facilitiesPage_v_version_partnerships" USING btree ("_parent_id");
  CREATE INDEX "_facilitiesPage_v_version_source_references_order_idx" ON "_facilitiesPage_v_version_source_references" USING btree ("_order");
  CREATE INDEX "_facilitiesPage_v_version_source_references_parent_id_idx" ON "_facilitiesPage_v_version_source_references" USING btree ("_parent_id");
  CREATE INDEX "_facilitiesPage_v_version_version__status_idx" ON "_facilitiesPage_v" USING btree ("version__status");
  CREATE INDEX "_facilitiesPage_v_created_at_idx" ON "_facilitiesPage_v" USING btree ("created_at");
  CREATE INDEX "_facilitiesPage_v_updated_at_idx" ON "_facilitiesPage_v" USING btree ("updated_at");
  CREATE INDEX "_facilitiesPage_v_latest_idx" ON "_facilitiesPage_v" USING btree ("latest");
  CREATE INDEX "placementMetrics_order_idx" ON "placementMetrics" USING btree ("_order");
  CREATE INDEX "placementMetrics_parent_id_idx" ON "placementMetrics" USING btree ("_parent_id");
  CREATE INDEX "placementRecruiters_order_idx" ON "placementRecruiters" USING btree ("_order");
  CREATE INDEX "placementRecruiters_parent_id_idx" ON "placementRecruiters" USING btree ("_parent_id");
  CREATE INDEX "placementTraining_order_idx" ON "placementTraining" USING btree ("_order");
  CREATE INDEX "placementTraining_parent_id_idx" ON "placementTraining" USING btree ("_parent_id");
  CREATE INDEX "placementPolicies_order_idx" ON "placementPolicies" USING btree ("_order");
  CREATE INDEX "placementPolicies_parent_id_idx" ON "placementPolicies" USING btree ("_parent_id");
  CREATE INDEX "placementCommittee_order_idx" ON "placementCommittee" USING btree ("_order");
  CREATE INDEX "placementCommittee_parent_id_idx" ON "placementCommittee" USING btree ("_parent_id");
  CREATE INDEX "placementCoordinators_order_idx" ON "placementCoordinators" USING btree ("_order");
  CREATE INDEX "placementCoordinators_parent_id_idx" ON "placementCoordinators" USING btree ("_parent_id");
  CREATE INDEX "festivalItems_order_idx" ON "festivalItems" USING btree ("_order");
  CREATE INDEX "festivalItems_parent_id_idx" ON "festivalItems" USING btree ("_parent_id");
  CREATE INDEX "fieldOptions_order_idx" ON "fieldOptions" USING btree ("_order");
  CREATE INDEX "fieldOptions_parent_id_idx" ON "fieldOptions" USING btree ("_parent_id");
  CREATE INDEX "eventRegFields_order_idx" ON "eventRegFields" USING btree ("_order");
  CREATE INDEX "eventRegFields_parent_id_idx" ON "eventRegFields" USING btree ("_parent_id");
  CREATE INDEX "eventFestivals_order_idx" ON "eventFestivals" USING btree ("_order");
  CREATE INDEX "eventFestivals_parent_id_idx" ON "eventFestivals" USING btree ("_parent_id");
  CREATE INDEX "societyMetrics_order_idx" ON "societyMetrics" USING btree ("_order");
  CREATE INDEX "societyMetrics_parent_id_idx" ON "societyMetrics" USING btree ("_parent_id");
  CREATE INDEX "referenceSources_order_idx" ON "referenceSources" USING btree ("_order");
  CREATE INDEX "referenceSources_parent_id_idx" ON "referenceSources" USING btree ("_parent_id");
  CREATE INDEX "referenceContent__status_idx" ON "referenceContent" USING btree ("_status");
  CREATE INDEX "_placementMetrics_v_order_idx" ON "_placementMetrics_v" USING btree ("_order");
  CREATE INDEX "_placementMetrics_v_parent_id_idx" ON "_placementMetrics_v" USING btree ("_parent_id");
  CREATE INDEX "_placementRecruiters_v_order_idx" ON "_placementRecruiters_v" USING btree ("_order");
  CREATE INDEX "_placementRecruiters_v_parent_id_idx" ON "_placementRecruiters_v" USING btree ("_parent_id");
  CREATE INDEX "_placementTraining_v_order_idx" ON "_placementTraining_v" USING btree ("_order");
  CREATE INDEX "_placementTraining_v_parent_id_idx" ON "_placementTraining_v" USING btree ("_parent_id");
  CREATE INDEX "_placementPolicies_v_order_idx" ON "_placementPolicies_v" USING btree ("_order");
  CREATE INDEX "_placementPolicies_v_parent_id_idx" ON "_placementPolicies_v" USING btree ("_parent_id");
  CREATE INDEX "_placementCommittee_v_order_idx" ON "_placementCommittee_v" USING btree ("_order");
  CREATE INDEX "_placementCommittee_v_parent_id_idx" ON "_placementCommittee_v" USING btree ("_parent_id");
  CREATE INDEX "_placementCoordinators_v_order_idx" ON "_placementCoordinators_v" USING btree ("_order");
  CREATE INDEX "_placementCoordinators_v_parent_id_idx" ON "_placementCoordinators_v" USING btree ("_parent_id");
  CREATE INDEX "_festivalItems_v_order_idx" ON "_festivalItems_v" USING btree ("_order");
  CREATE INDEX "_festivalItems_v_parent_id_idx" ON "_festivalItems_v" USING btree ("_parent_id");
  CREATE INDEX "_fieldOptions_v_order_idx" ON "_fieldOptions_v" USING btree ("_order");
  CREATE INDEX "_fieldOptions_v_parent_id_idx" ON "_fieldOptions_v" USING btree ("_parent_id");
  CREATE INDEX "_eventRegFields_v_order_idx" ON "_eventRegFields_v" USING btree ("_order");
  CREATE INDEX "_eventRegFields_v_parent_id_idx" ON "_eventRegFields_v" USING btree ("_parent_id");
  CREATE INDEX "_eventFestivals_v_order_idx" ON "_eventFestivals_v" USING btree ("_order");
  CREATE INDEX "_eventFestivals_v_parent_id_idx" ON "_eventFestivals_v" USING btree ("_parent_id");
  CREATE INDEX "_societyMetrics_v_order_idx" ON "_societyMetrics_v" USING btree ("_order");
  CREATE INDEX "_societyMetrics_v_parent_id_idx" ON "_societyMetrics_v" USING btree ("_parent_id");
  CREATE INDEX "_referenceSources_v_order_idx" ON "_referenceSources_v" USING btree ("_order");
  CREATE INDEX "_referenceSources_v_parent_id_idx" ON "_referenceSources_v" USING btree ("_parent_id");
  CREATE INDEX "_referenceContent_v_version_version__status_idx" ON "_referenceContent_v" USING btree ("version__status");
  CREATE INDEX "_referenceContent_v_created_at_idx" ON "_referenceContent_v" USING btree ("created_at");
  CREATE INDEX "_referenceContent_v_updated_at_idx" ON "_referenceContent_v" USING btree ("updated_at");
  CREATE INDEX "_referenceContent_v_latest_idx" ON "_referenceContent_v" USING btree ("latest");
  CREATE INDEX "tourMetrics_order_idx" ON "tourMetrics" USING btree ("_order");
  CREATE INDEX "tourMetrics_parent_id_idx" ON "tourMetrics" USING btree ("_parent_id");
  CREATE INDEX "tourCategories_order_idx" ON "tourCategories" USING btree ("_order");
  CREATE INDEX "tourCategories_parent_id_idx" ON "tourCategories" USING btree ("_parent_id");
  CREATE INDEX "locationHighlights_order_idx" ON "locationHighlights" USING btree ("_order");
  CREATE INDEX "locationHighlights_parent_id_idx" ON "locationHighlights" USING btree ("_parent_id");
  CREATE INDEX "tourLocations_order_idx" ON "tourLocations" USING btree ("_order");
  CREATE INDEX "tourLocations_parent_id_idx" ON "tourLocations" USING btree ("_parent_id");
  CREATE INDEX "photoCategories_order_idx" ON "photoCategories" USING btree ("_order");
  CREATE INDEX "photoCategories_parent_id_idx" ON "photoCategories" USING btree ("_parent_id");
  CREATE INDEX "tourPhotos_order_idx" ON "tourPhotos" USING btree ("_order");
  CREATE INDEX "tourPhotos_parent_id_idx" ON "tourPhotos" USING btree ("_parent_id");
  CREATE INDEX "tourSources_order_idx" ON "tourSources" USING btree ("_order");
  CREATE INDEX "tourSources_parent_id_idx" ON "tourSources" USING btree ("_parent_id");
  CREATE INDEX "virtualTourPage__status_idx" ON "virtualTourPage" USING btree ("_status");
  CREATE INDEX "_tourMetrics_v_order_idx" ON "_tourMetrics_v" USING btree ("_order");
  CREATE INDEX "_tourMetrics_v_parent_id_idx" ON "_tourMetrics_v" USING btree ("_parent_id");
  CREATE INDEX "_tourCategories_v_order_idx" ON "_tourCategories_v" USING btree ("_order");
  CREATE INDEX "_tourCategories_v_parent_id_idx" ON "_tourCategories_v" USING btree ("_parent_id");
  CREATE INDEX "_locationHighlights_v_order_idx" ON "_locationHighlights_v" USING btree ("_order");
  CREATE INDEX "_locationHighlights_v_parent_id_idx" ON "_locationHighlights_v" USING btree ("_parent_id");
  CREATE INDEX "_tourLocations_v_order_idx" ON "_tourLocations_v" USING btree ("_order");
  CREATE INDEX "_tourLocations_v_parent_id_idx" ON "_tourLocations_v" USING btree ("_parent_id");
  CREATE INDEX "_photoCategories_v_order_idx" ON "_photoCategories_v" USING btree ("_order");
  CREATE INDEX "_photoCategories_v_parent_id_idx" ON "_photoCategories_v" USING btree ("_parent_id");
  CREATE INDEX "_tourPhotos_v_order_idx" ON "_tourPhotos_v" USING btree ("_order");
  CREATE INDEX "_tourPhotos_v_parent_id_idx" ON "_tourPhotos_v" USING btree ("_parent_id");
  CREATE INDEX "_tourSources_v_order_idx" ON "_tourSources_v" USING btree ("_order");
  CREATE INDEX "_tourSources_v_parent_id_idx" ON "_tourSources_v" USING btree ("_parent_id");
  CREATE INDEX "_virtualTourPage_v_version_version__status_idx" ON "_virtualTourPage_v" USING btree ("version__status");
  CREATE INDEX "_virtualTourPage_v_created_at_idx" ON "_virtualTourPage_v" USING btree ("created_at");
  CREATE INDEX "_virtualTourPage_v_updated_at_idx" ON "_virtualTourPage_v" USING btree ("updated_at");
  CREATE INDEX "_virtualTourPage_v_latest_idx" ON "_virtualTourPage_v" USING btree ("latest");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pageRefMetrics" CASCADE;
  DROP TABLE "pageRefBullets" CASCADE;
  DROP TABLE "pageRefFaqs" CASCADE;
  DROP TABLE "_pageRefMetrics_v" CASCADE;
  DROP TABLE "_pageRefBullets_v" CASCADE;
  DROP TABLE "_pageRefFaqs_v" CASCADE;
  DROP TABLE "people_research_interests" CASCADE;
  DROP TABLE "people_courses_taught" CASCADE;
  DROP TABLE "people_profile_metrics" CASCADE;
  DROP TABLE "people_profile_links" CASCADE;
  DROP TABLE "_people_v_version_research_interests" CASCADE;
  DROP TABLE "_people_v_version_courses_taught" CASCADE;
  DROP TABLE "_people_v_version_profile_metrics" CASCADE;
  DROP TABLE "_people_v_version_profile_links" CASCADE;
  DROP TABLE "committees_metrics" CASCADE;
  DROP TABLE "committees_reference_sections" CASCADE;
  DROP TABLE "committeeFieldOptions" CASCADE;
  DROP TABLE "committeeFormFields" CASCADE;
  DROP TABLE "committeeForms" CASCADE;
  DROP TABLE "_committees_v_version_metrics" CASCADE;
  DROP TABLE "_committees_v_version_reference_sections" CASCADE;
  DROP TABLE "_committeeFieldOptions_v" CASCADE;
  DROP TABLE "_committeeFormFields_v" CASCADE;
  DROP TABLE "_committeeForms_v" CASCADE;
  DROP TABLE "societies_objectives" CASCADE;
  DROP TABLE "societies_what_we_do" CASCADE;
  DROP TABLE "societies_programme_past" CASCADE;
  DROP TABLE "societies_achievements" CASCADE;
  DROP TABLE "societies_projects" CASCADE;
  DROP TABLE "societies_resources" CASCADE;
  DROP TABLE "societies_core_team" CASCADE;
  DROP TABLE "societies_faqs" CASCADE;
  DROP TABLE "_societies_v_version_objectives" CASCADE;
  DROP TABLE "_societies_v_version_what_we_do" CASCADE;
  DROP TABLE "_societies_v_version_programme_past" CASCADE;
  DROP TABLE "_societies_v_version_achievements" CASCADE;
  DROP TABLE "_societies_v_version_projects" CASCADE;
  DROP TABLE "_societies_v_version_resources" CASCADE;
  DROP TABLE "_societies_v_version_core_team" CASCADE;
  DROP TABLE "_societies_v_version_faqs" CASCADE;
  DROP TABLE "updateSectionItems" CASCADE;
  DROP TABLE "updateSections" CASCADE;
  DROP TABLE "updateLinks" CASCADE;
  DROP TABLE "_updateSectionItems_v" CASCADE;
  DROP TABLE "_updateSections_v" CASCADE;
  DROP TABLE "_updateLinks_v" CASCADE;
  DROP TABLE "facilitiesPage_metrics" CASCADE;
  DROP TABLE "facilitiesPage_campus_highlights_facts" CASCADE;
  DROP TABLE "highlightFeatures" CASCADE;
  DROP TABLE "facilitiesPage_campus_highlights" CASCADE;
  DROP TABLE "facilitiesPage_partnerships" CASCADE;
  DROP TABLE "facilitiesPage_source_references" CASCADE;
  DROP TABLE "facilitiesPage" CASCADE;
  DROP TABLE "_facilitiesPage_v_version_metrics" CASCADE;
  DROP TABLE "_facilitiesPage_v_version_campus_highlights_facts" CASCADE;
  DROP TABLE "_highlightFeatures_v" CASCADE;
  DROP TABLE "_facilitiesPage_v_version_campus_highlights" CASCADE;
  DROP TABLE "_facilitiesPage_v_version_partnerships" CASCADE;
  DROP TABLE "_facilitiesPage_v_version_source_references" CASCADE;
  DROP TABLE "_facilitiesPage_v" CASCADE;
  DROP TABLE "placementMetrics" CASCADE;
  DROP TABLE "placementRecruiters" CASCADE;
  DROP TABLE "placementTraining" CASCADE;
  DROP TABLE "placementPolicies" CASCADE;
  DROP TABLE "placementCommittee" CASCADE;
  DROP TABLE "placementCoordinators" CASCADE;
  DROP TABLE "festivalItems" CASCADE;
  DROP TABLE "fieldOptions" CASCADE;
  DROP TABLE "eventRegFields" CASCADE;
  DROP TABLE "eventFestivals" CASCADE;
  DROP TABLE "societyMetrics" CASCADE;
  DROP TABLE "referenceSources" CASCADE;
  DROP TABLE "referenceContent" CASCADE;
  DROP TABLE "_placementMetrics_v" CASCADE;
  DROP TABLE "_placementRecruiters_v" CASCADE;
  DROP TABLE "_placementTraining_v" CASCADE;
  DROP TABLE "_placementPolicies_v" CASCADE;
  DROP TABLE "_placementCommittee_v" CASCADE;
  DROP TABLE "_placementCoordinators_v" CASCADE;
  DROP TABLE "_festivalItems_v" CASCADE;
  DROP TABLE "_fieldOptions_v" CASCADE;
  DROP TABLE "_eventRegFields_v" CASCADE;
  DROP TABLE "_eventFestivals_v" CASCADE;
  DROP TABLE "_societyMetrics_v" CASCADE;
  DROP TABLE "_referenceSources_v" CASCADE;
  DROP TABLE "_referenceContent_v" CASCADE;
  DROP TABLE "tourMetrics" CASCADE;
  DROP TABLE "tourCategories" CASCADE;
  DROP TABLE "locationHighlights" CASCADE;
  DROP TABLE "tourLocations" CASCADE;
  DROP TABLE "photoCategories" CASCADE;
  DROP TABLE "tourPhotos" CASCADE;
  DROP TABLE "tourSources" CASCADE;
  DROP TABLE "virtualTourPage" CASCADE;
  DROP TABLE "_tourMetrics_v" CASCADE;
  DROP TABLE "_tourCategories_v" CASCADE;
  DROP TABLE "_locationHighlights_v" CASCADE;
  DROP TABLE "_tourLocations_v" CASCADE;
  DROP TABLE "_photoCategories_v" CASCADE;
  DROP TABLE "_tourPhotos_v" CASCADE;
  DROP TABLE "_tourSources_v" CASCADE;
  DROP TABLE "_virtualTourPage_v" CASCADE;
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_category";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_subtitle";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_legacy_hero_image_url";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_hero_image_alt";
  ALTER TABLE "pages" DROP COLUMN "reference_presentation_source_profile";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_category";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_subtitle";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_legacy_hero_image_url";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_hero_image_alt";
  ALTER TABLE "_pages_v" DROP COLUMN "version_reference_presentation_source_profile";
  ALTER TABLE "committees" DROP COLUMN "category";
  ALTER TABLE "committees" DROP COLUMN "subtitle";
  ALTER TABLE "committees" DROP COLUMN "legacy_hero_image_url";
  ALTER TABLE "committees" DROP COLUMN "hero_image_alt";
  ALTER TABLE "committees" DROP COLUMN "reference_profile";
  ALTER TABLE "committees" DROP COLUMN "review_status";
  ALTER TABLE "_committees_v" DROP COLUMN "version_category";
  ALTER TABLE "_committees_v" DROP COLUMN "version_subtitle";
  ALTER TABLE "_committees_v" DROP COLUMN "version_legacy_hero_image_url";
  ALTER TABLE "_committees_v" DROP COLUMN "version_hero_image_alt";
  ALTER TABLE "_committees_v" DROP COLUMN "version_reference_profile";
  ALTER TABLE "_committees_v" DROP COLUMN "version_review_status";
  ALTER TABLE "societies_faculty_coordinators" DROP COLUMN "legacy_image_url";
  ALTER TABLE "societies_student_leaders" DROP COLUMN "legacy_image_url";
  ALTER TABLE "societies_legacy_images" DROP COLUMN "caption";
  ALTER TABLE "societies_legacy_images" DROP COLUMN "category";
  ALTER TABLE "societies" DROP COLUMN "tagline";
  ALTER TABLE "societies" DROP COLUMN "short_name";
  ALTER TABLE "societies" DROP COLUMN "logo_text";
  ALTER TABLE "societies" DROP COLUMN "logo_symbol";
  ALTER TABLE "societies" DROP COLUMN "department_scope";
  ALTER TABLE "societies" DROP COLUMN "location";
  ALTER TABLE "societies" DROP COLUMN "office_room";
  ALTER TABLE "societies" DROP COLUMN "detailed_about";
  ALTER TABLE "societies" DROP COLUMN "membership";
  ALTER TABLE "societies" DROP COLUMN "member_count_label";
  ALTER TABLE "societies" DROP COLUMN "mission";
  ALTER TABLE "societies" DROP COLUMN "vision";
  ALTER TABLE "societies" DROP COLUMN "programme_upcoming_title";
  ALTER TABLE "societies" DROP COLUMN "programme_upcoming_date";
  ALTER TABLE "societies" DROP COLUMN "programme_upcoming_time";
  ALTER TABLE "societies" DROP COLUMN "programme_upcoming_location";
  ALTER TABLE "societies" DROP COLUMN "programme_upcoming_description";
  ALTER TABLE "societies" DROP COLUMN "core_team_count_label";
  ALTER TABLE "societies" DROP COLUMN "recruitment_is_open";
  ALTER TABLE "societies" DROP COLUMN "recruitment_badge";
  ALTER TABLE "societies" DROP COLUMN "recruitment_title";
  ALTER TABLE "societies" DROP COLUMN "recruitment_description";
  ALTER TABLE "societies" DROP COLUMN "recruitment_url";
  ALTER TABLE "societies" DROP COLUMN "reference_profile";
  ALTER TABLE "societies" DROP COLUMN "legacy_logo_url";
  ALTER TABLE "societies" DROP COLUMN "legacy_hero_image_url";
  ALTER TABLE "_societies_v_version_faculty_coordinators" DROP COLUMN "legacy_image_url";
  ALTER TABLE "_societies_v_version_student_leaders" DROP COLUMN "legacy_image_url";
  ALTER TABLE "_societies_v_version_legacy_images" DROP COLUMN "caption";
  ALTER TABLE "_societies_v_version_legacy_images" DROP COLUMN "category";
  ALTER TABLE "_societies_v" DROP COLUMN "version_tagline";
  ALTER TABLE "_societies_v" DROP COLUMN "version_short_name";
  ALTER TABLE "_societies_v" DROP COLUMN "version_logo_text";
  ALTER TABLE "_societies_v" DROP COLUMN "version_logo_symbol";
  ALTER TABLE "_societies_v" DROP COLUMN "version_department_scope";
  ALTER TABLE "_societies_v" DROP COLUMN "version_location";
  ALTER TABLE "_societies_v" DROP COLUMN "version_office_room";
  ALTER TABLE "_societies_v" DROP COLUMN "version_detailed_about";
  ALTER TABLE "_societies_v" DROP COLUMN "version_membership";
  ALTER TABLE "_societies_v" DROP COLUMN "version_member_count_label";
  ALTER TABLE "_societies_v" DROP COLUMN "version_mission";
  ALTER TABLE "_societies_v" DROP COLUMN "version_vision";
  ALTER TABLE "_societies_v" DROP COLUMN "version_programme_upcoming_title";
  ALTER TABLE "_societies_v" DROP COLUMN "version_programme_upcoming_date";
  ALTER TABLE "_societies_v" DROP COLUMN "version_programme_upcoming_time";
  ALTER TABLE "_societies_v" DROP COLUMN "version_programme_upcoming_location";
  ALTER TABLE "_societies_v" DROP COLUMN "version_programme_upcoming_description";
  ALTER TABLE "_societies_v" DROP COLUMN "version_core_team_count_label";
  ALTER TABLE "_societies_v" DROP COLUMN "version_recruitment_is_open";
  ALTER TABLE "_societies_v" DROP COLUMN "version_recruitment_badge";
  ALTER TABLE "_societies_v" DROP COLUMN "version_recruitment_title";
  ALTER TABLE "_societies_v" DROP COLUMN "version_recruitment_description";
  ALTER TABLE "_societies_v" DROP COLUMN "version_recruitment_url";
  ALTER TABLE "_societies_v" DROP COLUMN "version_reference_profile";
  ALTER TABLE "_societies_v" DROP COLUMN "version_legacy_logo_url";
  ALTER TABLE "_societies_v" DROP COLUMN "version_legacy_hero_image_url";
  ALTER TABLE "updates_legacy_attachments" DROP COLUMN "size";
  ALTER TABLE "updates" DROP COLUMN "reference_label";
  ALTER TABLE "updates" DROP COLUMN "legacy_thumbnail_url";
  ALTER TABLE "updates" DROP COLUMN "reference_profile";
  ALTER TABLE "_updates_v_version_legacy_attachments" DROP COLUMN "size";
  ALTER TABLE "_updates_v" DROP COLUMN "version_reference_label";
  ALTER TABLE "_updates_v" DROP COLUMN "version_legacy_thumbnail_url";
  ALTER TABLE "_updates_v" DROP COLUMN "version_reference_profile";
  DROP TYPE "public"."enum_committees_review_status";
  DROP TYPE "public"."enum__committees_v_version_review_status";
  DROP TYPE "public"."enum_facilitiesPage_partnerships_status";
  DROP TYPE "public"."enum_facilitiesPage_review_status";
  DROP TYPE "public"."enum_facilitiesPage_status";
  DROP TYPE "public"."enum__facilitiesPage_v_version_partnerships_status";
  DROP TYPE "public"."enum__facilitiesPage_v_version_review_status";
  DROP TYPE "public"."enum__facilitiesPage_v_version_status";
  DROP TYPE "public"."memberGroup";
  DROP TYPE "public"."inputType";
  DROP TYPE "public"."enum_referenceContent_review_status";
  DROP TYPE "public"."enum_referenceContent_status";
  DROP TYPE "public"."enum__referenceContent_v_version_review_status";
  DROP TYPE "public"."enum__referenceContent_v_version_status";
  DROP TYPE "public"."enum_virtualTourPage_review_status";
  DROP TYPE "public"."enum_virtualTourPage_status";
  DROP TYPE "public"."enum__virtualTourPage_v_version_review_status";
  DROP TYPE "public"."enum__virtualTourPage_v_version_status";`)
}
