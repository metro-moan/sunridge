
import { z } from 'zod';

/**
 * @fileoverview Defines the Zod schema for a Personnel document in Firestore.
 * This schema stores comprehensive information for every individual working on the farm.
 */

export const PersonnelSchema = z.object({
  /**
   * Personnel ID, which should match the document ID.
   */
  id: z.string(),

  /**
   * Unique identifier for personnel within the farm system.
   */
  personnelNumber: z.string(),

  /**
   * Full name of the personnel.
   */
  fullName: z.string(),

  /**
   * Primary contact phone number.
   */
  contactNumber: z.string().optional(),

  /**
   * Optional email address, must be a valid format.
   */
  email: z.string().email().optional(),

  /**
   * Optional physical address.
   */
  address: z.string().optional(),

  /**
   * Optional date of birth. Null if not recorded.
   */
  dateOfBirth: z.date().nullable(),

  /**
   * Optional gender of the personnel.
   */
  gender: z.string().optional(),

  /**
   * Optional ID number (e.g., national ID, passport).
   */
  idNumber: z.string().optional(),

  /**
   * Personnel's official position in the company.
   */
  companyPosition: z.string(),

  /**
   * Reference to departments.id, linking to the personnel's department.
   */
  departmentId: z.string(),

  /**
   * Current employment status. Defaults to 'Active'.
   */
  employmentStatus: z.enum(['Active', 'Inactive', 'Leave', 'Terminated']).default('Active'),

  /**
   * Date when employment started. Null if not recorded.
   */
  employmentStartDate: z.date().nullable(),

  /**
   * Optional date when employment ended. Null if not applicable.
   */
  employmentEndDate: z.date().nullable(),

  /**
   * Optional salary rate. Null if not set.
   */
  salaryRate: z.number().nullable(),

  /**
   * Optional ID for a physical key tag or access card.
   */
  assignedKeyTagId: z.string().optional(),

  /**
   * Optional biometric identifier.
   */
  biometricID: z.string().optional(),

  /**
   * Optional reference to locations.id for the primary work location.
   */
  primaryWorkLocationId: z.string().optional(),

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
export type Personnel = z.infer<typeof PersonnelSchema>;
