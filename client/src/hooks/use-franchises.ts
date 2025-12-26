import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertFranchise, type Franchise } from "@shared/routes";

interface FranchiseFilters {
  region?: string;
  name?: string;
  sortBy?: 'viewCount' | 'recent';
}

export function useFranchises(filters?: FranchiseFilters) {
  const queryParams = new URLSearchParams();
  if (filters?.region) queryParams.set('region', filters.region);
  if (filters?.name) queryParams.set('name', filters.name);
  if (filters?.sortBy) queryParams.set('sortBy', filters.sortBy);
  
  const queryString = queryParams.toString();
  const url = queryString ? `${api.franchises.list.path}?${queryString}` : api.franchises.list.path;

  return useQuery({
    queryKey: [api.franchises.list.path, filters],
    queryFn: async () => {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch franchises");
      return api.franchises.list.responses[200].parse(await res.json());
    },
  });
}

export function useFranchise(id: number | string | undefined) {
  return useQuery<Franchise>({
    queryKey: ["/api/franchises", id],
    queryFn: async () => {
      const res = await fetch(`/api/franchises/${id}`);
      if (!res.ok) throw new Error("Failed to fetch franchise");
      return res.json();
    },
    enabled: !!id,
  });
}

export function useCreateFranchise() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: InsertFranchise) => {
      const validated = api.franchises.create.input.parse(data);
      
      const res = await fetch(api.franchises.create.path, {
        method: api.franchises.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        if (res.status === 400) {
           const error = api.franchises.create.responses[400].parse(errorData);
           throw new Error(error.message);
        }
        throw new Error("Failed to create franchise");
      }
      
      return api.franchises.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.franchises.list.path] });
    },
  });
}

export function useIncrementViewCount() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(`/api/franchises/${id}/view`, {
        method: 'POST',
      });
      
      if (!res.ok) throw new Error("Failed to increment view count");
      return res.json() as Promise<{ viewCount: number }>;
    },
    onSuccess: (data, id) => {
      // Invalidate both the list and the specific detail query
      queryClient.invalidateQueries({ queryKey: [api.franchises.list.path] });
      queryClient.invalidateQueries({ queryKey: ["/api/franchises", id] });
    },
  });
}
