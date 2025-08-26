import { serial, text, pgTable, timestamp, real, integer, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Enums
export const sampleTypeEnum = pgEnum('sample_type', ['soil', 'water', 'air', 'tissue', 'other']);
export const sampleStatusEnum = pgEnum('sample_status', ['collected', 'in_testing', 'completed', 'archived']);
export const testResultStatusEnum = pgEnum('test_result_status', ['pending', 'in_progress', 'completed', 'failed']);
export const equipmentCategoryEnum = pgEnum('equipment_category', ['analyzer', 'microscope', 'balance', 'centrifuge', 'incubator', 'other']);
export const equipmentStatusEnum = pgEnum('equipment_status', ['available', 'in_use', 'maintenance', 'out_of_order']);

// Samples table
export const samplesTable = pgTable('samples', {
  id: serial('id').primaryKey(),
  sample_id: text('sample_id').notNull().unique(), // Unique identifier for the sample
  location: text('location').notNull(), // Field location where sample was collected
  collection_date: timestamp('collection_date').notNull(),
  sample_type: sampleTypeEnum('sample_type').notNull(),
  description: text('description'), // Nullable by default
  collector_name: text('collector_name').notNull(),
  status: sampleStatusEnum('status').notNull().default('collected'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Equipment table
export const equipmentTable = pgTable('equipment', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  model: text('model').notNull(),
  serial_number: text('serial_number').notNull().unique(),
  manufacturer: text('manufacturer').notNull(),
  category: equipmentCategoryEnum('category').notNull(),
  status: equipmentStatusEnum('status').notNull().default('available'),
  location: text('location').notNull(),
  purchase_date: timestamp('purchase_date'), // Nullable
  last_maintenance: timestamp('last_maintenance'), // Nullable
  next_maintenance: timestamp('next_maintenance'), // Nullable
  notes: text('notes'), // Nullable
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Test Results table
export const testResultsTable = pgTable('test_results', {
  id: serial('id').primaryKey(),
  sample_id: integer('sample_id').notNull().references(() => samplesTable.id),
  test_name: text('test_name').notNull(),
  test_method: text('test_method').notNull(),
  result_value: real('result_value').notNull(), // Using real for numeric results
  unit: text('unit').notNull(),
  result_status: testResultStatusEnum('result_status').notNull().default('pending'),
  tested_by: text('tested_by').notNull(),
  test_date: timestamp('test_date'), // Nullable - may not be tested yet
  notes: text('notes'), // Nullable
  equipment_id: integer('equipment_id').references(() => equipmentTable.id), // Nullable - test might not use equipment
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull()
});

// Relations
export const samplesRelations = relations(samplesTable, ({ many }) => ({
  testResults: many(testResultsTable),
}));

export const equipmentRelations = relations(equipmentTable, ({ many }) => ({
  testResults: many(testResultsTable),
}));

export const testResultsRelations = relations(testResultsTable, ({ one }) => ({
  sample: one(samplesTable, {
    fields: [testResultsTable.sample_id],
    references: [samplesTable.id],
  }),
  equipment: one(equipmentTable, {
    fields: [testResultsTable.equipment_id],
    references: [equipmentTable.id],
  }),
}));

// TypeScript types for the table schemas
export type Sample = typeof samplesTable.$inferSelect;
export type NewSample = typeof samplesTable.$inferInsert;

export type Equipment = typeof equipmentTable.$inferSelect;
export type NewEquipment = typeof equipmentTable.$inferInsert;

export type TestResult = typeof testResultsTable.$inferSelect;
export type NewTestResult = typeof testResultsTable.$inferInsert;

// Export all tables and relations for proper query building
export const tables = {
  samples: samplesTable,
  equipment: equipmentTable,
  testResults: testResultsTable
};