import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, Search, Gift, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { filterProducts, formatPrice, products } from '@/lib/marketplace/catalogue';
import { MarketplaceLayout } from './layout';
import { ProductCard } from './product-card';
import { useMarketplace } from './store';
export function BrowsePage({mode,q='',initialOccasion='All'}:{mode:'shopping'|'gifts'|'deals'|'new';q?:string;initialOccasion?:string}) {
 const [type,setType]=useState('All');const [budget,setBudget]=useState(15000);const [occasion,setOccasion]=useState(initialOccasion);const [sort,setSort]=useState('Featured');
 const {setPanel,setAiQuery}=useMarketplace();
 const isGift=mode==='gifts';
 const title=mode==='shopping'?'Shopping':isGift?'Gifts that mean more':mode==='deals'?'Today’s discoveries':'New arrivals';
 const catalogue=mode==='new'?[...products].reverse():products;
 const filtered=filterProducts(catalogue,q,isGift?'Gifts':'All',budget,type,occasion);
 const sorted=[...filtered].sort((a,b)=>sort==='Price: low to high'?a.price-b.price:sort==='Price: high to low'?b.price-a.price:0);
 const types=isGift?['All','Flowers','Gift boxes']:['All','Electronics','Beauty','Accessories','Flowers','Gift boxes'];
 return <MarketplaceLayout><div className="browse-header"><div><Link to="/" className="mb-4 flex items-center gap-1.5 text-xs text-muted-foreground"><ArrowLeft size={13}/>Home</Link><span className="preview-label">SAMPLE CATALOGUE · NO LIVE INVENTORY</span><h1>{q?`Results for “${q}”`:title}</h1><p>{isGift?'For the big milestones. And all the little moments in between.':mode==='deals'?'A preview of thoughtful finds. Live deals will appear when approved sellers join.':'A considered collection of everyday essentials and little luxuries.'}</p></div>{isGift&&<Button variant="secondary" size="icon" title="Find gift ideas" aria-label="Find gift ideas" onClick={()=>{setAiQuery('');setPanel('ai');}}><Sparkles/></Button>}</div>
 <div className="browse-body"><aside className="browse-filters" aria-label="Product filters"><div className="filter-group"><h3>Category</h3><select aria-label="Filter category" value={type} onChange={event=>setType(event.target.value)}>{types.map(value=><option key={value}>{value}</option>)}</select></div><div className="filter-group"><h3>Your budget</h3><input type="range" min={0} max={15000} step={50} aria-label="Maximum price" value={budget} onChange={event=>setBudget(Number(event.target.value))}/><p>Up to {formatPrice(budget)}</p></div>{isGift&&<div className="filter-group"><h3>Occasion</h3><select aria-label="Filter occasion" value={occasion} onChange={event=>setOccasion(event.target.value)}>{['All','Birthday','Anniversary','Thank you','For her','For him'].map(value=><option key={value}>{value}</option>)}</select></div>}<div className="filter-group"><h3>Sort by</h3><select aria-label="Sort products" value={sort} onChange={event=>setSort(event.target.value)}>{['Featured','Price: low to high','Price: high to low'].map(value=><option key={value}>{value}</option>)}</select></div><Button variant="link" size="sm" className="justify-start px-0" onClick={()=>{setType('All');setBudget(15000);setOccasion('All');setSort('Featured');}}>Reset filters</Button></aside>
 <section><div className="results-bar"><span>{sorted.length} sample {sorted.length===1?'product':'products'}</span><span className="flex items-center gap-1.5">{isGift&&<Gift size={13}/>}Prices in LKR</span></div>{sorted.length?<div className="product-grid">{sorted.map(product=><ProductCard key={product.id} product={product}/>)}</div>:<div className="empty-results"><Search/><h2>No matches just yet</h2><p className="mb-5 text-muted-foreground">Try a wider budget or a different category.</p><Button variant="outline" onClick={()=>{setType('All');setBudget(15000);setOccasion('All');}}>Reset filters</Button></div>}<p className="preview-note mt-7">Development samples only. Product prices, specifications, sellers and availability must be verified before the marketplace opens.</p></section></div></MarketplaceLayout>;
}
