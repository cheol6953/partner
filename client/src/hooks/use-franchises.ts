import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type InsertFranchise } from "@shared/routes";

export function useFranchises() {
  return useQuery({
    queryKey: [api.franchises.list.path],
    queryFn: async () => {
      const res = await fetch(api.franchises.list.path);
      if (!res.ok) throw new Error("Failed to fetch franchises");
      return api.franchises.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateFranchise() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: InsertFranchise) => {
      // Validate data against schema before sending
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
