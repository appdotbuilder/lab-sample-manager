import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';
import { z } from 'zod';

// Import schemas
import {
  createSampleInputSchema,
  updateSampleInputSchema,
  createTestResultInputSchema,
  updateTestResultInputSchema,
  createEquipmentInputSchema,
  updateEquipmentInputSchema
} from './schema';

// Import handlers
import { createSample } from './handlers/create_sample';
import { getSamples, getSampleById } from './handlers/get_samples';
import { updateSample } from './handlers/update_sample';

import { createTestResult } from './handlers/create_test_result';
import { getTestResults, getTestResultsBySample, getTestResultById } from './handlers/get_test_results';
import { updateTestResult } from './handlers/update_test_result';

import { createEquipment } from './handlers/create_equipment';
import { getEquipment, getEquipmentById, getAvailableEquipment } from './handlers/get_equipment';
import { updateEquipment } from './handlers/update_equipment';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // Sample management routes
  createSample: publicProcedure
    .input(createSampleInputSchema)
    .mutation(({ input }) => createSample(input)),

  getSamples: publicProcedure
    .query(() => getSamples()),

  getSampleById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getSampleById(input.id)),

  updateSample: publicProcedure
    .input(updateSampleInputSchema)
    .mutation(({ input }) => updateSample(input)),

  // Test result management routes
  createTestResult: publicProcedure
    .input(createTestResultInputSchema)
    .mutation(({ input }) => createTestResult(input)),

  getTestResults: publicProcedure
    .query(() => getTestResults()),

  getTestResultsBySample: publicProcedure
    .input(z.object({ sampleId: z.number() }))
    .query(({ input }) => getTestResultsBySample(input.sampleId)),

  getTestResultById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getTestResultById(input.id)),

  updateTestResult: publicProcedure
    .input(updateTestResultInputSchema)
    .mutation(({ input }) => updateTestResult(input)),

  // Equipment management routes
  createEquipment: publicProcedure
    .input(createEquipmentInputSchema)
    .mutation(({ input }) => createEquipment(input)),

  getEquipment: publicProcedure
    .query(() => getEquipment()),

  getEquipmentById: publicProcedure
    .input(z.object({ id: z.number() }))
    .query(({ input }) => getEquipmentById(input.id)),

  getAvailableEquipment: publicProcedure
    .query(() => getAvailableEquipment()),

  updateEquipment: publicProcedure
    .input(updateEquipmentInputSchema)
    .mutation(({ input }) => updateEquipment(input)),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`Laboratory Management TRPC server listening at port: ${port}`);
}

start();