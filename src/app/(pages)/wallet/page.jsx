// ✅ Server Component — prefetch data on server
import { HydrationBoundary, QueryClient, dehydrate } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { fetchDashboard } from './useWalletLogic';
import WalletClient from "./WalletClient";

export default async function WalletPage() {
  // ✅ Prefetch data on server for instant loading
  const queryClient = new QueryClient();
  
  await queryClient.prefetchQuery({
    queryKey: queryKeys.dashboard,
    queryFn: fetchDashboard,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <WalletClient />
    </HydrationBoundary>
  );
}
