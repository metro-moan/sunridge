
import { z } from 'zod';

/**
 * @fileoverview Defines the Zod schema for a Unit of Measure document in Firestore.
 * This schema creates a standardized list for all measurement units used across the application.
 */

export const UnitOfMeasureSchema = z.object({
  /**
   * Unique ID for the unit of measure.
   * Often explicitly set (e.g., 'kg', 'litre').
   */
  id: z.string(),

  /**
   * The full name of the unit (e.g., "Kilogram", "Liter").
   */
  unitName: z.string(),

  /**
   * The common abbreviation for the unit (e.g., "kg", "L").
   */
  abbreviation: z.string(),

  /**
   * The type of measurement (e.g., "Weight", "Volume", "Length", "Each").
   */
  unitType: z.string(),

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
export type UnitOfMeasure = z.infer<typeof UnitOfMeasureSchema>;
