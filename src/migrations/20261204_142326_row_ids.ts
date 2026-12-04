import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'
import { migrateSQLRowIDs } from '@payloadcms/db-sqlite/migration-utils'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await migrateSQLRowIDs({ db, plan: {
    "createStatements": [
      "CREATE TABLE `__payload_rows_1` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`created_at` text,\n\t`expires_at` text NOT NULL,\n\t`refresh_count` numeric,\n\t`refreshed_at` text,\n\t`label` text,\n\t`type` text,\n\t`metadata` text,\n\t`_uuid` text NOT NULL,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_3` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`executed_at` text NOT NULL,\n\t`completed_at` text NOT NULL,\n\t`task_slug` text NOT NULL,\n\t`task_i_d` text NOT NULL,\n\t`input` text NOT NULL,\n\t`output` text,\n\t`state` text NOT NULL,\n\t`error` text,\n\t`parent_task_slug` text,\n\t`parent_task_i_d` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `payload_jobs`(`id`) ON UPDATE no action ON DELETE cascade\n);\n",
      "CREATE TABLE `__payload_rows_5` (\n\t`_order` integer NOT NULL,\n\t`_parent_id` integer NOT NULL,\n\t`id` integer PRIMARY KEY NOT NULL,\n\t`change_i_d` text,\n\t`collection_slug` text,\n\t`doc_i_d` text,\n\t`doc_title` text,\n\t`global_slug` text,\n\t`operation` text,\n\t`application_outcome` text,\n\t`recovery_outcome` text,\n\t`cleanup_outcome` text,\n\t`target_i_d` text,\n\t`source_i_d` text,\n\t`source_revision` text,\n\t`source_updated_at` text,\n\t`source_version_i_ds` text,\n\t`before_version_i_d` text,\n\t`after_version_i_d` text,\n\t`error` text,\n\t`recovery_error` text,\n\t`cleanup_error` text,\n\t`before` text,\n\t`after` text,\n\t`_uuid` text,\n\tFOREIGN KEY (`_parent_id`) REFERENCES `payload_branch_merges`(`id`) ON UPDATE no action ON DELETE cascade\n);\n"
    ],
    "dialect": "sqlite",
    "idType": "number",
    "indexStatements": [
      "CREATE INDEX `users_sessions_order_idx` ON `users_sessions` (`_order`);",
      "CREATE INDEX `users_sessions_parent_id_idx` ON `users_sessions` (`_parent_id`);",
      "CREATE INDEX `payload_jobs_log_order_idx` ON `payload_jobs_log` (`_order`);",
      "CREATE INDEX `payload_jobs_log_parent_id_idx` ON `payload_jobs_log` (`_parent_id`);",
      "CREATE INDEX `payload_branch_merges_changes_order_idx` ON `payload_branch_merges_changes` (`_order`);",
      "CREATE INDEX `payload_branch_merges_changes_parent_id_idx` ON `payload_branch_merges_changes` (`_parent_id`);"
    ],
    "tables": [
      {
        "name": "users_sessions",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "created_at",
          "expires_at",
          "refresh_count",
          "refreshed_at",
          "label",
          "type",
          "metadata",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "users_sessions",
        "knownIndexes": [
          "users_sessions_order_idx",
          "users_sessions_parent_id_idx"
        ],
        "mapping": "__payload_row_map_0",
        "serialColumns": [],
        "temporary": "__payload_rows_1"
      },
      {
        "name": "payload_jobs_log",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "executed_at",
          "completed_at",
          "task_slug",
          "task_i_d",
          "input",
          "output",
          "state",
          "error",
          "parent_task_slug",
          "parent_task_i_d",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "payload_jobs_log",
        "knownIndexes": [
          "payload_jobs_log_order_idx",
          "payload_jobs_log_parent_id_idx"
        ],
        "mapping": "__payload_row_map_2",
        "serialColumns": [],
        "temporary": "__payload_rows_3"
      },
      {
        "name": "payload_branch_merges_changes",
        "columns": [
          "_order",
          "_parent_id",
          "id",
          "change_i_d",
          "collection_slug",
          "doc_i_d",
          "doc_title",
          "global_slug",
          "operation",
          "application_outcome",
          "recovery_outcome",
          "cleanup_outcome",
          "target_i_d",
          "source_i_d",
          "source_revision",
          "source_updated_at",
          "source_version_i_ds",
          "before_version_i_d",
          "after_version_i_d",
          "error",
          "recovery_error",
          "cleanup_error",
          "before",
          "after",
          "_uuid"
        ],
        "conversion": {
          "newType": "integer",
          "oldType": "text"
        },
        "foreignKeys": [],
        "key": "payload_branch_merges_changes",
        "knownIndexes": [
          "payload_branch_merges_changes_order_idx",
          "payload_branch_merges_changes_parent_id_idx"
        ],
        "mapping": "__payload_row_map_4",
        "serialColumns": [],
        "temporary": "__payload_rows_5"
      }
    ]
  } })
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
    // Migration code
}
