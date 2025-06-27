
import { z } from 'zod';

/**
 * @fileoverview Defines the Zod schema for a Fuel Item document in Firestore.
 * This schema manages a comprehensive catalog of all distinct types of fuel.
 */

export const FuelItemSchema = z.object({
  /**
   * Unique ID for the fuel type (e.g., 'fuel_diesel').
   */
  id: z.string(),

  /**
   * Name of the fuel type (e.g., "Diesel", "Petrol (Unleaded)").
   */
  itemName: z.string(),

  /**
   * Optional description of the fuel type.
   */
  description: z.string().optional(),

  /**
   * Reference to unitsOfMeasure.id for this fuel.
   */
  unitOfMeasureId: z.string(),

  /**
   * Last known purchase price per unit. Null if not recorded.
   */
  lastPurchasePrice: z.number().nullable(),

  /**
   * The quantity at which a reorder should be triggered. Null if not set.
   */
  reorderLevel: z.number().nullable(),

  /**
   * The standard quantity to order when the reorder level is reached. Null if not set.
   */
  reorderQuantity: z.number().nullable(),

  /**
   * Reference to suppliers.id for the primary supplier of this fuel type.
   */
  supplierId: z.string(),

  /**
   * The real-time quantity of this fuel type currently in stock. Null if not tracked.
   */
  currentQuantity: z.number().nullable(),

  /**
   * Reference to locations.id for the primary storage location.
   */
  storageLocationId: z.string(),

  /**
   * Flexible field for additional, unstructured data.
   */
  metadata: z.record(z.any()).default({}),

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
export type FuelItem = z.infer<typeof FuelItemSchema>;
