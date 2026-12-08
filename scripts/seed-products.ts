import type { Product } from '../src/types/product';

// Initial catalogue carried over from the Astro site. Used ONLY to seed the database
// (`npm run db:seed:local` / `db:seed:remote`). After seeding, manage products in /admin.
// 'pending' products show as "Coming soon" until they get a price and status 'in_stock'.
const base = '/products/insulated-lunch-bag';

export const seedProducts: Product[] = [
  {
    id: '001',
    slug: 'insulated-lunch-bag',
    name: 'Insulated Lunch Bag',
    shortDescription: 'A compact lunch bag for school, office and travel, in five colours.',
    description:
      'Carry your meals with convenience, wherever your day takes you. A compact insulated lunch bag for students, office workers and anyone carrying food outside the home. It has a foil-style lining, a zip closure, two carry handles and a front pocket for small items such as a phone or cards.',
    category: 'home-essentials',
    sellingPrice: 1599,
    images: [
      { src: `${base}/blue.webp`, alt: 'Insulated lunch bag in light blue' },
      { src: `${base}/lifestyle-blue.webp`, alt: 'Packing a food container into the blue lunch bag' },
      { src: `${base}/lifestyle-grey.webp`, alt: 'Grey lunch bag on a kitchen counter with a food container' },
      { src: `${base}/lifestyle-purple.webp`, alt: 'Purple lunch bag shown with lunch items' },
      { src: `${base}/detail-front-pocket.webp`, alt: 'Front pocket holding a phone and a card' },
      { src: `${base}/detail-handle-snap.webp`, alt: 'Top handle wrap with snap button and zip pullers' },
      { src: `${base}/green.webp`, alt: 'Insulated lunch bag in dark green' },
      { src: `${base}/burgundy.webp`, alt: 'Insulated lunch bag in wine red' },
      { src: `${base}/grey.webp`, alt: 'Insulated lunch bag in light grey' },
      { src: `${base}/purple.webp`, alt: 'Insulated lunch bag in light purple' },
    ],
    // Confirm each colour is in stock with the supplier before launch.
    variants: [
      { id: 'blue', label: 'Light blue', colorHex: '#4a6a94', imageSrc: `${base}/blue.webp`, available: true },
      { id: 'green', label: 'Dark green', colorHex: '#4f8277', imageSrc: `${base}/green.webp`, available: true },
      { id: 'burgundy', label: 'Wine red', colorHex: '#a24a58', imageSrc: `${base}/burgundy.webp`, available: true },
      { id: 'grey', label: 'Light grey', colorHex: '#5f6368', imageSrc: `${base}/grey.webp`, available: true },
      { id: 'purple', label: 'Light purple', colorHex: '#8a5a96', imageSrc: `${base}/purple.webp`, available: true },
    ],
    // TODO after the physical sample arrives: add size, capacity, material, and check for a shoulder strap
    // (the supplier text mentions one, but none appears in the photos).
    specifications: [
      { label: 'Type', value: 'Insulated lunch bag' },
      { label: 'Closure', value: 'Zip' },
      { label: 'Carrying', value: 'Two hand-carry handles' },
      { label: 'Pocket', value: 'Front pocket' },
      { label: 'Colours', value: 'Light blue, dark green, wine red, light grey, light purple' },
    ],
    features: [
      'Foil-style insulated lining',
      'Zip closure',
      'Two carry handles with a snap-fastened top wrap',
      'Front pocket for small items',
      'Five colour options',
    ],
    availabilityStatus: 'in_stock',
    featured: true,
    seoTitle: 'Insulated Lunch Bag for School and Office | Cash on Delivery',
    seoDescription: 'Compact insulated lunch bag in five colours for school, office and travel. Order online and pay on delivery.',
  },
  {
    // PENDING: stays hidden until sellingPrice is set and status is 'in_stock'.
    // Before activating, confirm with the supplier: dimensions, clock face diameter, material,
    // power source for the lighting, and exactly what is in the box. Then fill specifications.
    id: '002',
    slug: 'our-sweet-home-3d-wall-clock',
    name: '3D Our Sweet Home Wall Clock with Birds and Butterflies',
    shortDescription: 'A black decorative wall clock with lettering, birds and butterflies.',
    description: 'A decorative analogue wall clock in black, designed with Our Sweet Home lettering, birds and butterflies, and an illuminated clock face.',
    category: 'home-decor',
    sellingPrice: 0,
    images: [{ src: '/products/our-sweet-home-3d-wall-clock/main.webp', alt: 'Black 3D wall clock set with Our Sweet Home lettering, birds and butterflies, with the clock face lit' }],
    variants: [{ id: 'black', label: 'Black', colorHex: '#1a1a1a', imageSrc: '/products/our-sweet-home-3d-wall-clock/main.webp', available: true }],
    specifications: [
      { label: 'Type', value: 'Decorative analogue wall clock' },
      { label: 'Colour', value: 'Black' },
    ],
    features: ['Black finish', 'Illuminated clock face', 'Our Sweet Home lettering with birds and butterflies'],
    availabilityStatus: 'pending',
    featured: true,
    seoTitle: 'Our Sweet Home 3D Wall Clock in Black',
    seoDescription: 'Black decorative wall clock with Our Sweet Home lettering, birds and butterflies. Order online and pay on delivery.',
  },
  {
    // PENDING: shown as "Coming soon" until sellingPrice is set and status is 'in_stock'.
    // Confirm with the supplier first: dimensions, material (the listing says wood), power source for the light,
    // package contents, installation. Then add them to specifications.
    id: '003',
    slug: 'floral-branch-3d-wall-clock',
    name: '3D Floral Branch Wall Clock with Butterflies',
    shortDescription: 'A black decorative wall clock with a flower branch, butterflies and a lit clock face.',
    description: 'A decorative analogue wall clock in black, designed with a flower branch, two butterflies and an illuminated clock face.',
    category: 'home-decor',
    sellingPrice: 0,
    images: [{ src: '/products/floral-branch-3d-wall-clock/main.webp', alt: 'Black wall clock with a flower branch and two butterflies, with the clock face lit' }],
    variants: [{ id: 'black', label: 'Black', colorHex: '#1a1a1a', imageSrc: '/products/floral-branch-3d-wall-clock/main.webp', available: true }],
    specifications: [
      { label: 'Type', value: 'Decorative analogue wall clock' },
      { label: 'Colour', value: 'Black' },
    ],
    features: ['Black finish', 'Illuminated clock face', 'Flower branch and butterfly design'],
    availabilityStatus: 'pending',
    featured: true,
    seoTitle: '3D Floral Branch Wall Clock in Black',
    seoDescription: 'Black decorative wall clock with a flower branch and butterflies. Order online and pay on delivery.',
  },
  {
    // PENDING (no price yet). Supplier details to confirm: power source, material, whether the backlight is included.
    // Size comes from the supplier's own graphic. Assembly steps follow the supplier's instructions.
    id: '004',
    slug: 'heart-butterfly-wall-clock',
    name: '3D Heart and Butterflies Wall Clock',
    shortDescription: 'A black heart-shaped wall clock with butterflies along its edge and a warm backlight.',
    description: 'A decorative analogue wall clock in black, shaped as a heart with butterflies flying along its edge and a warm backlight behind the clock face. It needs assembly: you fit the movement and hands, then stick the remaining pieces to the wall with double-sided tape and a drop of glue.',
    category: 'home-decor',
    sellingPrice: 0,
    images: [
      { src: '/products/heart-butterfly-wall-clock/main.webp', alt: 'Black heart-shaped wall clock with butterflies and a warm backlight' },
      { src: '/products/heart-butterfly-wall-clock/size-and-assembly.webp', alt: 'Heart clock size of 13 inches high by 24 inches wide, with assembly steps' },
      { src: '/products/heart-butterfly-wall-clock/in-the-box.webp', alt: 'Open box showing the clock movement, hands, light cable, tape and cut pieces' },
    ],
    variants: [{ id: 'black', label: 'Black', colorHex: '#1a1a1a', imageSrc: '/products/heart-butterfly-wall-clock/main.webp', available: true }],
    specifications: [
      { label: 'Type', value: 'Decorative analogue wall clock' },
      { label: 'Colour', value: 'Black' },
      { label: 'Size', value: 'About 13 in high x 24 in wide' },
      { label: 'Assembly', value: 'Required' },
    ],
    features: ['Black finish', 'Heart design with butterflies', 'Warm backlight as shown in the photos'],
    availabilityStatus: 'pending',
    featured: true,
    seoTitle: '3D Heart and Butterflies Wall Clock in Black',
    seoDescription: 'Black heart-shaped wall clock with butterflies and a warm backlight. Order online and pay on delivery.',
  },
  {
    // PENDING (no price yet). Size, material and power source to confirm. The photo shows the clock against a sofa for scale.
    // Confirm the wording of the calligraphy before adding it to the name or description.
    id: '005',
    slug: 'arabic-calligraphy-wall-clock',
    name: 'Arabic Calligraphy Wall Clock with Warm Backlight',
    shortDescription: 'A black wall clock set within flowing Arabic calligraphy, with a warm backlight.',
    description: 'A decorative analogue wall clock in black, set within a flowing piece of Arabic calligraphy, with a warm backlight behind the clock face.',
    category: 'home-decor',
    sellingPrice: 0,
    images: [{ src: '/products/arabic-calligraphy-wall-clock/main.webp', alt: 'Black Arabic calligraphy wall clock with a warm backlight above a sofa, showing its size against the room' }],
    variants: [{ id: 'black', label: 'Black', colorHex: '#1a1a1a', imageSrc: '/products/arabic-calligraphy-wall-clock/main.webp', available: true }],
    specifications: [
      { label: 'Type', value: 'Decorative analogue wall clock' },
      { label: 'Colour', value: 'Black' },
    ],
    features: ['Black finish', 'Arabic calligraphy design', 'Warm backlight as shown in the photos'],
    availabilityStatus: 'pending',
    featured: true,
    seoTitle: 'Arabic Calligraphy Wall Clock in Black',
    seoDescription: 'Black wall clock set in Arabic calligraphy with a warm backlight. Order online and pay on delivery.',
  },
  {
    // PENDING (no price yet). Confirm size, fabric and whether other colours exist (the photo also shows beige and black bags).
    // The supplier's weight rating (25 kg) and "dustproof" claims are left out until verified.
    id: '006',
    slug: 'large-storage-bag-with-window',
    name: 'Large Grey Storage Bag with Clear Window',
    shortDescription: 'A large foldable storage bag for blankets, clothes and pillows.',
    description: 'A large grey storage bag for keeping winter blankets, seasonal clothes and pillows tidy. It has a clear window so you can see what is inside, carry handles and a zip closure, and it folds flat when not in use.',
    category: 'home-essentials',
    sellingPrice: 0,
    images: [{ src: '/products/large-storage-bag-with-window/main.webp', alt: 'Large grey storage bag with a clear front window, shown with folded bags beside it' }],
    variants: [{ id: 'grey', label: 'Grey', colorHex: '#9aa6b5', imageSrc: '/products/large-storage-bag-with-window/main.webp', available: true }],
    specifications: [
      { label: 'Type', value: 'Storage bag' },
      { label: 'Colour', value: 'Grey' },
      { label: 'Closure', value: 'Zip' },
      { label: 'Window', value: 'Clear front window' },
    ],
    features: ['Clear front window', 'Carry handles', 'Zip closure', 'Folds flat when not in use'],
    availabilityStatus: 'pending',
    featured: true,
    seoTitle: 'Large Grey Storage Bag with Clear Window',
    seoDescription: 'Large foldable storage bag with a clear window for blankets, clothes and pillows. Order online and pay on delivery.',
  },
  {
    // PENDING (no price yet). Size is stated by the supplier (36 in x 5 in, measured by hand, so it can vary by 1-3 cm).
    // Confirm material (supplier says MDF), piece count and how the letters are fixed to the wall before adding them here.
    id: '007',
    slug: 'welcome-home-vertical-wall-art',
    name: 'Welcome to Our Home Vertical Wall Art',
    shortDescription: 'Black vertical wall lettering that reads Welcome to our HOME, the sweet family.',
    description: 'A black vertical wall art piece that reads Welcome to our HOME, the sweet family, with leaf details at the top and bottom. It stands about 36 inches tall and 5 inches wide, so it suits a narrow wall such as a hallway or the side of a doorway.',
    category: 'home-decor',
    sellingPrice: 0,
    images: [
      { src: '/products/welcome-home-vertical-wall-art/main.webp', alt: 'Black vertical Welcome to our HOME lettering on a white wall beside a staircase, showing its height against the room' },
      { src: '/products/welcome-home-vertical-wall-art/size.webp', alt: 'Welcome to our HOME wall art measuring 36 inches long and 5 inches wide' },
    ],
    variants: [{ id: 'black', label: 'Black', colorHex: '#1a1a1a', imageSrc: '/products/welcome-home-vertical-wall-art/main.webp', available: true }],
    specifications: [
      { label: 'Type', value: 'Wall art lettering' },
      { label: 'Colour', value: 'Black' },
      { label: 'Size', value: 'About 36 in long x 5 in wide' },
    ],
    features: ['Black finish', 'Vertical layout with leaf details', 'About 36 in tall'],
    availabilityStatus: 'pending',
    featured: true,
    seoTitle: 'Welcome to Our Home Vertical Wall Art in Black',
    seoDescription: 'Black vertical wall lettering, about 36 inches tall. Order online and pay on delivery.',
  },
];
