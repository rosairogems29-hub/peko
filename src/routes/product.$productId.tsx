import { createFileRoute } from '@tanstack/react-router';
import { ProductDetailPage } from '@/components/marketplace/product-detail';
import { products } from '@/lib/marketplace/catalogue';
import { pageHead } from '@/lib/marketplace/metadata';
export const Route=createFileRoute('/product/$productId')({head:({params})=>{const product=products.find(item=>item.id===params.productId);return pageHead(product?.name??'Product Not Found',product?.description??'Explore thoughtful shopping and gift ideas in the PEKOOC catalogue.');},component:ProductPage});
function ProductPage(){const {productId}=Route.useParams();return <ProductDetailPage productId={productId}/>;}
