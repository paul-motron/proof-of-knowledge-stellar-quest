/**
 * Shared formatting helpers used across features.
 */

/** Truncates a Stellar public key/address to `GABC…WXYZ` for display. */
export function formatAddress(address: string, visible = 4): string {
  if (address.length <= visible * 2 + 1) return address;
  return `${address.slice(0, visible)}…${address.slice(-visible)}`;
}
