import { createFileRoute } from '@tanstack/react-router';
import { BrowsePage } from '@/components/marketplace/browse';
import { pageHead } from '@/lib/marketplace/metadata';
export const Route=createFileRoute('/deals')({head:()=>pageHead('Today’s Discoveries','Explore the PEKOOC deals preview. Genuine promotions will be available after approved sellers and verified listings are ready.'),component:()=> <BrowsePage mode="deals"/>});
