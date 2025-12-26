import { z } from 'zod';
import { insertFranchiseSchema, franchises } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  franchises: {
    list: {
      method: 'GET' as const,
      path: '/api/franchises',
      responses: {
        200: z.array(z.custom<typeof franchises.$inferSelect>()),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/franchises',
      input: insertFranchiseSchema,
      responses: {
        201: z.custom<typeof franchises.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    view: {
      method: 'GET' as const,
      path: '/api/franchises/:id/view',
      responses: {
        200: z.object({ viewCount: z.number() }),
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

export type InsertFranchise = z.infer<typeof api.franchises.create.input>;
export type FranchiseResponse = z.infer<typeof api.franchises.create.responses[201]>;
