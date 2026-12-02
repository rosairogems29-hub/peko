import { createContext, useContext, useState, type ReactNode } from 'react';
import { products, type CartItem, type Product } from '@/lib/marketplace/catalogue';

type Panel = 'cart' | 'wishlist' | 'account' | 'notifications' | 'menu' | 'plus' | 'builder' | 'voice' | 'ai' | null;
type Store = {
 cart: CartItem[]; wishlist: string[]; panel: Panel; setPanel: (panel: Panel) => void;
 addToCart: (product: Product) => void; updateQuantity:(id:string,change:number)=>void;
 toggleWishlist:(id:string)=>void; aiQuery:string;setAiQuery:(query:string)=>void;
};
const StoreContext=createContext<Store | null>(null);
export function MarketplaceProvider({children}:{children:ReactNode}) {
 const [cart,setCart]=useState<CartItem[]>([]);
 const [wishlist,setWishlist]=useState<string[]>([]);
 const [panel,setPanel]=useState<Panel>(null);
 const [aiQuery,setAiQuery]=useState('');
 function addToCart(product:Product) {
  if (!products.some(item=>item.id===product.id)) return;
  setCart(previous=>{
   const existing=previous.find(item=>item.productId===product.id);
   return existing?previous.map(item=>item.productId===product.id?{...item,quantity:item.quantity+1}:item):[...previous,{productId:product.id,quantity:1}];
  });
 }
 function updateQuantity(id:string,change:number) {setCart(previous=>previous.map(item=>item.productId===id?{...item,quantity:item.quantity+change}:item).filter(item=>item.quantity>0));}
 function toggleWishlist(id:string) {setWishlist(previous=>previous.includes(id)?previous.filter(item=>item!==id):[...previous,id]);}
 return <StoreContext.Provider value={{cart,wishlist,panel,setPanel,addToCart,updateQuantity,toggleWishlist,aiQuery,setAiQuery}}>{children}</StoreContext.Provider>;
}
export function useMarketplace() {const store=useContext(StoreContext);if(!store)throw new Error('Marketplace provider is required');return store;}
