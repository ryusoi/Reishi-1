
import { Product } from './types';

// Base Supabase URL
const BASE_URL = "https://qsikfiqqjxgichvjkvbz.supabase.co/storage/v1/object/public/media";

export const products: Product[] = [
  {
    id: 'gano-shakh-reishi-001',
    name: 'Gano Shakh Reishi',
    short_name: 'Reishi Powder',
    description: 'Pure Organic Ganoderma Lucidum Powder - 150gm each minimum sized pack - All size packs available.',
    long_description: 'Cultivated on whole wood log system - Unique Exceptional Quality Ganoderma Lucidum, best in the country. Gano Packs are 150 grams up to 1 kg.',
    price_rials: '9,000,000',
    image_url: `${BASE_URL}/GANO%20SHAKH%20IMAGE.png`, 
    gallery: [
      `${BASE_URL}/GANO%20SHAKH%20VIDEO.mp4`,
      `${BASE_URL}/GANO%20SHAKH%20IMAGE.png`,
      `${BASE_URL}/Gano%20Shakh%20Log.mp4`
    ],
    active: true,
    size: '150g - 1kg',
    category: 'supplement',
    benefits: ['Whole Log Cultivation', '100% Organic', 'High Potency']
  },
  {
    id: 'gano-extract-002',
    name: 'Gano Extract - Tincture',
    short_name: 'Extract',
    description: 'Pure Ganoderma Lucidum Extract 50ml bottle, highly concentrated.',
    long_description: 'Highly concentrated dual-extract stored in tinted glass jars to protect bioactives from UV decomposition. Contains both water-soluble polysaccharides and alcohol-soluble triterpenes.',
    price_rials: '9,700,000',
    image_url: `${BASE_URL}/gano_extract.png`, 
    gallery: [
      `${BASE_URL}/Ganodrma%20Extract%20Top.mp4`,
      `${BASE_URL}/gano_extract.png`,
      `${BASE_URL}/Gano%20Health.mp4`
    ],
    active: true,
    size: '50ml',
    category: 'supplement',
    benefits: ['Dual Extract', 'UV Protected Jar', 'Liver Support']
  },
  {
    id: 'gano-luna-003',
    name: 'Gano Luna - Night Anti-Wrinkle Cream',
    short_name: 'Luna',
    description: 'Anti-wrinkle night cream made from Ganoderma, miracle cream sold in 30ml bottles.',
    long_description: 'A revolutionary anti-wrinkle formula using Reishi spores to accelerate cellular regeneration while you sleep. Restores the lipid barrier during the delta-wave sleep cycle.',
    price_rials: '8,700,000',
    image_url: `${BASE_URL}/gano_luna_night.png`, 
    gallery: [
      `${BASE_URL}/Gano%20Luna.mp4`,
      `${BASE_URL}/gano_luna_night.png`,
      `${BASE_URL}/Reishi%20Biome%20(2).mp4`
    ],
    active: true,
    size: '30ml',
    category: 'skincare',
    benefits: ['Anti-Wrinkle', 'Cell Regeneration', 'Night Repair']
  },
  {
    id: 'gano-sol-004',
    name: 'Gano Sol - Day All Purpose Skin Gel',
    short_name: 'Sol',
    description: 'Day gel cream used for burns and as medicinal supplement for skin and hair.',
    long_description: 'Can be used as hair gel to stop hair loss and regrow hair. Excellent for skin and sun burns. A lightweight, water-based gel that absorbs instantly.',
    price_rials: '7,500,000',
    image_url: `${BASE_URL}/gano_sol_day_gel.png`, 
    gallery: [
      `${BASE_URL}/Gano%20Sol.mp4`,
      `${BASE_URL}/gano_sol_day_gel.png`,
      `${BASE_URL}/Gano%20Shakh%20(2).mp4`
    ],
    active: true,
    size: '50ml',
    category: 'skincare',
    benefits: ['Burn Healing', 'Hair Regrowth', 'Sun Protection']
  },
  {
    id: 'nutr-pet-005',
    name: 'Gano Nutri-Pet',
    short_name: 'Nutri-Pet',
    description: 'Extend the vitality of your companions. Immune support for dogs and cats.',
    long_description: 'Animals respond profoundly to Ganoderma. Nutri-Pet is formulated to address the common ailments of aging pets: joint inflammation, tumor growth, and lethargy.',
    price_rials: '6,500,000',
    image_url: `${BASE_URL}/Nutripet.mp4`, 
    gallery: [
      `${BASE_URL}/Nutripet%20Gano%20Shakh.mp4`,
      `${BASE_URL}/Nutripet.mp4`,
      `${BASE_URL}/Nutripet%20Gano.mp4`
    ],
    active: true,
    size: '100g',
    category: 'pets',
    benefits: ['Joint Health', 'Coat Shine', 'Longevity']
  },
  {
    id: 'reishi-decor-006',
    name: 'Reishi Decor Art',
    short_name: 'Decor',
    description: 'Preserved Ganoderma Antlers. A meditative sculpture for your living space.',
    long_description: 'Beyond consumption, the presence of Reishi is healing. These naturally preserved antlers are grown in specific atmospheric conditions to create stunning, sculpture-like formations.',
    price_rials: '15,000,000',
    image_url: `${BASE_URL}/Gano%20Shakh%20Antler%20and%20Conks.jpg`,
    gallery: [
      `${BASE_URL}/Reishi%20Decor%202.mp4`,
      `${BASE_URL}/Gano%20Shakh%20Antler%20and%20Conks.jpg`,
      `${BASE_URL}/Gano%20Shakh%20Grow%20room.jpg`
    ],
    active: true,
    size: 'Unique Piece',
    category: 'decor',
    benefits: ['Aesthetic Beauty', 'Natural Energy', 'Sustainable Art']
  }
];
