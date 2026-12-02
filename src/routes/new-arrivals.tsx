import { createFileRoute } from '@tanstack/react-router';
import { BrowsePage } from '@/components/marketplace/browse';
import { pageHead } from '@/lib/marketplace/metadata';
export const Route=createFileRoute('/new-arrivals')({head:()=>pageHead('Fresh Finds & New Arrivals','Discover fresh shopping and gifting ideas in PEKOOC’s new arrivals catalogue preview.'),component:()=> <BrowsePage mode="new"/>});
