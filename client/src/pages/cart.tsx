import { Link } from "wouter";
import { ArrowLeft, Trash2, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useCart, useUpdateCartItem, useRemoveFromCart } from "@/lib/api-hooks";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";

export default function Cart() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { data: cart, isLoading } = useCart(user?.id || null);
  const updateCartItem = useUpdateCartItem();
  const removeFromCart = useRemoveFromCart();

  const handleUpdateQuantity = async (id: string, currentQty: number, delta: number) => {
    const newQty = Math.max(1, currentQty + delta);
    try {
      await updateCartItem.mutateAsync({ id, quantity: newQty });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to update quantity",
        variant: "destructive",
      });
    }
  };

  const handleRemove = async (id: string) => {
    try {
      await removeFromCart.mutateAsync(id);
      toast({
        title: "Removed",
        description: "Item removed from cart",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to remove item",
        variant: "destructive",
      });
    }
  };

  const subtotal = cart?.reduce((sum, item) => {
    const price = parseFloat(item.product?.price || "0");
    return sum + (price * item.quantity);
  }, 0) || 0;
  
  const deliveryFee = 0;
  const total = subtotal + deliveryFee;

  if (isLoading) {
    return (
      <div className="pb-32 p-4">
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
    <div className="pb-32">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <h1 className="text-xl font-semibold">Cart ({cart?.length || 0})</h1>
          </div>
        </div>
      </div>

      {/* Cart Items */}
      <div className="p-4 space-y-3">
        {!cart || cart.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
              <div className="text-4xl">🛒</div>
            </div>
            <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
            <p className="text-muted-foreground mb-4">Add some products to get started</p>
            <Link href="/products">
              <Button data-testid="button-browse-products">Browse Products</Button>
            </Link>
          </div>
        ) : (
          cart.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <div className="w-20 h-20 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="w-16 h-16 bg-secondary/20 rounded" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-medium line-clamp-2">{item.product?.name}</h3>
                        <p className="text-sm text-muted-foreground">{item.product?.size}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemove(item.id)}
                        className="text-destructive"
                        disabled={removeFromCart.isPending}
                        data-testid={`button-remove-${item.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="font-semibold">
                        ₹{(parseFloat(item.product?.price || "0") * item.quantity).toFixed(0)}
                      </p>
                      <div className="flex items-center gap-2 border border-secondary rounded-lg">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity, -1)}
                          className="h-8 w-8 p-0 text-secondary"
                          disabled={updateCartItem.isPending}
                          data-testid={`button-decrease-${item.id}`}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="font-medium w-6 text-center" data-testid={`text-quantity-${item.id}`}>
                          {item.quantity}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleUpdateQuantity(item.id, item.quantity, 1)}
                          className="h-8 w-8 p-0 text-secondary"
                          disabled={updateCartItem.isPending}
                          data-testid={`button-increase-${item.id}`}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Bill Summary & Checkout */}
      {cart && cart.length > 0 && (
        <div className="fixed bottom-20 left-0 right-0 bg-background border-t border-border p-4">
          <Card className="mb-3">
            <CardContent className="p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium" data-testid="text-subtotal">₹{subtotal.toFixed(0)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Delivery Fee</span>
                <span className="font-medium text-success" data-testid="text-delivery-fee">
                  {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-lg" data-testid="text-total">₹{total.toFixed(0)}</span>
              </div>
            </CardContent>
          </Card>
          <Link href="/checkout">
            <Button className="w-full h-12 text-base font-semibold" data-testid="button-checkout">
              Proceed to Checkout
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}
