import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, MapPin, Clock, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useAddresses, useCart, useCreateOrder } from "@/lib/api-hooks";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";

const timeSlots = [
  { id: "1", time: "10:00 AM - 12:00 PM", available: true },
  { id: "2", time: "12:00 PM - 2:00 PM", available: true },
  { id: "3", time: "2:00 PM - 4:00 PM", available: true },
  { id: "4", time: "4:00 PM - 6:00 PM", available: false },
  { id: "5", time: "6:00 PM - 8:00 PM", available: true },
];

export default function Checkout() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const { data: addresses, isLoading: addressesLoading } = useAddresses(user?.id || null);
  const { data: cart, isLoading: cartLoading } = useCart(user?.id || null);
  const createOrder = useCreateOrder();

  const [selectedAddress, setSelectedAddress] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState(timeSlots[0].id);

  // Set default address when addresses load
  if (addresses && addresses.length > 0 && !selectedAddress) {
    const defaultAddr = addresses.find(a => a.isDefault) || addresses[0];
    setSelectedAddress(defaultAddr.id);
  }

  const subtotal = cart?.reduce((sum, item) => {
    const price = parseFloat(item.product?.price || "0");
    return sum + (price * item.quantity);
  }, 0) || 0;
  
  const deliveryFee = 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = async () => {
    if (!user || !selectedAddress || !cart || cart.length === 0) {
      toast({
        title: "Error",
        description: "Please select an address and ensure cart is not empty",
        variant: "destructive",
      });
      return;
    }

    const slot = timeSlots.find(s => s.id === selectedSlot);
    
    try {
      const orderItems = cart.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.product?.price || "0",
      }));

      await createOrder.mutateAsync({
        userId: user.id,
        addressId: selectedAddress,
        totalAmount: total.toString(),
        deliverySlot: slot?.time,
        deliveryDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
        status: "pending",
        items: orderItems,
      });

      toast({
        title: "Order Placed!",
        description: "Your order has been placed successfully",
      });
      setLocation("/orders");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to place order",
        variant: "destructive",
      });
    }
  };

  if (addressesLoading || cartLoading) {
    return (
      <div className="pb-32 p-4">
        <Skeleton className="h-8 w-32 mb-4" />
        <div className="space-y-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="pb-32">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border">
        <div className="p-4 flex items-center gap-3">
          <Link href="/cart">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-xl font-semibold">Checkout</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Delivery Address */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Delivery Address
            </h2>
            <Button variant="ghost" size="sm" data-testid="button-add-address">
              <Plus className="w-4 h-4 mr-1" />
              Add New
            </Button>
          </div>

          {addresses && addresses.length > 0 ? (
            <RadioGroup value={selectedAddress} onValueChange={setSelectedAddress}>
              <div className="space-y-2">
                {addresses.map((address) => (
                  <Card key={address.id} className="hover-elevate cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <RadioGroupItem 
                          value={address.id} 
                          id={address.id}
                          data-testid={`radio-address-${address.id}`}
                        />
                        <Label htmlFor={address.id} className="flex-1 cursor-pointer">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium">{address.label}</span>
                            {address.isDefault && (
                              <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{address.fullAddress}</p>
                        </Label>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </RadioGroup>
          ) : (
            <p className="text-muted-foreground text-sm">No addresses found. Please add one.</p>
          )}
        </div>

        {/* Delivery Time Slot */}
        <div>
          <h2 className="font-semibold flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-primary" />
            Select Delivery Time
          </h2>

          <RadioGroup value={selectedSlot} onValueChange={setSelectedSlot}>
            <div className="grid grid-cols-2 gap-2">
              {timeSlots.map((slot) => (
                <Card 
                  key={slot.id} 
                  className={`hover-elevate cursor-pointer ${!slot.available ? 'opacity-50' : ''}`}
                >
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2">
                      <RadioGroupItem
                        value={slot.id}
                        id={slot.id}
                        disabled={!slot.available}
                        data-testid={`radio-slot-${slot.id}`}
                      />
                      <Label htmlFor={slot.id} className="flex-1 cursor-pointer">
                        <p className="text-sm font-medium">{slot.time}</p>
                        {!slot.available && (
                          <p className="text-xs text-destructive">Not Available</p>
                        )}
                      </Label>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </RadioGroup>
        </div>

        {/* Order Summary */}
        <div>
          <h2 className="font-semibold mb-3">Order Summary</h2>
          <Card>
            <CardContent className="p-4 space-y-3">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Items ({cart?.length || 0})</span>
                  <span className="font-medium" data-testid="text-subtotal">₹{subtotal.toFixed(0)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery Fee</span>
                  <span className="font-medium text-success" data-testid="text-delivery-fee">
                    {deliveryFee === 0 ? "FREE" : `₹${deliveryFee}`}
                  </span>
                </div>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="font-semibold">Total Amount</span>
                <span className="font-bold text-lg" data-testid="text-total">₹{total.toFixed(0)}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Place Order Button */}
      <div className="fixed bottom-20 left-0 right-0 p-4 bg-background border-t border-border">
        <Button 
          className="w-full h-12 text-base font-semibold" 
          onClick={handlePlaceOrder}
          disabled={createOrder.isPending || !selectedAddress || !cart || cart.length === 0}
          data-testid="button-place-order"
        >
          {createOrder.isPending ? "Placing Order..." : "Place Order"}
        </Button>
      </div>
    </div>
  );
}
