import { useQuery, useMutation } from "@tanstack/react-query";
import { api } from "./client";

export function useCommodities() {
  return useQuery({
    queryKey: ["commodities"],
    queryFn: () => api.commodities(),
    staleTime: 1000 * 60 * 30,
  });
}

export function useDashboard(commodity?: string, state?: string) {
  return useQuery({
    queryKey: ["dashboard", commodity, state],
    queryFn: () => api.dashboard(commodity, state),
    staleTime: 1000 * 60 * 5,
    retry: false,
  });
}

export function useMarkets(commodity: string, state?: string, q?: string) {
  return useQuery({
    queryKey: ["markets", commodity, state, q],
    queryFn: () => api.markets(commodity, state, q),
    enabled: !!commodity,
    staleTime: 1000 * 60 * 5,
  });
}

export function useForecast(commodity: string, market: string, state: string) {
  return useQuery({
    queryKey: ["forecast", commodity, market, state],
    queryFn: () => api.forecast(commodity, market, state),
    enabled: !!commodity && !!market && !!state,
    staleTime: 1000 * 60 * 10,
    retry: false,
  });
}

export function useRisk(commodity: string, market?: string, state?: string) {
  return useQuery({
    queryKey: ["risk", commodity, market, state],
    queryFn: () => api.risk(commodity, market, state),
    enabled: !!commodity && !!market && !!state,
    staleTime: 1000 * 60 * 5,
    retry: false,
  });
}

export function useReports() {
  return useQuery({
    queryKey: ["reports"],
    queryFn: () => api.reports(),
    staleTime: 1000 * 60 * 30,
  });
}

export function useHealth() {
  return useQuery({
    queryKey: ["health"],
    queryFn: () => api.health(),
    staleTime: 1000 * 60 * 2,
    retry: false,
  });
}

export function useDataQuality() {
  return useQuery({
    queryKey: ["data-quality"],
    queryFn: () => api.dataQuality(),
    staleTime: 1000 * 60 * 5,
    retry: false,
  });
}

export function useAdvisor() {
  return useMutation({
    mutationFn: (payload: { message: string; commodity?: string; state?: string }) =>
      api.advisor(payload.message, payload.commodity, payload.state),
  });
}
