// FILE: app/dashboard/advance/useAdvanceLogic.js
"use client";

import { useState, useMemo, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/lib/queryKeys";

// Fetch function - can be reused for prefetching
const fetchUsers = async () => {
  const res = await fetch("/data/users.json");
  if (!res.ok) throw new Error("فشل في تحميل المستخدمين");
  return res.json();
};

export function useAdvanceLogic() {
  const [filter, setFilter] = useState("active");

  const { data: users = [], isLoading, error } = useQuery({
    queryKey: queryKeys.users,
    queryFn: fetchUsers,
    staleTime: 5 * 60 * 1000, // ✅ 5 minutes cache
    cacheTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: false,
  });

  // ✅ Memoize filtered arrays to prevent recalculation on every render
  const connectedActive = useMemo(
    () => users.filter((u) => u.status === "online" && u.isActive),
    [users]
  );
  
  const connectedInactive = useMemo(
    () => users.filter((u) => u.status === "online" && !u.isActive),
    [users]
  );
  
  const disconnected = useMemo(
    () => users.filter((u) => u.status === "offline"),
    [users]
  );
  
  const favorites = useMemo(
    () => users.filter((u) => u.isFavorite),
    [users]
  );

  // ✅ Memoize getFiltered function
  const getFiltered = useCallback(() => {
    switch (filter) {
      case "active":
        return connectedActive;
      case "inactive":
        return connectedInactive;
      case "offline":
        return disconnected;
      case "favorite":
        return favorites;
      default:
        return [];
    }
  }, [filter, connectedActive, connectedInactive, disconnected, favorites]);

  return {
    filter,
    setFilter,
    isLoading,
    error,
    connectedActive,
    connectedInactive,
    disconnected,
    favorites,
    getFiltered,
  };
}

// Export for prefetching
export { fetchUsers };
