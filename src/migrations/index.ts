import * as migration_20261026_151210_auth_foundation from './20261026_151210_auth_foundation';
import * as migration_20261026_155135_departments from './20261026_155135_departments';
import * as migration_20261026_181357_faculty from './20261026_181357_faculty';
import * as migration_20261026_183724_committees from './20261026_183724_committees';
import * as migration_20261026_191949_facilities from './20261026_191949_facilities';
import * as migration_20261027_180742_updates_documents from './20261027_180742_updates_documents';
import * as migration_20261027_195931_homepage_site_settings from './20261027_195931_homepage_site_settings';
import * as migration_20261027_201021_societies from './20261027_201021_societies';
import * as migration_20261028_175728_pages from './20261028_175728_pages';
import * as migration_20261029_095355_events from './20261029_095355_events';
import * as migration_20261029_102203_programmes from './20261029_102203_programmes';
import * as migration_20261029_103230_placement_years from './20261029_103230_placement_years';
import * as migration_20261029_183946_add_people_core from './20261029_183946_add_people_core';
import * as migration_20261029_184008_attach_people from './20261029_184008_attach_people';
import * as migration_20261029_184026_detach_faculty from './20261029_184026_detach_faculty';
import * as migration_20261029_184043_detach_faculty_lock from './20261029_184043_detach_faculty_lock';
import * as migration_20261029_184100_remove_faculty from './20261029_184100_remove_faculty';
import * as migration_20261030_061602_redirects from './20261030_061602_redirects';
import * as migration_20261108_041817_add_user_email_verification from './20261108_041817_add_user_email_verification';
import * as migration_20261124_142225_storage_prefix_fields from './20261124_142225_storage_prefix_fields';
import * as migration_20261124_142337_homepage_design_phase1 from './20261124_142337_homepage_design_phase1';
import * as migration_20261124_151555_homepage_programmes_phase2 from './20261124_151555_homepage_programmes_phase2';
import * as migration_20261125_094828_homepage_placements_phase3 from './20261125_094828_homepage_placements_phase3';
import * as migration_20261125_101714_homepage_campus_storytelling from './20261125_101714_homepage_campus_storytelling';
import * as migration_20261125_171351 from './20261125_171351';
import * as migration_20261201_144221_frontend_reference_reconciliation from './20261201_144221_frontend_reference_reconciliation';
import * as migration_20261204_124552_homepage_alumni_port from './20261204_124552_homepage_alumni_port';
import * as migration_20261209_082935_society_directory_presentation from './20261209_082935_society_directory_presentation';
import * as migration_20261212_052346_editorial_page_presentation from './20261212_052346_editorial_page_presentation';

