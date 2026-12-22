import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Role } from "@shared/schema";

interface SessionData {
  isAuthenticated: boolean;
  role?: Role;
  /** Only sent when logged out: whether OWNER_PASSWORD is set on the server. */
  ownerLoginEnabled?: boolean;
}

export function useAdminAuth() {
  const { data, isLoading } = useQuery<SessionData>({
    queryKey: ["/api/admin/session"],
    refetchOnWindowFocus: true,
  });

  const loginMutation = useMutation({
    mutationFn: async ({ role, password }: { role: Role; password: string }) => {
      const res = await apiRequest("POST", "/api/admin/login", { role, password });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/session"] });
    },
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/admin/logout");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/session"] });
    },
  });

  return {
    isAuthenticated: data?.isAuthenticated ?? false,
    role: data?.role,
    ownerLoginEnabled: data?.ownerLoginEnabled ?? false,
    isLoading,
    login: loginMutation.mutateAsync,
    loginError: loginMutation.error,
    loginPending: loginMutation.isPending,
    logout: logoutMutation.mutateAsync,
    logoutPending: logoutMutation.isPending,
  };
}
