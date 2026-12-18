// src/actions/userActions.ts
'use server';

import { query } from '@/lib/db';
import { currentUser } from '@clerk/nextjs/server';
import type { AppUser } from '@/types';

/** Retrieves or creates the profile for the authenticated Clerk user. */
export async function getOrSyncUserProfile(): Promise<AppUser | null> {
  const clerkUser = await currentUser();
  if (!clerkUser?.id) return null;

  try {
    const existing = await query(
      'SELECT id, email, full_name, phone_number, created_at, updated_at FROM app_users WHERE id = $1',
      [clerkUser.id]
    );

    const primaryEmail =
      clerkUser.emailAddresses.find((email) => email.id === clerkUser.primaryEmailAddressId)?.emailAddress ?? null;
    const fullName =
      clerkUser.fullName ||
      `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim() ||
      null;
    const primaryPhone =
      clerkUser.phoneNumbers.find((phone) => phone.id === clerkUser.primaryPhoneNumberId)?.phoneNumber ?? null;

    if (existing.rows.length) {
      const updated = await query(
        `UPDATE app_users
         SET email = COALESCE($2, email),
             full_name = COALESCE($3, full_name),
             phone_number = COALESCE($4, phone_number),
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $1
         RETURNING id, email, full_name, phone_number, created_at, updated_at`,
        [clerkUser.id, primaryEmail, fullName, primaryPhone]
      );
      return updated.rows[0] as AppUser;
    }

    const inserted = await query(
      `INSERT INTO app_users (id, email, full_name, phone_number)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (id) DO UPDATE SET
         email = COALESCE(EXCLUDED.email, app_users.email),
         full_name = COALESCE(EXCLUDED.full_name, app_users.full_name),
         phone_number = COALESCE(EXCLUDED.phone_number, app_users.phone_number),
         updated_at = CURRENT_TIMESTAMP
       RETURNING id, email, full_name, phone_number, created_at, updated_at`,
      [clerkUser.id, primaryEmail, fullName, primaryPhone]
    );
    return inserted.rows[0] as AppUser;
  } catch (error) {
    console.error('Error syncing authenticated user profile:', error);
    return null;
  }
}

/**
 * Updates only the authenticated user's own profile.
 * The user ID argument is retained for call-site compatibility but is never trusted.
 */
export async function updateUserProfile(
  userId: string,
  data: Partial<Pick<AppUser, 'full_name' | 'email' | 'phone_number'>>
): Promise<AppUser | null> {
  const clerkUser = await currentUser();
  if (!clerkUser?.id || !userId || clerkUser.id !== userId) return null;

  // Email is synchronized from Clerk's verified primary email, never accepted from this client action.
  const allowed: Array<keyof Pick<AppUser, 'full_name' | 'phone_number'>> = [
    'full_name',
    'phone_number',
  ];
  const fields: string[] = [];
  const values: unknown[] = [];

  for (const key of allowed) {
    const value = data?.[key];
    if (value !== undefined) {
      values.push(value);
      fields.push(`${key} = $${values.length}`);
    }
  }

  try {
    if (!fields.length) {
      const current = await query(
        'SELECT id, email, full_name, phone_number, created_at, updated_at FROM app_users WHERE id = $1',
        [clerkUser.id]
      );
      return (current.rows[0] as AppUser) ?? null;
    }

    values.push(clerkUser.id);
    const result = await query(
      `UPDATE app_users SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP
       WHERE id = $${values.length}
       RETURNING id, email, full_name, phone_number, created_at, updated_at`,
      values
    );
    return (result.rows[0] as AppUser) ?? null;
  } catch (error) {
    console.error('Error updating authenticated user profile:', error);
    return null;
  }
}
