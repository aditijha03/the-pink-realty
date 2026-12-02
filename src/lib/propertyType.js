/**
 * Normalizes listing types from API or mock data ('sale', 'buy', 'Buy', 'rent', 'Rent')
 * into canonical filter values ('buy' or 'rent').
 */
export function normalizeListingType(value) {
  const normalized = typeof value === 'string' ? value.trim().toLowerCase() : '';
  return normalized === 'rent' ? 'rent' : 'buy';
}

/**
 * Returns true when a listing type represents a property for sale.
 */
export function isSaleListing(value) {
  return normalizeListingType(value) === 'buy';
}
