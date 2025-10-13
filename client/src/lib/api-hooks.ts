import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "./queryClient";
import type {
  User,
  Category,
  Product,
  Address,
  CartItem,
  Order,
  Subscription,
} from "@shared/schema";

// Auth hooks
export function useSendOtp() {
  return useMutation({
    mutationFn: async (phone: string) => {
      const res = await apiRequest("POST", "/api/auth/send-otp", { phone });
      return res.json();
    },
  });
}

export function useVerifyOtp() {
  return useMutation({
    mutationFn: async ({ phone, otp }: { phone: string; otp: string }) => {
      const res = await apiRequest("POST", "/api/auth/verify-otp", { phone, otp });
      return res.json();
    },
  });
}

// User hooks
export function useUser(userId: string | null) {
  return useQuery<User>({
    queryKey: ["/api/users", userId],
    enabled: !!userId,
  });
}

export function useUpdateUser(userId: string) {
  return useMutation({
    mutationFn: async (data: Partial<User>) => {
      return apiRequest("PATCH", `/api/users/${userId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/users", userId] });
    },
  });
}

// Category hooks
export function useCategories() {
  return useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });
}

// Product hooks
export function useProducts(params?: { categoryId?: string; popular?: boolean }) {
  const queryParams = new URLSearchParams();
  if (params?.categoryId) queryParams.set("categoryId", params.categoryId);
  if (params?.popular) queryParams.set("popular", "true");
  
  const queryString = queryParams.toString();
  const url = queryString ? `/api/products?${queryString}` : "/api/products";

  return useQuery<Product[]>({
    queryKey: ["/api/products", params],
    queryFn: async () => {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch products");
      return res.json();
    },
  });
}

export function useProduct(productId: string | null) {
  return useQuery<Product>({
    queryKey: ["/api/products", productId],
    enabled: !!productId,
  });
}

// Address hooks
export function useAddresses(userId: string | null) {
  return useQuery<Address[]>({
    queryKey: ["/api/addresses", userId],
    queryFn: async () => {
      if (!userId) return [];
      const res = await fetch(`/api/addresses?userId=${userId}`);
      if (!res.ok) throw new Error("Failed to fetch addresses");
      return res.json();
    },
    enabled: !!userId,
  });
}

export function useCreateAddress() {
  return useMutation({
    mutationFn: async (data: any) => {
      return apiRequest("POST", "/api/addresses", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/addresses"] });
    },
  });
}

export function useUpdateAddress(addressId: string) {
  return useMutation({
    mutationFn: async (data: Partial<Address>) => {
      return apiRequest("PATCH", `/api/addresses/${addressId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/addresses"] });
    },
  });
}

export function useDeleteAddress() {
  return useMutation({
    mutationFn: async (addressId: string) => {
      return apiRequest("DELETE", `/api/addresses/${addressId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/addresses"] });
    },
  });
}

// Cart hooks
export function useCart(userId: string | null) {
  return useQuery<(CartItem & { product?: Product })[]>({
    queryKey: ["/api/cart", userId],
    queryFn: async () => {
      if (!userId) return [];
      const res = await fetch(`/api/cart?userId=${userId}`);
      if (!res.ok) throw new Error("Failed to fetch cart");
      return res.json();
    },
    enabled: !!userId,
  });
}

export function useAddToCart() {
  return useMutation({
    mutationFn: async (data: { userId: string; productId: string; quantity: number }) => {
      return apiRequest("POST", "/api/cart", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });
}

export function useUpdateCartItem() {
  return useMutation({
    mutationFn: async ({ id, quantity }: { id: string; quantity: number }) => {
      return apiRequest("PATCH", `/api/cart/${id}`, { quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });
}

export function useRemoveFromCart() {
  return useMutation({
    mutationFn: async (cartItemId: string) => {
      return apiRequest("DELETE", `/api/cart/${cartItemId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });
}

// Order hooks
export function useOrders(userId: string | null) {
  return useQuery<(Order & { items?: any[] })[]>({
    queryKey: ["/api/orders", userId],
    queryFn: async () => {
      if (!userId) return [];
      const res = await fetch(`/api/orders?userId=${userId}`);
      if (!res.ok) throw new Error("Failed to fetch orders");
      return res.json();
    },
    enabled: !!userId,
  });
}

export function useOrder(orderId: string | null) {
  return useQuery<Order & { items?: any[] }>({
    queryKey: ["/api/orders", orderId],
    enabled: !!orderId,
  });
}

export function useCreateOrder() {
  return useMutation({
    mutationFn: async (data: any) => {
      return apiRequest("POST", "/api/orders", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
    },
  });
}

export function useUpdateOrderStatus(orderId: string) {
  return useMutation({
    mutationFn: async (status: string) => {
      return apiRequest("PATCH", `/api/orders/${orderId}/status`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
    },
  });
}

// Subscription hooks
export function useSubscriptions(userId: string | null) {
  return useQuery<(Subscription & { product?: Product; address?: Address })[]>({
    queryKey: ["/api/subscriptions", userId],
    queryFn: async () => {
      if (!userId) return [];
      const res = await fetch(`/api/subscriptions?userId=${userId}`);
      if (!res.ok) throw new Error("Failed to fetch subscriptions");
      return res.json();
    },
    enabled: !!userId,
  });
}

export function useCreateSubscription() {
  return useMutation({
    mutationFn: async (data: any) => {
      return apiRequest("POST", "/api/subscriptions", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/subscriptions"] });
    },
  });
}

export function useUpdateSubscription(subscriptionId: string) {
  return useMutation({
    mutationFn: async (data: Partial<Subscription>) => {
      return apiRequest("PATCH", `/api/subscriptions/${subscriptionId}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/subscriptions"] });
    },
  });
}

export function useDeleteSubscription() {
  return useMutation({
    mutationFn: async (subscriptionId: string) => {
      return apiRequest("DELETE", `/api/subscriptions/${subscriptionId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/subscriptions"] });
    },
  });
}
