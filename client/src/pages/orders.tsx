import { useState } from "react";
import { Link } from "wouter";
import { Package, Clock, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { useOrders } from "@/lib/api-hooks";
import { useAuth } from "@/lib/auth-context";

const statusConfig = {
  pending: {
    label: "Pending",
    color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
    icon: Clock,
  },
  confirmed: {
    label: "Confirmed",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    icon: CheckCircle,
  },
  out_for_delivery: {
    label: "Out for Delivery",
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    icon: Package,
  },
  delivered: {
    label: "Delivered",
    color: "bg-success/20 text-success-foreground",
    icon: CheckCircle,
  },
  cancelled: {
    label: "Cancelled",
    color: "bg-destructive/20 text-destructive-foreground",
    icon: XCircle,
  },
};

export default function Orders() {
  const { user } = useAuth();
  const [filter, setFilter] = useState<string>("all");
  const { data: orders, isLoading } = useOrders(user?.id || null);

  const filteredOrders = filter === "all" 
    ? orders 
    : orders?.filter(order => order.status === filter);

  if (isLoading) {
    return (
      <div className="pb-20 p-4">
        <Skeleton className="h-8 w-32 mb-4" />
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border">
        <div className="p-4">
          <h1 className="text-xl font-semibold">My Orders</h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="p-4">
        <Tabs value={filter} onValueChange={setFilter} className="w-full">
          <TabsList className="w-full grid grid-cols-3">
            <TabsTrigger value="all" data-testid="tab-all">All</TabsTrigger>
            <TabsTrigger value="pending" data-testid="tab-pending">Pending</TabsTrigger>
            <TabsTrigger value="delivered" data-testid="tab-delivered">Delivered</TabsTrigger>
          </TabsList>

          <TabsContent value={filter} className="mt-4">
            {!filteredOrders || filteredOrders.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                  <Package className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">No orders found</h3>
                <p className="text-muted-foreground mb-4">Start shopping to see your orders here</p>
                <Link href="/products">
                  <Button data-testid="button-browse-products">Browse Products</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredOrders.map((order) => {
                  const config = statusConfig[order.status as keyof typeof statusConfig];
                  const StatusIcon = config.icon;

                  return (
                    <Link key={order.id} href={`/order/${order.id}`}>
                      <Card className="hover-elevate active-elevate-2 cursor-pointer">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="font-semibold" data-testid={`text-order-id-${order.id}`}>
                                {order.id}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                {order.deliveryDate ? new Date(order.deliveryDate).toLocaleDateString('en-IN', {
                                  day: 'numeric',
                                  month: 'short',
                                  year: 'numeric'
                                }) : 'N/A'}
                              </p>
                            </div>
                            <Badge className={config.color} data-testid={`badge-status-${order.id}`}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {config.label}
                            </Badge>
                          </div>

                          <div className="space-y-1 mb-3">
                            {order.items?.map((item, index) => (
                              <p key={index} className="text-sm text-muted-foreground">
                                {item.product?.name} x {item.quantity}
                              </p>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-border">
                            <p className="text-sm text-muted-foreground">Total Amount</p>
                            <p className="font-bold" data-testid={`text-amount-${order.id}`}>
                              ₹{parseFloat(order.totalAmount).toFixed(0)}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
