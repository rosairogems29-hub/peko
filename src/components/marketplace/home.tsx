import { useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowLeft, ShoppingBag, Gift, Sparkles, Send, Megaphone, Flame, Gem, Package, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import shopping from '@/assets/shopping.webp.asset.json';
import gifting from '@/assets/gifting.webp.asset.json';
import mascot from '@/assets/mascot.webp.asset.json';
import { products, type Product } from '@/lib/marketplace/catalogue';
import { MarketplaceLayout } from './layout';
import { ProductCard } from './product-card';
import { useMarketplace } from './store';
export function HomePage() {
 const {setPanel,setAiQuery}=useMarketplace();
 const [request,setRequest]=useState('');
 return <MarketplaceLayout>
  <div className="welcome-row"><p className="flex items-center gap-1.5"><MapPin size={12}/>Thoughtfully curated for Sri Lanka</p><span className="preview-label">PRIVATE PREVIEW · SAMPLE CATALOGUE</span></div>
  <section className="hero-grid" aria-label="Discover PEKOOC">
   <div className="shopping-hero"><img className="hero-image" src={shopping.url} alt="Ivory headphones, a portable speaker, perfume and an emerald gift box"/><div className="hero-copy"><p className="hero-eyebrow">THE PEKOOC EDIT</p><h1>Discover more.<br/><em>Find your favourite.</em></h1><p>Everyday essentials. Unexpected finds.<br/>A little something just for you.</p><Button asChild variant="hero" size="sm" className="h-9 px-4"><Link to="/shopping" search={{q:''}}>Explore shopping<ArrowRight/></Link></Button></div><div className="hero-dots" aria-hidden="true"><span/><span/><span/></div></div>
   <div className="gifting-hero"><img className="hero-image" src={gifting.url} alt="An ivory gift box with burgundy ribbon, roses and chocolates"/><div className="hero-copy"><p className="hero-eyebrow">MAKE IT MEANINGFUL</p><h2>Little gifts.<br/>Big feelings.</h2><p>For their special day.<br/>Or absolutely no reason.</p><Button asChild variant="gift" size="sm" className="h-9 px-4"><Link to="/gifts" search={{q:'',occasion:'All'}}>Discover gifts<ArrowRight/></Link></Button></div></div>
  </section>
  <section className="category-shortcuts" aria-label="Shop by marketplace">
   <Link to="/shopping" search={{q:''}} className="category-shortcut"><span className="category-symbol"><ShoppingBag/></span><div><h2>Shopping</h2><p>Everyday finds. Extraordinary choices.</p></div><ArrowRight/></Link>
   <Link to="/gifts" search={{q:'',occasion:'All'}} className="category-shortcut gifting"><span className="category-symbol"><Gift/></span><div><h2>Gifts</h2><p>Something special for someone special.</p></div><ArrowRight/></Link>
  </section>
  <section className="discovery-grid">
   <div className="ai-panel"><img src={mascot.url} alt="Friendly PEKOOC peacock assistant concept" className="ai-mascot"/><div className="ai-content"><div className="ai-title"><Sparkles className="size-4 text-primary"/><h2>Ask <span>PEKOOC AI</span></h2><span className="demo-pill">DEMO</span></div><p>A thoughtful starting point for your next perfect gift.</p><form className="ai-search" onSubmit={event=>{event.preventDefault();setAiQuery(request);setPanel('ai');}}><Sparkles size={15} className="text-primary"/><input aria-label="Ask for gift ideas" placeholder="A birthday gift for my mother under Rs. 10,000…" value={request} onChange={event=>setRequest(event.target.value)}/><Button type="submit" size="icon" className="h-7 w-9" title="Find gift ideas" aria-label="Find gift ideas"><Send/></Button></form></div></div>
   <div className="announcement-panel"><span className="announcement-icon"><Megaphone size={23}/></span><div><h3>A little news from PEKOOC</h3><p>A new shopping & gifting experience<br/>is taking shape. This is your first look.</p><Link to="/new-arrivals">Explore what’s new<ArrowRight size={12}/></Link></div></div>
  </section>
  <ProductCarousel title="Today’s discoveries" subtitle="A few favourites from our sample collection" items={products} icon="deals"/>
  <section><div className="section-heading"><div><h2><Gift/>Every occasion. Every kind of love.</h2><p>Find a thoughtful place to start.</p></div><Button asChild variant="link" size="sm"><Link to="/gifts" search={{q:'',occasion:'All'}}>All gifts<ArrowRight/></Link></Button></div><div className="gift-collections">{[{name:'Birthday wishes',occasion:'Birthday',image:products[2]?.image,caption:'Make their day'},{name:'Anniversary moments',occasion:'Anniversary',image:products[1]?.image,caption:'Celebrate your story'},{name:'A little thank you',occasion:'Thank you',image:products[2]?.image,caption:'Say it thoughtfully'},{name:'Just because',occasion:'All',image:products[4]?.image,caption:'No occasion needed'}].map(collection=><Link key={collection.name} to="/gifts" search={{q:'',occasion:collection.occasion}} className="occasion-card"><img src={collection.image} alt="" loading="lazy"/><div><h3>{collection.name}</h3><p>{collection.caption}</p></div><ArrowRight/></Link>)}</div></section>
  <ProductCarousel title="Fresh finds" subtitle="Something new to fall in love with" items={[...products].reverse()} icon="new"/>
  <section className="builder-section mt-7"><div><span className="text-xs font-medium text-primary">THE NEXT CHAPTER · COMING SOON</span><h2>One box. A whole lot of thought.</h2><p>Your favourite little things, beautifully brought together.</p></div><Button variant="outline" onClick={()=>setPanel('builder')}><Package/>Gift Box Builder<ArrowRight/></Button></section>
 </MarketplaceLayout>;
}
function ProductCarousel({title,subtitle,items,icon}:{title:string;subtitle:string;items:Product[];icon:'deals'|'new'}) {
 const scrollRef=useRef<HTMLDivElement>(null);
 const Icon=icon==='deals'?Flame:Gem;
 function scroll(direction:number) {const node=scrollRef.current;if(node)node.scrollBy({left:direction*node.clientWidth*.7,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
 return <section><div className="section-heading"><div><h2><Icon/>{title}</h2><p>{subtitle}</p></div><div className="heading-actions"><Button asChild variant="link" size="sm"><Link to={icon==='deals'?'/deals':'/new-arrivals'}>View all<ArrowRight/></Link></Button><Button variant="glass" size="icon" className="carousel-arrow size-7" aria-label={`Previous ${title}`} title="Scroll left" onClick={()=>scroll(-1)}><ArrowLeft/></Button><Button variant="glass" size="icon" className="carousel-arrow size-7" aria-label={`Next ${title}`} title="Scroll right" onClick={()=>scroll(1)}><ArrowRight/></Button></div></div><div className="product-carousel" ref={scrollRef}>{items.map(product=><ProductCard key={product.id} product={product}/>)}</div></section>;
}
