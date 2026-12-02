import headphones from '@/assets/headphones.webp.asset.json';
import roses from '@/assets/roses.webp.asset.json';
import giftBox from '@/assets/gift-box.webp.asset.json';
import speaker from '@/assets/speaker.webp.asset.json';
import perfume from '@/assets/perfume.webp.asset.json';
import watch from '@/assets/watch.webp.asset.json';

export const marketplaceCategories = ['Shopping', 'Gifts'] as const;
export type Product = {
  id: string; name: string; category: 'Shopping' | 'Gifts'; type: string;
  price: number; image: string; tag: string; description: string; occasions: string[];
};
export const products: Product[] = [
  { id:'headphones', name:'Everyday Wireless Headphones', category:'Shopping', type:'Electronics', price:8490, image:headphones.url, tag:'Popular pick', description:'A considered everyday essential in a soft ivory finish. This sample illustrates a wireless over-ear headphone listing; specifications and seller availability will be verified before launch.', occasions:['Birthday','For him','Music'] },
  { id:'roses', name:'Blush Rose Bouquet', category:'Gifts', type:'Flowers', price:4950, image:roses.url, tag:'Made for moments', description:'Soft pink roses with delicate greenery and elegant wrapping. A sample floral gift; flower count, delivery coverage and freshness terms will be set by the approved seller.', occasions:['Anniversary','Birthday','For her'] },
  { id:'gift-box', name:'The Little Joy Gift Box', category:'Gifts', type:'Gift boxes', price:6900, image:giftBox.url, tag:'Gift favourite', description:'A beautiful combination of chocolates and an amber candle in emerald presentation. This is a sample gift package, not an available seller listing.', occasions:['Birthday','Anniversary','Thank you','For her','For him'] },
  { id:'speaker', name:'Everywhere Portable Speaker', category:'Shopping', type:'Electronics', price:5990, image:speaker.url, tag:'New arrival', description:'A compact speaker with a tactile fabric finish and carrying loop. A sample catalogue item; technical specifications and stock are not yet verified.', occasions:['Birthday','For him','Music'] },
  { id:'perfume', name:'Amber Eau de Parfum', category:'Shopping', type:'Beauty', price:7800, image:perfume.url, tag:'A little luxury', description:'An elegant amber-glass fragrance concept. This development sample does not represent a particular brand, verified ingredients or an available fragrance.', occasions:['Anniversary','Birthday','For her','For him'] },
  { id:'watch', name:'The Emerald Classic Watch', category:'Shopping', type:'Accessories', price:12500, image:watch.url, tag:'Timeless choice', description:'A minimal watch concept with an emerald strap and warm metallic face. A sample listing; materials, warranty and availability require seller approval.', occasions:['Anniversary','For him','For her'] },
];
export function formatPrice(value: number) { return `Rs. ${value.toLocaleString('en-LK')}`; }
export function filterProducts(items: Product[], query: string, category = 'All', maxPrice = Infinity, type = 'All', occasion = 'All') {
  const clean = query.toLowerCase().trim();
  const budget = clean.match(/(?:under|below|budget(?: of)?)\s*(?:rs\.?\s*|lkr\s*)?([\d,]+)/);
  const parsedBudget = budget?.[1] ? Number(budget[1].replaceAll(',', '')) : Infinity;
  const words = clean.replace(/(?:under|below|budget(?: of)?)\s*(?:rs\.?\s*|lkr\s*)?[\d,]+/g, '').split(/\s+/).filter(word => word.length > 2 && !['need','want','find','gift','gifts','for','someone','with','that','the','please','suggest','mother','father','wife','husband','sister'].includes(word));
  const relationship = /mother|wife|sister/.test(clean) ? 'For her' : /father|husband/.test(clean) ? 'For him' : '';
  return items.filter(item => {
    const searchable = `${item.name} ${item.type} ${item.category} ${item.occasions.join(' ')}`.toLowerCase();
    return (category === 'All' || item.category === category) && item.price <= Math.min(maxPrice, parsedBudget) && (type === 'All' || item.type === type) && (occasion === 'All' || item.occasions.includes(occasion)) && words.every(word => searchable.includes(word)) && (!relationship || item.occasions.includes(relationship));
  });
}
export type CartItem = { productId: string; quantity: number };
export function cartTotal(items: CartItem[], catalogue: Product[]) {
  return items.reduce((total,item) => total + (catalogue.find(product => product.id === item.productId)?.price ?? 0) * Math.max(0,item.quantity),0);
}
export function launchReadiness(listings: {approved: boolean; active: boolean; stock: number; sample: boolean}[]) {
  const ready = listings.filter(item => item.approved && item.active && item.stock > 0 && !item.sample).length;
  return {ready, remaining: Math.max(0,500-ready), canLaunch: ready >= 500};
}
