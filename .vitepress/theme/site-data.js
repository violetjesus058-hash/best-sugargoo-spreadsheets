import { buildCatalogUrl } from './logic.mjs';

export const siteName = 'Best Sugargoo Spreadsheets';
export const domain = 'https://best-sugargoo-spreadsheets.com';
export const discord = 'https://discord.gg/jtc399kUQV';
export const productRel = 'nofollow sponsored noopener noreferrer';
export const communityRel = 'nofollow noopener noreferrer';
export const catalog = buildCatalogUrl;

export const categories = [
  { label: 'T-shirts', value: 'tees', icon: 'tee' },
  { label: 'Hoodies', value: 'hoodies', icon: 'hoodie' },
  { label: 'Knitwear', value: 'sweaters', icon: 'tee' },
  { label: 'Shirts', value: 'shirts', icon: 'shirt' },
  { label: 'Pants', value: 'pants', icon: 'pants' },
  { label: 'Sneakers', value: 'sneakers', icon: 'shoe' },
  { label: 'Bags', value: 'bags', icon: 'bag' },
  { label: 'Accessories', value: 'accessories', icon: 'spark' },
];

export const collections = [
  { label: 'THE EVERYDAY LAYER', title: 'The good hoodie habit.', text: 'An easy layer to repeat. Compare the chest width, length and fabric details before choosing.', image: '/images/catalog-hoodie.webp', alt: 'Dark graphic hoodie shown in a catalog photo', tone: 'stone', category: 'hoodies', price: 'under-50', link: 'Browse hoodies under $50', note: 'Check the fit before sizing up.' },
  { label: 'ROOM TO MOVE', title: 'Your next everyday pants.', text: 'Build around a shape you already like. Waist, rise and inseam matter more than the letter on the tag.', image: '/images/catalog-pants.webp', alt: 'Everyday pants shown in a catalog product photo', tone: 'slate', category: 'pants', price: 'under-30', link: 'Browse pants under $30', note: 'A familiar silhouette goes a long way.' },
  { label: 'A SMALL FINISHING TOUCH', title: 'Little things, more outfits.', text: 'Start with one accessory that works with what you own, rather than a cart full of extras.', image: '/images/catalog-cap.webp', alt: 'Two-tone ribbed knit beanie shown in a catalog photo', tone: 'sand', category: 'accessories', price: 'under-20', link: 'Browse accessories under $20', note: 'One useful extra is enough.' },
  { label: 'THE STARTING POINT', title: 'A tee worth reaching for.', text: 'Find your base layer first. Check the shoulder line, body length and the exact color option.', image: '/images/catalog-tee.webp', alt: 'White graphic short-sleeve shirts in catalog front and back photos', tone: 'chalk', category: 'tees', price: 'under-20', link: 'Browse tees under $20', note: 'Start here. Build around it.' },
];

export const guides = [
  { href: '/capsule-wardrobe', category: 'THE WARDROBE EDIT', title: 'Fewer pieces. Better combinations.', text: 'Make a small shortlist around the clothes you actually wear.', icon: 'hanger', tone: 'sand', read: '6 min read' },
  { href: '/size-and-fit', category: 'FIT & QC', title: 'Buy the measurements, not the size.', text: 'Compare flat measurements, then check your own warehouse photos.', icon: 'ruler', tone: 'stone', read: '6 min read' },
  { href: '/shipping-budget', category: 'THE REAL COST', title: 'A small haul, without a surprise bill.', text: 'Plan for shipping, packaging, fees and destination taxes.', icon: 'parcel', tone: 'slate', read: '6 min read' },
  { href: '/guide', category: 'NEW TO SUGARGOO?', title: 'From a product link to your doorstep.', text: 'Understand the agent, warehouse and international shipping steps.', icon: 'arrow', tone: 'chalk', read: '6 min read' },
];

export const faq = [
  { question: 'What is Best Sugargoo Spreadsheets?', answer: 'An independent guide to everyday clothing finds and shopping-agent basics. We link to a third-party product catalog with Sugargoo selected. We do not sell products, take payments, hold stock or operate Sugargoo.' },
  { question: 'Does “best” mean every product has been tested?', answer: 'No. The name describes our focus on a useful browsing experience, not a tested ranking or an authenticity guarantee. Check the exact listing, seller terms, measurements and available QC photos yourself.' },
  { question: 'Why do I pay for the item and shipping separately?', answer: 'A shopping agent first purchases the item and arranges delivery to its warehouse in China. International shipping is usually paid later, once you choose a parcel, packaging and route. Taxes, service fees and optional services may add to the total.' },
  { question: 'Where do I check QC photos?', answer: 'Open a product in the linked catalog and check its corresponding photos where available. Catalog imagery is not the same as your own order’s warehouse QC. Before international dispatch, inspect the exact size, color, measurements and condition in your agent account.' },
  { question: 'Can I return an item after seeing the warehouse photos?', answer: 'A return or exchange depends on the seller, item condition, order status and applicable deadline. Contact the agent promptly if something is wrong, preserve the evidence and keep tags and packaging intact. Do not approve international shipping while the issue is unresolved.' },
  { question: 'Can Discord help me find products or discuss an order problem?', answer: 'Yes. The linked community is a place to ask for product-finding help and discuss after-sales experiences. It is not official Sugargoo support and cannot approve a refund. Use the agent’s account support for order-specific action, and keep addresses, payment details and order identifiers private.' },
];

// Brand labels verified in the user's ProductSite catalog (2026-12-04).
// Brand filters are navigation, not authorization or authenticity guarantees.
export const footerCategories = [
  { label: 'Shoes', value: 'shoe' },
  { label: 'Jackets', value: 'jackets' },
  { label: 'Hoodies & sweaters', value: 'hoodies,sweaters' },
  { label: 'T-shirts', value: 'tees' },
  { label: 'Shirts', value: 'shirts' },
  { label: 'Pants', value: 'pants' },
  { label: 'Shorts', value: 'shorts' },
  { label: 'Bags', value: 'bags' },
  { label: 'Accessories', value: 'accessories' },
  { label: 'Watches', value: 'watches' },
];

export const footerBrands = [
  { label: 'Nike', value: 'nike' },
  { label: 'adidas', value: 'adidas' },
  { label: 'Jordan', value: 'jordan' },
  { label: 'Off-White', value: 'off-white' },
  { label: 'Yeezy', value: 'yeezy' },
  { label: 'Moncler', value: 'moncler' },
  { label: 'The North Face', value: 'the-north-face' },
  { label: 'Carhartt', value: 'carhartt' },
  { label: 'Stone Island', value: 'stone-island' },
  { label: 'Corteiz', value: 'corteiz' },
  { label: "Arc'teryx", value: "arc'teryx" },
  { label: 'Canada Goose', value: 'canada-goose' },
  { label: 'Ralph Lauren', value: 'ralph-lauren' },
  { label: 'Lacoste', value: 'lacoste' },
  { label: 'Stüssy', value: 'stüssy' },
  { label: 'Chrome Hearts', value: 'chrome-hearts' },
  { label: 'Palm Angels', value: 'palm-angels' },
  { label: 'A Bathing Ape', value: 'a-bathing-ape' },
  { label: 'Maison Margiela', value: 'maison-margiela' },
  { label: 'Acne Studios', value: 'acne-studios' },
  { label: 'AMIRI', value: 'amiri' },
  { label: 'Burberry', value: 'burberry' },
  { label: 'Dior', value: 'dior' },
  { label: 'Prada', value: 'prada' },
];
