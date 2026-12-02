import { useState, type ReactNode } from 'react';
import { Link, useNavigate, useRouterState } from '@tanstack/react-router';
import { Search, Sparkles, Mic, UserRound, Bell, ShoppingCart, Menu, Grid2X2, ChevronDown, ShoppingBag, Gift, Flame, Gem, Zap, Crown, Heart, MapPin, ArrowRight, Plus, Minus, Trash2, Package, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import logo from '@/assets/pekooc-logo-original.png';
import mascot from '@/assets/mascot.webp.asset.json';
import { cartTotal, filterProducts, formatPrice, products } from '@/lib/marketplace/catalogue';
import { useMarketplace } from './store';
import { ProductCard } from './product-card';

export function MarketplaceLayout({children}:{children:ReactNode}) {
 const {cart,setPanel,aiQuery,setAiQuery}=useMarketplace();
 const [query,setQuery]=useState('');
 const [categoriesOpen,setCategoriesOpen]=useState(false);
 const navigate=useNavigate();
 const path=useRouterState({select:state=>state.location.pathname});
 function search(event:React.FormEvent) {event.preventDefault();void navigate({to:'/shopping',search:{q:query}});}
 return <>
  <header className="site-header"><div className="header-inner">
   <Link to="/" aria-label="PEKOOC home"><img src={logo} alt="PEKOOC" className="brand-logo"/></Link>
   <form className="search-shell" onSubmit={search}><Search className="size-18px shrink-0" size={18}/><input aria-label="Search products" placeholder="Search anything you need…" value={query} onChange={event=>setQuery(event.target.value)}/><Button variant="ghost" size="icon" className="size-8 shrink-0 text-primary" type="button" aria-label="Ask PEKOOC AI" title="Ask PEKOOC AI" onClick={()=>{setAiQuery(query);setPanel('ai');}}><Sparkles/></Button><span className="search-divider"/><Button variant="ghost" size="icon" className="size-8 shrink-0" type="button" aria-label="Voice search" title="Voice search" onClick={()=>setPanel('voice')}><Mic/></Button><Button type="submit" size="icon" className="h-8 w-11 shrink-0" title="Search" aria-label="Search"><Search/></Button></form>
   <div className="header-actions">
    <Button variant="header" size="icon" className="desktop-only" title="Wishlist" aria-label="Open wishlist" onClick={()=>setPanel('wishlist')}><Heart/></Button>
    <Button variant="header" size="icon" className="desktop-only" title="Notifications" aria-label="Notifications" onClick={()=>setPanel('notifications')}><Bell/></Button>
    <Button variant="header" size="icon" title="Account" aria-label="Account" onClick={()=>setPanel('account')}><UserRound/></Button>
    <Button variant="header" size="icon" className="relative cart-action" title="Shopping cart" aria-label="Open cart" onClick={()=>setPanel('cart')}><ShoppingCart/>{cart.length>0&&<span className="cart-count">{cart.reduce((total,item)=>total+item.quantity,0)}</span>}</Button>
    <Button variant="header" size="icon" title="Menu" aria-label="Open menu" onClick={()=>setPanel('menu')}><Menu/></Button>
   </div>
  </div></header>
  <nav className="main-nav" aria-label="Main navigation"><div className="nav-inner">
   <div className="relative"><Button variant="secondary" size="sm" className="h-9 gap-2 px-4" aria-expanded={categoriesOpen} onClick={()=>setCategoriesOpen(!categoriesOpen)}><Grid2X2/>All Categories<ChevronDown/></Button>{categoriesOpen&&<div className="absolute left-0 top-11 z-30 w-44 rounded-md border bg-card p-2 text-foreground shadow-lg"><Link to="/shopping" search={{q:''}} onClick={()=>setCategoriesOpen(false)} className="nav-link"><ShoppingBag/>Shopping</Link><Link to="/gifts" search={{q:'',occasion:'All'}} onClick={()=>setCategoriesOpen(false)} className="nav-link"><Gift/>Gifts</Link></div>}</div>
   <Link to="/shopping" search={{q:''}} className={`nav-link ${path==='/shopping'?'active':''}`}><ShoppingBag/>Shopping</Link>
   <Link to="/gifts" search={{q:'',occasion:'All'}} className={`nav-link gift-nav ${path==='/gifts'?'active':''}`}><Gift/>Gifts</Link>
   <Link to="/deals" className={`nav-link ${path==='/deals'?'active':''}`}><Flame/>Deals</Link>
   <Link to="/new-arrivals" className={`nav-link desktop-only ${path==='/new-arrivals'?'active':''}`}><Gem/>New Arrivals</Link>
   <span className="nav-spacer"/>
   <Link to="/deals" className="nav-link desktop-only"><Zap className="text-gold"/>Flash Deals</Link>
   <Button variant="header" size="sm" className="desktop-only" onClick={()=>setPanel('plus')}><Crown className="text-gold"/>PEKOOC Plus</Button>
  </div></nav>
  <main className="marketplace"><div className="content-width">{children}</div><footer className="site-footer"><div className="footer-inner"><div><Link to="/" className="footer-brand">PEKOOC</Link><p>Less Searching. Better Decisions. Faster Shopping.</p></div><div className="footer-meta"><span className="flex items-center gap-1.5"><MapPin size={13}/>Sri Lanka · LKR</span><span>Private marketplace preview</span><span>© 2026 PEKOOC</span></div></div></footer></main>
  <MarketplacePanels key={aiQuery?'with-query':'without-query'}/>
 </>;
}
function MarketplacePanels() {
 const {cart,wishlist,panel,setPanel,updateQuantity,aiQuery,setAiQuery}=useMarketplace();
 const [request,setRequest]=useState(aiQuery);
 const [submitted,setSubmitted]=useState(aiQuery);
 const total=cartTotal(cart,products);
 const recommendations=filterProducts(products,submitted);
 const titles={cart:'Your shopping bag',wishlist:'Your saved favourites',account:'Your PEKOOC account',notifications:'PEKOOC updates',menu:'Explore PEKOOC',plus:'PEKOOC Plus',builder:'A gift, made personal',voice:'Voice search',ai:'Ask PEKOOC AI'};
 return <Dialog open={panel!==null} onOpenChange={open=>{if(!open)setPanel(null);}}><DialogContent className={`dialog-scroll ${panel==='ai'?'max-w-3xl':''}`}><DialogTitle>{panel?titles[panel]:''}</DialogTitle><DialogDescription>{panel==='cart'?'Your selections for this private preview.':panel==='ai'?'Demo · Catalogue matching, not a connected AI model.':panel==='wishlist'?'A little inspiration for later.':'PEKOOC marketplace preview'}</DialogDescription>
  {panel==='cart'&&<>{cart.length===0?<div className="empty-results"><ShoppingBag/><h3>Your bag is waiting for something lovely.</h3><Button className="mt-5" onClick={()=>setPanel(null)}>Keep exploring<ArrowRight/></Button></div>:<><div>{cart.map(item=>{const product=products.find(value=>value.id===item.productId);if(!product)return null;return <div className="cart-row" key={item.productId}><img src={product.image} alt={product.name}/><div className="min-w-0 flex-1"><h3>{product.name}</h3><p>{formatPrice(product.price)}</p></div><div className="flex items-center gap-1"><Button variant="ghost" size="icon" className="size-7" aria-label={`Decrease ${product.name} quantity`} onClick={()=>updateQuantity(product.id,-1)}><Minus/></Button><span className="w-4 text-center text-xs">{item.quantity}</span><Button variant="ghost" size="icon" className="size-7" aria-label={`Increase ${product.name} quantity`} onClick={()=>updateQuantity(product.id,1)}><Plus/></Button><Button variant="ghost" size="icon" className="size-7" aria-label={`Remove ${product.name}`} onClick={()=>updateQuantity(product.id,-item.quantity)}><Trash2/></Button></div></div>;})}</div><div className="cart-total"><span>Subtotal</span><span>{formatPrice(total)}</span></div><p className="preview-note">Sample products only. No order or payment will be taken. Wrapping and delivery are not added. Your selections last for this preview session.</p><Button variant="outline" onClick={()=>setPanel(null)}>Continue shopping<ArrowRight/></Button></>}</>}
  {panel==='wishlist'&&<>{wishlist.length===0?<div className="empty-results"><Heart/><h3>No favourites just yet.</h3><p className="text-muted-foreground">Your saved sample products will appear here.</p></div>:<div className="grid grid-cols-2 gap-4">{products.filter(product=>wishlist.includes(product.id)).map(product=><ProductCard key={product.id} product={product}/>)}</div>}</>}
  {panel==='menu'&&<div className="grid gap-2">{[{to:'/shopping' as const,label:'Shopping',Icon:ShoppingBag},{to:'/gifts' as const,label:'Gifts',Icon:Gift},{to:'/deals' as const,label:'Deals',Icon:Flame},{to:'/new-arrivals' as const,label:'New Arrivals',Icon:Gem}].map(item=><Button asChild variant="outline" className="justify-start" key={item.label}><Link to={item.to} onClick={()=>setPanel(null)}><item.Icon/>{item.label}<ArrowRight className="ml-auto"/></Link></Button>)}<Button variant="ghost" className="justify-start" onClick={()=>setPanel('wishlist')}><Heart/>Wishlist</Button><Button variant="ghost" className="justify-start" onClick={()=>setPanel('plus')}><Crown/>PEKOOC Plus</Button></div>}
  {panel==='account'&&<div className="space-y-5"><UserRound className="size-10 text-primary"/><p className="leading-7 text-muted-foreground">Customer accounts are part of the next marketplace phase. Sign-in, saved addresses and order history are not connected in this preview.</p><p className="preview-note"><ShieldCheck className="mb-2"/>No personal information is collected by this account preview.</p></div>}
  {panel==='notifications'&&<div className="space-y-4"><p className="font-medium">A new way to shop. A more thoughtful way to gift.</p><p className="leading-7 text-muted-foreground">PEKOOC is taking shape. You’re exploring a private development preview, with sample products and no real orders.</p></div>}
  {panel==='plus'&&<div className="space-y-4"><Crown className="size-10 text-primary"/><p className="leading-7 text-muted-foreground">PEKOOC Plus is planned for a future release. Membership benefits and pricing have not been announced. No subscription is available yet.</p></div>}
  {panel==='builder'&&<div className="space-y-4"><Package className="size-10 text-gift-foreground"/><p className="leading-7 text-muted-foreground">Personalized gift boxes are the next gifting module: selected products, wrapping, a greeting card and recipient details in one thoughtful experience.</p><p className="preview-note">Not available for orders yet. Pricing and cross-seller delivery arrangements must be confirmed before checkout opens.</p><Button asChild><Link to="/gifts" search={{q:'',occasion:'All'}} onClick={()=>setPanel(null)}>Explore gift samples<ArrowRight/></Link></Button></div>}
  {panel==='voice'&&<div className="space-y-4"><Mic className="size-10 text-primary"/><p className="leading-7 text-muted-foreground">Voice search isn’t connected yet. You can search for products or describe a gift in the search bar.</p><Button onClick={()=>setPanel(null)}>Back to shopping</Button></div>}
  {panel==='ai'&&<><div className="flex items-center gap-4"><img src={mascot.url} alt="PEKOOC peacock assistant concept" className="size-20 rounded-md object-cover"/><p className="text-sm leading-6 text-muted-foreground">What do you have in mind?<br/>A birthday, a thank-you, or just because.</p></div><form className="ai-search border p-2" onSubmit={event=>{event.preventDefault();setSubmitted(request);setAiQuery(request);}}><Sparkles className="text-primary" size={18}/><input aria-label="Gift request" placeholder="A birthday gift for my mother under Rs. 10,000" value={request} onChange={event=>setRequest(event.target.value)}/><Button type="submit" size="icon" title="Find matching samples" aria-label="Find matching samples"><ArrowRight/></Button></form><div className="flex flex-wrap gap-2">{['Birthday gift under Rs. 10,000','Anniversary gift for my wife','Thank you gift'].map(prompt=><Button variant="secondary" size="sm" className="h-auto whitespace-normal py-2 text-left" key={prompt} onClick={()=>{setRequest(prompt);setSubmitted(prompt);}}>{prompt}</Button>)}</div>{submitted&&<><p className="text-xs text-muted-foreground">{recommendations.length?`${recommendations.length} sample matches for your request. Prices are illustrative; availability is unverified.`:'No sample matches. Try a different occasion, product or budget.'}</p><div className="grid grid-cols-2 gap-3 sm:grid-cols-3">{recommendations.map(product=><ProductCard key={product.id} product={product}/>)}</div></>}<p className="preview-note">This demo matches words and budgets against the sample catalogue. A live AI model is not connected, and it cannot verify inventory or delivery.</p></>}
 </DialogContent></Dialog>;
}
