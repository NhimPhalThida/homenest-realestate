const records = [
  [1, 'The Garden Residence', 'Sen Sok', 'Villa', 285000, 4, 3, 320, 'Buy', '1600596542815-ffad4c1539a9'],
  [2, 'Skyline Apartment', 'BKK1', 'Apartment', 165000, 2, 2, 110, 'Buy', '1600607687939-ce8a6c25118c'],
  [3, 'The Ivory House', 'Chroy Changvar', 'House', 320000, 4, 4, 280, 'Buy', '1600047509807-ba8f99d2cdde'],
  [4, 'Urban Retreat', 'Toul Kork', 'Apartment', 850, 2, 2, 95, 'Rent', '1600210492486-724fe5c67fb0'],
  [5, 'Palmwood Villa', 'Sen Sok', 'Villa', 1800, 4, 3, 300, 'Rent', '1613490493576-7fde63acd811'],
  [6, 'The Nest Townhouse', 'Toul Kork', 'House', 195000, 3, 3, 190, 'Buy', '1600566753086-00f18fb6b3ea'],
];

export const properties = records.map(([id, name, location, type, price, beds, baths, area, mode, photo]) => ({
  id, name, location, type, price, beds, baths, area, mode,
  image: `https://images.unsplash.com/photo-${photo}?w=1200&auto=format&fit=crop&q=80`,
}));
export const formatPrice = (property) => `$${property.price.toLocaleString()}${property.mode === 'Rent' ? '/mo' : ''}`;
export const defaultFilters = { mode: 'Buy', location: '', type: '', budget: '' };
