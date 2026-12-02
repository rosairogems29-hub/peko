import { createFileRoute } from '@tanstack/react-router';
import { BrowsePage } from '@/components/marketplace/browse';
import { pageHead } from '@/lib/marketplace/metadata';
export const Route=createFileRoute('/gifts')({validateSearch:(search:Record<string,unknown>)=>({q:typeof search['q']==='string'?search['q']:'',occasion:typeof search['occasion']==='string'?search['occasion']:'All'}),head:()=>pageHead('Gifts That Mean More','Discover thoughtful gift ideas for birthdays, anniversaries and everyday moments. Explore PEKOOC’s gift marketplace preview.'),component:Gifts});
function Gifts(){const {q,occasion}=Route.useSearch();return <BrowsePage key={`${q}-${occasion}`} mode="gifts" q={q} initialOccasion={occasion}/>;}
