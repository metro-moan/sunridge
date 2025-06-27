import { z } from 'zod';

/**
 * @fileoverview Defines the Zod schema for a Venture Summary document in Firestore.
 * This schema serves as a materialized view, providing real-time, pre-calculated KPIs
 * and summary information for each individual agricultural venture, optimized for
 * fast dashboard and list reads.
 */

export const VentureSummarySchema = z.object({
  /**
   * Unique ID for the venture summary, matching the venture's categories.id.
   */
  id: z.string(),

  /**
   * Name of the venture, copied from categories for display.
   */
  ventureName: z.string(),

  /**
   * Type of venture (e.g., "Dairy", "Crop Production", "Agro-Tourism").
   */
  ventureType: z.string(),

  /**
   * Sum of yieldQuantity from harvestRecords for this venture.
   */
  totalHarvestQuantity: z.number().default(0),

  /**
   * Timestamp of the most recent harvestRecords entry for this venture.
   */
  lastHarvestTimestamp: z.date().nullable().default(null),

  /**
   * Sum of quantity from outboundShipments for this venture.
   */
  totalProductsShipped: z.number().default(0),

  /**
   * Timestamp of the most recent outboundShipments entry for this venture.
   */
  lastShipmentTimestamp: z.date().nullable().default(null),

  /**
   * Count of active assets linked to this venture.
   */
  activeAssetsCount: z.number().default(0),

  /**
   * Count of processingRecords with "In Progress" status for this venture.
   */
  processingInProgressCount: z.number().default(0),

  /**
   * Count of notes in the notes subcollection under this venture's category document.
   */
  totalNotesCount: z.number().default(0),

  /**
   * Standard field for additional, unstructured data.
   */
  metadata: z.record(z.any()).default({}),

  // --- Audit Fields (handled by Cloud Function for this materialized view) ---

  /**
   * Timestamp of when the document was initially created.
   */
  createdAt: z.date().default(() => new Date()),

  /**
   * Identifier for the creator, typically 'System'.
   */
  createdBy: z.string().nullable().default('System'),

  /**
   * Timestamp when this summary was last computed.
   */
  updatedAt: z.date().default(() => new Date()),

  /**
   * Identifier for the updater, typically 'System'.
   */
  updatedBy: z.string().nullable().default('System'),

  // --- Soft-delete Fields (for consistency, though their existence depends on the parent venture's active status) ---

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
export type VentureSummary = z.infer<typeof VentureSummarySchema>;
