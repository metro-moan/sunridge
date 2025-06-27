
import { z } from 'zod';

/**
 * @fileoverview Defines the Zod schema for an Operational Period document in Firestore.
 * This schema explicitly defines and stores the start and end dates for each
 * custom monthly operational period.
 */

export const OperationalPeriodSchema = z.object({
  /**
   * Unique ID for the operational period (e.g., 'OP_2025_01').
   */
  id: z.string(),

  /**
   * Name of the period (e.g., "January 2025 Operational Period").
   */
  periodName: z.string(),

  /**
   * The start date of the period (e.g., 26th of the preceding month).
   */
  startDate: z.date().nullable(),

  /**
   * The end date of the period (e.g., 25th of the current month).
   */
  endDate: z.date().nullable(),

  /**
   * Flag indicating if this is the currently active operational period.
   */
  isCurrent: z.boolean().default(false),

  /**
   * Flag to mark the period as finalized for reporting purposes.
   */
  isClosed: z.boolean().default(false),

  /**
   * Flexible field for additional, unstructured data.
   */
  metadata: z.record(z.any()).default({}),

  // --- Audit Fields ---

  /**
   * Timestamp of when the document was created.
   */
  createdAt: z.date().default(() => new Date()),

  /**
   * Identifier for the entity that generated the period, typically 'System'.
   */
  createdBy: z.string().default('System'),


  // --- Soft-delete Fields ---

  /**
   * Flag to indicate if the document is soft-deleted. Defaults to false.
   */
  isDeleted: z.boolean().default(false),

  /**
   * Timestamp of when the document was soft-deleted. Null if not deleted.
   */
  deletedAt: z.date().nullable().default(null),

  /**
   * Reference to users.id of the user who performed the soft-delete. Null if not deleted.
   */
  deletedBy: z.string().nullable().default(null),
});

// Infer the TypeScript type from the Zod schema.
export type OperationalPeriod = z.infer<typeof OperationalPeriodSchema>;
