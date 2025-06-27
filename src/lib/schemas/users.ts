
import { z } from 'zod';

/**
 * @fileoverview Defines the Zod schema for a User document in Firestore.
 * This schema stores system-level user account details and roles, distinct from the personnel record.
 */

export const UserSchema = z.object({
  /**
   * The Firestore Auth UID, which must match the document ID.
   */
  id: z.string(),

  /**
   * Reference to personnel.id, linking this system user to their personnel record.
   */
  personnelId: z.string(),

  /**
   * The user's email address, used for login.
   */
  email: z.string().email(),

  /**
   * Optional username for display purposes.
   */
  username: z.string().optional(),

  /**
   * An array of role IDs assigned to this user.
   */
  roleIds: z.array(z.string()).default([]),

  /**
   * Whether the user account is currently active and can log in.
   */
  isActive: z.boolean().default(true),

  /**
   * Timestamp of the last successful login. Null if never logged in.
   */
  lastLogin: z.date().nullable().default(null),

  /**
   * Flexible field for additional, unstructured data.
   */
  metadata: z.record(z.any()).default({}),

  // --- Audit Fields ---
  /**
   * Timestamp of when the user document was created.
   */
  createdAt: z.date().default(() => new Date()),

  /**
   * Reference to users.id of the user who created this document.
   */
  createdBy: z.string().nullable().default(null),

  /**
   * Timestamp of when the user document was last updated.
   */
  updatedAt: z.date().default(() => new Date()),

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
export type User = z.infer<typeof UserSchema>;
