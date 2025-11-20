// FILE: app/dashboard/advance/page.jsx
import { HydrationBoundary, QueryClient, dehydrate } from '@tanstack/react-query';
import { queryKeys } from '@/lib/queryKeys';
import { fetchUsers } from './useAdvanceLogic';
import AdvanceClient from "./AdvanceClient";

export default async function Advance() {
  // ✅ Prefetch data on server for instant loading
  const queryClient = new QueryClient();
  
  await queryClient.prefetchQuery({
    queryKey: queryKeys.users,
    queryFn: fetchUsers,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <AdvanceClient />
    </HydrationBoundary>
  );
}
