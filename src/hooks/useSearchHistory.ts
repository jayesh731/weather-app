import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocalStorage } from "./useLocalStorage";

interface SearchHistoryItem {
  id: string;
  query: string;
  lat: number;
  lon: number;
  name: string;
  country: string;
  state?: string;
  searchedAt: number;
}

export function useSearchHistory() {
  const [searchHistory, setSearchHistory] = useLocalStorage<
    SearchHistoryItem[]
  >("search-history", []);

  const queryClient = useQueryClient();

  const historyQuery = useQuery({
    queryKey: ["search-history"],
    queryFn: () => searchHistory,
    initialData: searchHistory,
  });

  const addToHistory = useMutation({
    mutationFn: async (search: Omit<SearchHistoryItem, "id" | "searchedAt">) => {
      const newSearch: SearchHistoryItem = {
        ...search,
        id: crypto.randomUUID(),
        searchedAt: Date.now(),
      };

      const filterHistory = searchHistory.filter(
        (item) => !(item.lat === search.lat && item.lon === search.lon)
      );

      const newHistory = [newSearch, ...filterHistory].slice(0, 10); // Keep only latest 10 searches
      setSearchHistory(newHistory);
      return newHistory;
    },
    onSuccess: (newHistory) => {
      queryClient.setQueryData(["search-history"], newHistory);
    },
  });

  const clearHistory = useMutation({
    mutationFn: async () => {
      setSearchHistory([]);
    },
    onSuccess: () => {
      queryClient.setQueryData(["search-history"], []);
    },
  });
  return {
    history: historyQuery.data ?? [],
    addToHistory,
    clearHistory,
  };
}
