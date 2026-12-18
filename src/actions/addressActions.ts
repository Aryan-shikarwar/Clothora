// src/actions/addressActions.ts
'use server';

import { query } from '@/lib/db';
import { currentUser } from '@clerk/nextjs/server';
import type { Address } from '@/types';

export type ManagedAddress = Address & { id: string; user_id: string; full_name: string; zip_code: string };

async function getAuthenticatedUserId(): Promise<string | null> {
  const user = await currentUser();
  return user?.id ?? null;
}

/** Fetch only the signed-in user's saved shipping addresses. */
export async function getSavedAddresses(_userId?: string): Promise<ManagedAddress[]> {
  const userId = await getAuthenticatedUserId();
  if (!userId) return [];

  try {
    const result = await query(
      'SELECT id, user_id, full_name, street, city, state, zip_code, country FROM user_addresses WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return result.rows.map((row: any) => ({
      id: row.id,
      user_id: row.user_id,
      fullName: row.full_name,
      full_name: row.full_name,
      street: row.street,
      city: row.city,
      state: row.state,
      zipCode: row.zip_code,
      zip_code: row.zip_code,
      country: row.country,
    })) as ManagedAddress[];
  } catch (error) {
    console.error('Error fetching saved addresses:', error);
    return [];
  }
}

/** Add an address for the signed-in user; never trust a client-supplied user ID. */
export async function addShippingAddress(_userId: string, addressData: Address): Promise<ManagedAddress | null> {
  const userId = await getAuthenticatedUserId();
  if (!userId || !addressData) return null;

  const { fullName, street, city, state, zipCode, country } = addressData;
  try {
    const result = await query(
      'INSERT INTO user_addresses (user_id, full_name, street, city, state, zip_code, country) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id, user_id, full_name, street, city, state, zip_code, country',
      [userId, fullName, street, city, state, zipCode, country]
    );
    const row = result.rows[0];
    return row ? { id: row.id, user_id: row.user_id, fullName: row.full_name, full_name: row.full_name, street: row.street, city: row.city, state: row.state, zipCode: row.zip_code, zip_code: row.zip_code, country: row.country } as ManagedAddress : null;
  } catch (error) {
    console.error('Error adding shipping address:', error);
    return null;
  }
}

/** Update an address only when it belongs to the signed-in user. */
export async function updateShippingAddress(addressId: string, addressData: Partial<Address>): Promise<ManagedAddress | null> {
  const userId = await getAuthenticatedUserId();
  if (!userId || !addressId) return null;

  const columnMap: Record<string, string> = {
    fullName: 'full_name',
    street: 'street',
    city: 'city',
    state: 'state',
    zipCode: 'zip_code',
    country: 'country',
  };
  const fields: string[] = [];
  const values: unknown[] = [];
  for (const [key, value] of Object.entries(addressData ?? {})) {
    const column = columnMap[key];
    if (column && value !== undefined) {
      values.push(value);
      fields.push(`${column} = $${values.length}`);
    }
  }

  try {
    if (fields.length === 0) {
      const current = await query(
        'SELECT id, user_id, full_name, street, city, state, zip_code, country FROM user_addresses WHERE id = $1 AND user_id = $2',
        [addressId, userId]
      );
      const row = current.rows[0];
      return row ? { id: row.id, user_id: row.user_id, fullName: row.full_name, street: row.street, city: row.city, state: row.state, zipCode: row.zip_code, country: row.country } as ManagedAddress : null;
    }

    values.push(addressId, userId);
    const result = await query(
      `UPDATE user_addresses SET ${fields.join(', ')}, updated_at = CURRENT_TIMESTAMP WHERE id = $${values.length - 1} AND user_id = $${values.length} RETURNING id, user_id, full_name, street, city, state, zip_code, country`,
      values
    );
    const row = result.rows[0];
    return row ? { id: row.id, user_id: row.user_id, fullName: row.full_name, street: row.street, city: row.city, state: row.state, zipCode: row.zip_code, country: row.country } as ManagedAddress : null;
  } catch (error) {
    console.error('Error updating shipping address:', error);
    return null;
  }
}

/** Delete an address only when it belongs to the signed-in user. */
export async function deleteShippingAddress(addressId: string): Promise<{ success: boolean; message?: string }> {
  const userId = await getAuthenticatedUserId();
  if (!userId || !addressId) return { success: false, message: 'Authentication and address ID are required.' };

  try {
    const result = await query(
      'DELETE FROM user_addresses WHERE id = $1 AND user_id = $2 RETURNING id',
      [addressId, userId]
    );
    return result.rowCount ? { success: true } : { success: false, message: 'Address not found.' };
  } catch (error) {
    console.error('Error deleting shipping address:', error);
    return { success: false, message: 'Failed to delete address due to a server error.' };
  }
}
