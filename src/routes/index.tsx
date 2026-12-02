import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/components/marketplace/home';
import { pageHead } from '@/lib/marketplace/metadata';
export const Route=createFileRoute('/')({head:()=>pageHead('Shopping & Meaningful Gifting','Discover PEKOOC, Sri Lanka’s thoughtful shopping and gifting marketplace. Less searching. Better decisions. Faster shopping.'),component:HomePage});