export const migrations = [
  {
    up: migration_20261026_151210_auth_foundation.up,
    down: migration_20261026_151210_auth_foundation.down,
    name: '20261026_151210_auth_foundation',
  },
  {
    up: migration_20261026_155135_departments.up,
    down: migration_20261026_155135_departments.down,
    name: '20261026_155135_departments',
  },
  {
    up: migration_20261026_181357_faculty.up,
    down: migration_20261026_181357_faculty.down,
    name: '20261026_181357_faculty',
  },
  {
    up: migration_20261026_183724_committees.up,
    down: migration_20261026_183724_committees.down,
    name: '20261026_183724_committees',
  },
  {
    up: migration_20261026_191949_facilities.up,
    down: migration_20261026_191949_facilities.down,
    name: '20261026_191949_facilities',
  },
  {
    up: migration_20261027_180742_updates_documents.up,
    down: migration_20261027_180742_updates_documents.down,
    name: '20261027_180742_updates_documents',
  },
  {
    up: migration_20261027_195931_homepage_site_settings.up,
    down: migration_20261027_195931_homepage_site_settings.down,
    name: '20261027_195931_homepage_site_settings',
  },
  {
    up: migration_20261027_201021_societies.up,
    down: migration_20261027_201021_societies.down,
    name: '20261027_201021_societies',
  },
  {
    up: migration_20261028_175728_pages.up,
    down: migration_20261028_175728_pages.down,
    name: '20261028_175728_pages',
  },
  {
    up: migration_20261029_095355_events.up,
    down: migration_20261029_095355_events.down,
    name: '20261029_095355_events',
  },
  {
    up: migration_20261029_102203_programmes.up,
    down: migration_20261029_102203_programmes.down,
    name: '20261029_102203_programmes',
  },
  {
    up: migration_20261029_103230_placement_years.up,
    down: migration_20261029_103230_placement_years.down,
    name: '20261029_103230_placement_years',
  },
  {
    up: migration_20261029_183946_add_people_core.up,
    down: migration_20261029_183946_add_people_core.down,
    name: '20261029_183946_add_people_core',
  },
  {
    up: migration_20261029_184008_attach_people.up,
    down: migration_20261029_184008_attach_people.down,
    name: '20261029_184008_attach_people',
  },
  {
    up: migration_20261029_184026_detach_faculty.up,
    down: migration_20261029_184026_detach_faculty.down,
    name: '20261029_184026_detach_faculty',
  },
  {
    up: migration_20261029_184043_detach_faculty_lock.up,
    down: migration_20261029_184043_detach_faculty_lock.down,
    name: '20261029_184043_detach_faculty_lock',
  },
  {
    up: migration_20261029_184100_remove_faculty.up,
    down: migration_20261029_184100_remove_faculty.down,
    name: '20261029_184100_remove_faculty',
  },
  {
    up: migration_20261030_061602_redirects.up,
    down: migration_20261030_061602_redirects.down,
    name: '20261030_061602_redirects',
  },
  {
    up: migration_20261108_041817_add_user_email_verification.up,
    down: migration_20261108_041817_add_user_email_verification.down,
    name: '20261108_041817_add_user_email_verification',
  },
  {
    up: migration_20261124_142225_storage_prefix_fields.up,
    down: migration_20261124_142225_storage_prefix_fields.down,
    name: '20261124_142225_storage_prefix_fields',
  },
  {
    up: migration_20261124_142337_homepage_design_phase1.up,
    down: migration_20261124_142337_homepage_design_phase1.down,
    name: '20261124_142337_homepage_design_phase1',
  },
  {
    up: migration_20261124_151555_homepage_programmes_phase2.up,
    down: migration_20261124_151555_homepage_programmes_phase2.down,
    name: '20261124_151555_homepage_programmes_phase2',
  },
  {
    up: migration_20261125_094828_homepage_placements_phase3.up,
    down: migration_20261125_094828_homepage_placements_phase3.down,
    name: '20261125_094828_homepage_placements_phase3',
  },
  {
    up: migration_20261125_101714_homepage_campus_storytelling.up,
    down: migration_20261125_101714_homepage_campus_storytelling.down,
    name: '20261125_101714_homepage_campus_storytelling',
  },
  {
    up: migration_20261125_171351.up,
    down: migration_20261125_171351.down,
    name: '20261125_171351',
  },
  {
    up: migration_20261201_144221_frontend_reference_reconciliation.up,
    down: migration_20261201_144221_frontend_reference_reconciliation.down,
    name: '20261201_144221_frontend_reference_reconciliation',
  },
  {
    up: migration_20261204_124552_homepage_alumni_port.up,
    down: migration_20261204_124552_homepage_alumni_port.down,
    name: '20261204_124552_homepage_alumni_port',
  },
  {
    up: migration_20261209_082935_society_directory_presentation.up,
    down: migration_20261209_082935_society_directory_presentation.down,
    name: '20261209_082935_society_directory_presentation',
  },
  {
    up: migration_20261212_052346_editorial_page_presentation.up,
    down: migration_20261212_052346_editorial_page_presentation.down,
    name: '20261212_052346_editorial_page_presentation'
  },
];
