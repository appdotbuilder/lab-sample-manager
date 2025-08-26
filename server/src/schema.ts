import { z } from 'zod';

// Sample schemas
export const sampleSchema = z.object({
  id: z.number(),
  sample_id: z.string(), // Unique identifier for the sample
  location: z.string(), // Field location where sample was collected
  collection_date: z.coerce.date(),
  sample_type: z.enum(['soil', 'water', 'air', 'tissue', 'other']),
  description: z.string().nullable(),
  collector_name: z.string(),
  status: z.enum(['collected', 'in_testing', 'completed', 'archived']).default('collected'),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Sample = z.infer<typeof sampleSchema>;

export const createSampleInputSchema = z.object({
  sample_id: z.string().min(1),
  location: z.string().min(1),
  collection_date: z.coerce.date(),
  sample_type: z.enum(['soil', 'water', 'air', 'tissue', 'other']),
  description: z.string().nullable().optional(),
  collector_name: z.string().min(1)
});

export type CreateSampleInput = z.infer<typeof createSampleInputSchema>;

export const updateSampleInputSchema = z.object({
  id: z.number(),
  sample_id: z.string().min(1).optional(),
  location: z.string().min(1).optional(),
  collection_date: z.coerce.date().optional(),
  sample_type: z.enum(['soil', 'water', 'air', 'tissue', 'other']).optional(),
  description: z.string().nullable().optional(),
  collector_name: z.string().min(1).optional(),
  status: z.enum(['collected', 'in_testing', 'completed', 'archived']).optional()
});

export type UpdateSampleInput = z.infer<typeof updateSampleInputSchema>;

// Test Result schemas
export const testResultSchema = z.object({
  id: z.number(),
  sample_id: z.number(), // Foreign key to samples table
  test_name: z.string(),
  test_method: z.string(),
  result_value: z.number(),
  unit: z.string(),
  result_status: z.enum(['pending', 'in_progress', 'completed', 'failed']).default('pending'),
  tested_by: z.string(),
  test_date: z.coerce.date().nullable(),
  notes: z.string().nullable(),
  equipment_id: z.number().nullable(), // Foreign key to equipment table
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type TestResult = z.infer<typeof testResultSchema>;

export const createTestResultInputSchema = z.object({
  sample_id: z.number(),
  test_name: z.string().min(1),
  test_method: z.string().min(1),
  result_value: z.number(),
  unit: z.string().min(1),
  tested_by: z.string().min(1),
  test_date: z.coerce.date().nullable().optional(),
  notes: z.string().nullable().optional(),
  equipment_id: z.number().nullable().optional()
});

export type CreateTestResultInput = z.infer<typeof createTestResultInputSchema>;

export const updateTestResultInputSchema = z.object({
  id: z.number(),
  test_name: z.string().min(1).optional(),
  test_method: z.string().min(1).optional(),
  result_value: z.number().optional(),
  unit: z.string().min(1).optional(),
  result_status: z.enum(['pending', 'in_progress', 'completed', 'failed']).optional(),
  tested_by: z.string().min(1).optional(),
  test_date: z.coerce.date().nullable().optional(),
  notes: z.string().nullable().optional(),
  equipment_id: z.number().nullable().optional()
});

export type UpdateTestResultInput = z.infer<typeof updateTestResultInputSchema>;

// Equipment schemas
export const equipmentSchema = z.object({
  id: z.number(),
  name: z.string(),
  model: z.string(),
  serial_number: z.string(),
  manufacturer: z.string(),
  category: z.enum(['analyzer', 'microscope', 'balance', 'centrifuge', 'incubator', 'other']),
  status: z.enum(['available', 'in_use', 'maintenance', 'out_of_order']).default('available'),
  location: z.string(),
  purchase_date: z.coerce.date().nullable(),
  last_maintenance: z.coerce.date().nullable(),
  next_maintenance: z.coerce.date().nullable(),
  notes: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Equipment = z.infer<typeof equipmentSchema>;

export const createEquipmentInputSchema = z.object({
  name: z.string().min(1),
  model: z.string().min(1),
  serial_number: z.string().min(1),
  manufacturer: z.string().min(1),
  category: z.enum(['analyzer', 'microscope', 'balance', 'centrifuge', 'incubator', 'other']),
  location: z.string().min(1),
  purchase_date: z.coerce.date().nullable().optional(),
  last_maintenance: z.coerce.date().nullable().optional(),
  next_maintenance: z.coerce.date().nullable().optional(),
  notes: z.string().nullable().optional()
});

export type CreateEquipmentInput = z.infer<typeof createEquipmentInputSchema>;

export const updateEquipmentInputSchema = z.object({
  id: z.number(),
  name: z.string().min(1).optional(),
  model: z.string().min(1).optional(),
  serial_number: z.string().min(1).optional(),
  manufacturer: z.string().min(1).optional(),
  category: z.enum(['analyzer', 'microscope', 'balance', 'centrifuge', 'incubator', 'other']).optional(),
  status: z.enum(['available', 'in_use', 'maintenance', 'out_of_order']).optional(),
  location: z.string().min(1).optional(),
  purchase_date: z.coerce.date().nullable().optional(),
  last_maintenance: z.coerce.date().nullable().optional(),
  next_maintenance: z.coerce.date().nullable().optional(),
  notes: z.string().nullable().optional()
});

export type UpdateEquipmentInput = z.infer<typeof updateEquipmentInputSchema>;