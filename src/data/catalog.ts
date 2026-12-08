export type CategoryId = 'writing' | 'paper' | 'art' | 'office';

export interface StationeryItem {
  name: string;
  categoryId: CategoryId;
  categoryLabel: string;
}

export interface StationeryCategory {
  id: CategoryId;
  title: string;
  shortLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  items: string[];
  brands: string[];
}

export interface BrandItem {
  name: string;
  focus: string;
  categoryIds: CategoryId[];
}

export interface OnlineServiceItem {
  id: string;
  hindiTitle: string;
  englishSubtitle: string;
  description: string;
  icon: 'caste' | 'domicile' | 'income' | 'marriage' | 'ration' | 'other';
}

export const HERO_ASSET = {
  image: '/src/assets/images/hero_neelam_stationery_desk_1796717753967.jpg',
  alt: 'Curated fountain pen, gel pens, stitched hardcover notebook, pencils, and brass ruler on a dark walnut desk',
  captionLocation: 'Neelam Studio · Madanpur',
  captionHeadline: 'Write. Learn. Create.',
};

export const PASSPORT_STUDIO_ASSET = {
  image: '/src/assets/images/studio_passport_photo_1796717757243.jpg',
  alt: 'Photography desk with DSLR camera lens, glossy photo paper stacks, and precision paper trimmer in soft studio lighting',
};

export const STATIONERY_CATEGORIES: StationeryCategory[] = [
  {
    id: 'writing',
    title: 'Pens & Writing',
    shortLabel: 'Writing',
    summary: 'Pencils, erasers, sharpeners, rulers, pencil boxes, markers, highlighters and pens.',
    image: '/src/assets/images/product_pens_writing_1796717754058.jpg',
    imageAlt: 'Collection of ball pens, gel pens, graphite pencils, erasers, and metal sharpeners on dark slate',
    items: [
      'Pencil',
      'Eraser',
      'Sharpener',
      'Ruler',
      'Pencil box',
      'Marker',
      'Highlighter',
    ],
    brands: ['DOMS', 'Apsara', 'Nataraj', 'Parker'],
  },
  {
    id: 'paper',
    title: 'Notebooks & Paper',
    shortLabel: 'Notebooks',
    summary: 'Notebooks, sketchbooks, drawing books, chart paper and school registers.',
    image: '/src/assets/images/product_notebooks_registers_1796717755917.jpg',
    imageAlt: 'Stacked hardcover accounting registers, school notebooks, spiral pads, and cream paper sheets',
    items: [
      'Notebook',
      'Sketchbook',
      'Drawing book',
      'Chart paper',
    ],
    brands: ['Classmate', 'Camlin', 'DOMS'],
  },
  {
    id: 'art',
    title: 'Art & Craft',
    shortLabel: 'Art & Craft',
    summary: 'Crayons, color pencils, glue sticks, scissors and creative school project supplies.',
    image: '/src/assets/images/product_art_craft_1796717756513.jpg',
    imageAlt: 'Colored pencils fanned neatly alongside watercolor palette, wax crayons, sketch pens, and paintbrushes',
    items: [
      'Crayons',
      'Color pencils',
      'Glue stick',
      'Scissors',
    ],
    brands: ['DOMS', 'Camlin', 'Apsara'],
  },
  {
    id: 'office',
    title: 'Office & Filing',
    shortLabel: 'Office',
    summary: 'Staplers, staples, paper clips, binders, file folders and everyday desk essentials.',
    image: '/src/assets/images/product_office_supplies_1796717757144.jpg',
    imageAlt: 'Ring binders, stack of crisp white A4 paper, stapler, sticky notes, brass binder clips, and ruler on a dark desk',
    items: [
      'Stapler',
      'Staples',
      'Paper clips',
      'Binder',
      'File folder',
    ],
    brands: ['Classmate', 'Parker', 'Nataraj'],
  },
];

