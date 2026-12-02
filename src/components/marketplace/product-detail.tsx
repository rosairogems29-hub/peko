import { Link } from '@tanstack/react-router';
import { ArrowLeft, ShoppingBag, Heart, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products, formatPrice } from '@/lib/marketplace/catalogue';
import { MarketplaceLayout } from './layout';
import { useMarketplace } from './store';
export function ProductDetailPage({productId}:{productId:string}) {
 const product=products.find(item=>item.id===productId);
 const {wishlist,toggleWishlist,addToCart,cart,setPanel}=useMarketplace();
 if(!product)return <MarketplaceLayout><div className="empty-results"><h1>Product not found</h1><Button asChild className="mt-5"><Link to="/shopping" search={{q:''}}>Explore the catalogue</Link></Button></div></MarketplaceLayout>;
 const added=cart.some(item=>item.productId===product.id);
 return <MarketplaceLayout><Link to="/shopping" search={{q:''}} className="mb-5 flex items-center gap-2 text-xs text-muted-foreground"><ArrowLeft size={14}/>Back to catalogue</Link><div className="product-detail"><img src={product.image} alt={product.name}/><div className="product-detail-copy"><span className="preview-label">DEVELOPMENT SAMPLE · UNVERIFIED AVAILABILITY</span><p className="mt-5 text-xs">{product.type} / {product.category}</p><h1>{product.name}</h1><p>{product.description}</p><div className="detail-price">{formatPrice(product.price)}<span className="ml-3 text-xs font-normal text-muted-foreground">Illustrative price · LKR</span></div><div className="detail-attributes">{product.occasions.map(value=><span key={value}>{value}</span>)}</div><div className="detail-controls"><Button size="lg" onClick={()=>addToCart(product)}>{added?<Check/>:<ShoppingBag/>}{added?'Add another to preview cart':'Add to preview cart'}</Button><Button variant="outline" size="icon" className="size-10" title="Save to wishlist" aria-label="Save product to wishlist" onClick={()=>toggleWishlist(product.id)}><Heart className={wishlist.includes(product.id)?'fill-primary text-primary':''}/></Button></div>{added&&<Button variant="link" className="mb-4 px-0" onClick={()=>setPanel('cart')}>View your shopping bag</Button>}<p className="preview-note">This item is not available for purchase. No seller, inventory, warranty or delivery commitment is verified. No payment is taken in this preview.</p></div></div></MarketplaceLayout>;
}
