
import { z } from 'zod';

/**
 * @fileoverview Defines the Zod schema for the single 'farmAggregates' document in Firestore.
 * This schema serves as a materialized view, providing top-level, aggregated KPIs and
 * overall counts for the entire farm, optimized for fast dashboard reads.
 */

export const FarmAggregatesSchema = z.object({
  /**
   * The fixed ID for this single document, typically 'farmOverallStats'.
   */
  id: z.string().default('farmOverallStats'),

  /**
   * Count of assets where isActive is true.
   */
  totalActiveAssets: z.number().default(0),

  /**
   * Count of personnel with employmentStatus: "Active".
   */
  activePersonnelCount: z.number().default(0),

  /**
   * Count of active customers.
   */
  totalCustomersCount: z.number().default(0),

  /**
   * Count of active suppliers.
   */
  totalSuppliersCount: z.number().default(0),

  /**
   * Sum of currentQuantity across all fuelItems.
   */
  currentTotalFuelLitres: z.number().default(0),

  /**
   * Sum of currentQuantity across all general inventory items.
   */
  totalInventoryItemsCount: z.number().default(0),

  /**
   * Sum of (currentQuantity * lastPurchasePrice) for all inventory.
   */
  estimatedTotalInventoryValue: z.number().default(0),

  /**
   * Timestamp of the latest harvestRecords entry across all ventures. Null if no records.
   */
  lastHarvestTimestamp: z.date().nullable().default(null),

  /**
   * Timestamp of the latest outboundShipments entry across all ventures. Null if no records.
   */
  lastShipmentTimestamp: z.date().nullable().default(null),

  /**
   * Count of active categories where categoryType: "VentureModule".
   */
  totalVenturesActive: z.number().default(0),

  /**
   * Count of assets/logs needing maintenance.
   */
  totalPendingMaintenance: z.number().default(0),

  /**
   * Flexible field for additional, unstructured data.
   */
  metadata: z.record(z.any()).default({}),

  // --- Audit Fields ---

  /**
   * Timestamp of when the document was initially created.
   */
  createdAt: z.date().default(() => new Date()),

  /**
   * Identifier for the creator, typically an automated process.
   */
  createdBy: z.string().nullable().default('System'),

  /**
   * Timestamp when this summary was last computed.
   */
  updatedAt: z.date().default(() => new Date()),

  /**
   * Identifier for the updater, typically an automated process.
   */
  updatedBy: z.string().nullable().default('System'),

  // --- Soft-delete Fields (for consistency, though unlikely to be used) ---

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
export type FarmAggregates = z.infer<typeof FarmAggregatesSchema>;
