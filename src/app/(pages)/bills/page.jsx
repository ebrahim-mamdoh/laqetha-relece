// page.jsx (Server Component)
import { HydrationBoundary, QueryClient, dehydrate } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { fetchBills } from './useBillsLogic';
import BillsClient from "./BillsClient";

export default async function BillsPage() {
  // ✅ Prefetch data on server for instant loading
  const queryClient = new QueryClient();
  
  await queryClient.prefetchQuery({
    queryKey: queryKeys.bills,
    queryFn: fetchBills,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <BillsClient />
    </HydrationBoundary>
  );
}
