import { Link } from '@tanstack/react-router';
import { Heart, Plus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatPrice, type Product } from '@/lib/marketplace/catalogue';
import { useMarketplace } from './store';
export function ProductCard({product}:{product:Product}) {
 const {wishlist,toggleWishlist,addToCart,cart}=useMarketplace();
 const saved=wishlist.includes(product.id);
 const added=cart.some(item=>item.productId===product.id);
 return <article className="product-card">
  <div className="product-visual">
   <Link to="/product/$productId" params={{productId:product.id}} aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" /></Link>
   <span className="product-tag">{product.tag}</span>
   <Button variant="glass" size="icon" className="product-heart size-7" aria-label={`${saved?'Remove':'Save'} ${product.name} ${saved?'from':'to'} wishlist`} title={saved?'Remove from wishlist':'Save to wishlist'} onClick={()=>toggleWishlist(product.id)}><Heart className={saved?'fill-primary text-primary':''}/></Button>
  </div>
  <div className="product-info">
   <p className="product-type">{product.type}</p>
   <Link to="/product/$productId" params={{productId:product.id}} className="product-name">{product.name}</Link>
   <div className="product-bottom"><span className="product-price">{formatPrice(product.price)}</span><Button variant="secondary" size="icon" className="size-7" title="Add to preview cart" aria-label={`Add ${product.name} to cart`} onClick={()=>addToCart(product)}>{added?<Check/>:<Plus/>}</Button></div>
  </div>
 </article>;
}
