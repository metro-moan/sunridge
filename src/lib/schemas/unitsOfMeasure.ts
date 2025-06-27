import { z } from 'zod';

/**
 * @fileoverview Defines the Zod schema for a Unit of Measure document in Firestore.
 * This schema provides a centralized, standardized list of all units of measure.
 */

export const UnitOfMeasureSchema = z.object({
  /**
   * Unique ID for the unit of measure (e.g., 'UOM_KG').
   */
  id: z.string(),

  /**
   * Full name of the unit (e.g., "Kilogram", "Liter").
   */
  unitName: z.string(),

  /**
   * Common symbol for the unit (e.g., "kg", "L").
   */
  symbol: z.string(),

  /**
   * True if the unit represents a countable item.
   */
  isCountBased: z.boolean().default(false),

  /**
   * Optional description of the unit.
   */
  description: z.string().optional(),

  /**
   * Factor to convert this unit's quantity to its standard unit.
   * Defaults to 1.
   */
  conversionFactorToStandard: z.number().default(1),

  /**
   * Optional reference to unitsOfMeasure.id for the standard unit.
   * (e.g., "UOM_KG" for a "50kg Bag" unit).
   */
  standardUnitId: z.string().optional(),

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
   * Reference to personnel.id of the user who created this record. Null if system-generated.
   */
  createdBy: z.string().nullable().default(null),

  // --- Soft-delete Fields ---

  /**
   * Flag to indicate if the document is soft-deleted.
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
export type UnitOfMeasure = z.infer<typeof UnitOfMeasureSchema>;
