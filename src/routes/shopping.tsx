import { createFileRoute } from '@tanstack/react-router';
import { BrowsePage } from '@/components/marketplace/browse';
import { pageHead } from '@/lib/marketplace/metadata';
export const Route=createFileRoute('/shopping')({validateSearch:(search:Record<string,unknown>)=>({q:typeof search['q']==='string'?search['q']:''}),head:()=>pageHead('Shopping','Explore everyday essentials, electronics, beauty and accessories in PEKOOC’s private catalogue preview.'),component:Shopping});
function Shopping(){const {q}=Route.useSearch();return <BrowsePage key={q} mode="shopping" q={q}/>;}
