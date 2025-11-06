// All products use the same image: tanjiro-kamado.jpg
const PRODUCT_IMAGE = '/tanjiro-kamado.jpg';

export const products = [
  // Apparel
  { id: 'p001', name: 'Tee', price: 19.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p002', name: 'Hoodie', price: 39.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p007', name: 'Socks', price: 8.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p009', name: 'Joggers', price: 29.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p010', name: 'Windbreaker', price: 49.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p017', name: 'Tank Top', price: 15.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p018', name: 'Sweatpants', price: 34.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p019', name: 'Shorts', price: 24.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p020', name: 'Polo Shirt', price: 27.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p021', name: 'Denim Jacket', price: 54.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p022', name: 'Cardigan', price: 44.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p023', name: 'Long Sleeve', price: 22.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p024', name: 'Track Pants', price: 32.99, category: 'Apparel', image: PRODUCT_IMAGE },
  { id: 'p025', name: 'Zip Hoodie', price: 42.99, category: 'Apparel', image: PRODUCT_IMAGE },

  // Accessories
  { id: 'p003', name: 'Cap', price: 14.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p006', name: 'Stickers', price: 4.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p011', name: 'Beanie', price: 12.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p012', name: 'Sunglasses', price: 24.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p026', name: 'Watch', price: 89.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p027', name: 'Backpack', price: 49.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p028', name: 'Wallet', price: 19.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p029', name: 'Belt', price: 16.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p030', name: 'Keychain', price: 5.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p031', name: 'Phone Case', price: 14.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p032', name: 'Lanyard', price: 7.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p033', name: 'Hat', price: 18.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p034', name: 'Scarf', price: 13.99, category: 'Accessories', image: PRODUCT_IMAGE },
  { id: 'p035', name: 'Gloves', price: 11.99, category: 'Accessories', image: PRODUCT_IMAGE },

  // Home
  { id: 'p005', name: 'Mug', price: 9.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p013', name: 'Candle', price: 11.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p014', name: 'Throw Pillow', price: 16.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p036', name: 'Blanket', price: 34.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p037', name: 'Plant Pot', price: 12.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p038', name: 'Wall Art', price: 24.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p039', name: 'Coaster Set', price: 8.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p040', name: 'Vase', price: 18.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p041', name: 'Lamp', price: 29.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p042', name: 'Clock', price: 19.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p043', name: 'Photo Frame', price: 14.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p044', name: 'Rug', price: 59.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p045', name: 'Curtains', price: 39.99, category: 'Home', image: PRODUCT_IMAGE },
  { id: 'p046', name: 'Table Runner', price: 16.99, category: 'Home', image: PRODUCT_IMAGE },

  // Office
  { id: 'p004', name: 'Tote', price: 12.49, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p008', name: 'Notebook', price: 6.99, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p015', name: 'Pen Set', price: 7.49, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p016', name: 'Desk Mat', price: 22.99, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p047', name: 'Planner', price: 9.99, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p048', name: 'Stapler', price: 8.99, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p049', name: 'Folder Set', price: 11.99, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p050', name: 'Mouse Pad', price: 6.99, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p051', name: 'Desk Organizer', price: 19.99, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p052', name: 'Calendar', price: 12.99, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p053', name: 'Clipboard', price: 8.49, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p054', name: 'Binder', price: 14.99, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p055', name: 'Highlighter Set', price: 5.99, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p056', name: 'Post-it Notes', price: 4.99, category: 'Office', image: PRODUCT_IMAGE },
  { id: 'p057', name: 'Whiteboard', price: 24.99, category: 'Office', image: PRODUCT_IMAGE }
];
