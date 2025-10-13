import { Link } from "wouter";
import { Calendar, Pause, Play, Trash2, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useSubscriptions, useUpdateSubscription, useDeleteSubscription } from "@/lib/api-hooks";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";

export default function Subscriptions() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { data: subscriptions, isLoading } = useSubscriptions(user?.id || null);
  const deleteSubscription = useDeleteSubscription();

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === "active" ? "paused" : "active";
    try {
      // Use the update mutation with the subscription id
      const updateMutation = useUpdateSubscription(id);
      await updateMutation.mutateAsync({ status: newStatus });
      toast({
        title: newStatus === "active" ? "Resumed" : "Paused",
        description: `Subscription ${newStatus === "active" ? "resumed" : "paused"} successfully`,
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update subscription",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteSubscription.mutateAsync(id);
      toast({
        title: "Cancelled",
        description: "Subscription cancelled successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to cancel subscription",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="pb-20 p-4">
        <Skeleton className="h-8 w-48 mb-4" />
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
        <div className="p-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">My Subscriptions</h1>
          <Link href="/products">
            <Button size="sm" data-testid="button-add-subscription">
              <Plus className="w-4 h-4 mr-1" />
              Add New
            </Button>
          </Link>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {!subscriptions || subscriptions.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
              <Calendar className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No active subscriptions</h3>
            <p className="text-muted-foreground mb-4">Subscribe to products for regular delivery</p>
            <Link href="/products">
              <Button data-testid="button-browse-products">Browse Products</Button>
            </Link>
          </div>
        ) : (
          subscriptions.map((subscription) => {
            const SubscriptionRow = () => {
              const updateSubscription = useUpdateSubscription(subscription.id);
              
              return (
                <Card key={subscription.id} className="hover-elevate">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                        <div className="w-16 h-16 bg-secondary/20 rounded" />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h3 className="font-medium line-clamp-2" data-testid={`text-product-${subscription.id}`}>
                              {subscription.product?.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">{subscription.product?.size}</p>
                          </div>
                          <Badge 
                            className={
                              subscription.status === "active" 
                                ? "bg-success/20 text-success-foreground" 
                                : "bg-muted text-muted-foreground"
                            }
                            data-testid={`badge-status-${subscription.id}`}
                          >
                            {subscription.status === "active" ? "Active" : "Paused"}
                          </Badge>
                        </div>

                        <div className="space-y-1 mb-3">
                          <p className="text-sm">
                            <span className="text-muted-foreground">Frequency:</span>{" "}
                            <span className="font-medium">{subscription.frequency}</span>
                          </p>
                          <p className="text-sm">
                            <span className="text-muted-foreground">Quantity:</span>{" "}
                            <span className="font-medium">{subscription.quantity}</span>
                          </p>
                          <p className="text-sm">
                            <span className="text-muted-foreground">Next Delivery:</span>{" "}
                            <span className="font-medium" data-testid={`text-next-delivery-${subscription.id}`}>
                              {subscription.nextDelivery ? new Date(subscription.nextDelivery).toLocaleDateString('en-IN', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric'
                              }) : 'N/A'}
                            </span>
                          </p>
                        </div>

                        <div className="flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1"
                            onClick={async () => {
                              const newStatus = subscription.status === "active" ? "paused" : "active";
                              try {
                                await updateSubscription.mutateAsync({ status: newStatus });
                                toast({
                                  title: newStatus === "active" ? "Resumed" : "Paused",
                                  description: `Subscription ${newStatus === "active" ? "resumed" : "paused"} successfully`,
                                });
                              } catch (error: any) {
                                toast({
                                  title: "Error",
                                  description: error.message || "Failed to update subscription",
                                  variant: "destructive",
                                });
                              }
                            }}
                            disabled={updateSubscription.isPending}
                            data-testid={`button-toggle-${subscription.id}`}
                          >
                            {subscription.status === "active" ? (
                              <>
                                <Pause className="w-3 h-3 mr-1" />
                                Pause
                              </>
                            ) : (
                              <>
                                <Play className="w-3 h-3 mr-1" />
                                Resume
                              </>
                            )}
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm"
                            data-testid={`button-edit-${subscription.id}`}
                          >
                            Edit
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="text-destructive border-destructive"
                            onClick={() => handleDelete(subscription.id)}
                            disabled={deleteSubscription.isPending}
                            data-testid={`button-cancel-${subscription.id}`}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            };
            
            return <SubscriptionRow key={subscription.id} />;
          })
        )}
      </div>
    </div>
  );
}