export const ALL_STATIONERY_ITEMS: StationeryItem[] = [
  { name: 'Pencil', categoryId: 'writing', categoryLabel: 'Writing' },
  { name: 'Eraser', categoryId: 'writing', categoryLabel: 'Writing' },
  { name: 'Sharpener', categoryId: 'writing', categoryLabel: 'Writing' },
  { name: 'Ruler', categoryId: 'writing', categoryLabel: 'Writing' },
  { name: 'Notebook', categoryId: 'paper', categoryLabel: 'Notebooks' },
  { name: 'Crayons', categoryId: 'art', categoryLabel: 'Art & Craft' },
  { name: 'Color pencils', categoryId: 'art', categoryLabel: 'Art & Craft' },
  { name: 'Sketchbook', categoryId: 'paper', categoryLabel: 'Notebooks' },
  { name: 'Glue stick', categoryId: 'art', categoryLabel: 'Art & Craft' },
  { name: 'Scissors', categoryId: 'art', categoryLabel: 'Art & Craft' },
  { name: 'Pencil box', categoryId: 'writing', categoryLabel: 'Writing' },
  { name: 'Marker', categoryId: 'writing', categoryLabel: 'Writing' },
  { name: 'Highlighter', categoryId: 'writing', categoryLabel: 'Writing' },
  { name: 'Stapler', categoryId: 'office', categoryLabel: 'Office' },
  { name: 'Staples', categoryId: 'office', categoryLabel: 'Office' },
  { name: 'Paper clips', categoryId: 'office', categoryLabel: 'Office' },
  { name: 'Binder', categoryId: 'office', categoryLabel: 'Office' },
  { name: 'File folder', categoryId: 'office', categoryLabel: 'Office' },
  { name: 'Drawing book', categoryId: 'paper', categoryLabel: 'Notebooks' },
  { name: 'Chart paper', categoryId: 'paper', categoryLabel: 'Notebooks' },
];

export const FEATURED_BRANDS: BrandItem[] = [
  {
    name: 'DOMS',
    focus: 'Pencils, crayons, color pencils, geometry & school essentials',
    categoryIds: ['writing', 'art', 'paper'],
  },
  {
    name: 'Apsara',
    focus: 'Extra-dark pencils, erasers, sharpeners & drawing tools',
    categoryIds: ['writing', 'art'],
  },
  {
    name: 'Nataraj',
    focus: 'Everyday pencils, pens, rulers & office basics',
    categoryIds: ['writing', 'office'],
  },
  {
    name: 'Classmate',
    focus: 'Notebooks, sketchbooks, drawing books & registers',
    categoryIds: ['paper', 'office'],
  },
  {
    name: 'Camlin',
    focus: 'Art colours, markers, brushes & drawing books',
    categoryIds: ['art', 'paper'],
  },
  {
    name: 'Parker',
    focus: 'Executive ball & fountain pens for gifting and office',
    categoryIds: ['writing', 'office'],
  },
];

export const ONLINE_SERVICES: OnlineServiceItem[] = [
  {
    id: 'caste',
    hindiTitle: 'जाति प्रमाण पत्र',
    englishSubtitle: 'Caste Certificate',
    description: 'Caste certificate application assistance and online form support.',
    icon: 'caste',
  },
  {
    id: 'domicile',
    hindiTitle: 'निवास प्रमाण पत्र',
    englishSubtitle: 'Residence / Domicile',
    description: 'Residence / domicile certificate application assistance.',
    icon: 'domicile',
  },
  {
    id: 'income',
    hindiTitle: 'आय प्रमाण पत्र',
    englishSubtitle: 'Income Certificate',
    description: 'Income certificate application and form-filling assistance.',
    icon: 'income',
  },
  {
    id: 'marriage',
    hindiTitle: 'विवाह प्रमाण पत्र',
    englishSubtitle: 'Marriage Certificate',
    description: 'Marriage certificate process information and online application assistance.',
    icon: 'marriage',
  },
  {
    id: 'ration',
    hindiTitle: 'राशन कार्ड सेवाएँ',
    englishSubtitle: 'Ration Card Services',
    description: 'Ration card-related online application and form assistance.',
    icon: 'ration',
  },
  {
    id: 'other',
    hindiTitle: 'अन्य ऑनलाइन सेवाएँ',
    englishSubtitle: 'Other Digital Services',
    description: 'Ask in-store about other available online forms and digital services.',
    icon: 'other',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    text: 'Browse the website to see our stationery items and service categories.',
  },
  {
    step: '02',
    text: 'Visit Neelam Studio in Madanpur between 10:00 AM and 6:00 PM on office days.',
  },
  {
    step: '03',
    text: 'Bring relevant details and documents for online form assistance.',
  },
  {
    step: '04',
    text: 'Confirm current department requirements before submitting any application.',
  },
];

export const STORE_INFO = {
  name: 'Neelam Studio',
  addressLine: 'Madanpur, Kharsia, District Raigarh, Chhattisgarh, India',
  offerings: 'Stationery · School & Office Supplies · Online Form Assistance · Passport Photos',
  timings: '10:00 AM – 6:00 PM (Office Days)',
  phoneDisplay: '+91 98266 73077',
  phoneHref: 'tel:+919826673077',
  email: 'manishsharma.3077@gmail.com',
  emailHref: 'mailto:manishsharma.3077@gmail.com',
  mapsUrl: 'https://maps.app.goo.gl/b8QgKyv1y1EKW3wD7',
};
