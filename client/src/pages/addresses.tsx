import { useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, MapPin, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { useAddresses, useCreateAddress, useDeleteAddress } from "@/lib/api-hooks";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertAddressSchema } from "@shared/schema";
import type { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = insertAddressSchema.omit({ userId: true });
type FormData = z.infer<typeof formSchema>;

export default function Addresses() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  const [showForm, setShowForm] = useState(false);
  
  const { data: addresses, isLoading } = useAddresses(user?.id || null);
  const createAddress = useCreateAddress();
  const deleteAddress = useDeleteAddress();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      label: "",
      fullAddress: "",
      landmark: "",
      city: "",
      pincode: "",
    },
  });

  const handleSubmit = async (data: FormData) => {
    if (!user) return;

    try {
      await createAddress.mutateAsync({
        ...data,
        userId: user.id,
      });
      toast({
        title: "Success",
        description: "Address added successfully",
      });
      form.reset();
      setShowForm(false);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add address",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteAddress.mutateAsync(id);
      toast({
        title: "Deleted",
        description: "Address removed successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to delete address",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="pb-20">
        <div className="sticky top-0 z-10 bg-background border-b border-border">
          <div className="p-4 flex items-center gap-4">
            <Skeleton className="h-8 w-8 rounded-full" />
            <Skeleton className="h-6 w-32" />
          </div>
        </div>
        <div className="p-4 space-y-3">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border">
        <div className="p-4 flex items-center gap-4">
          <button 
            onClick={() => setLocation("/checkout")}
            className="hover-elevate active-elevate-2 rounded-full p-1"
            data-testid="button-back"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">Saved Addresses</h1>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Add New Address Button */}
        {!showForm && (
          <Button 
            className="w-full" 
            onClick={() => setShowForm(true)}
            data-testid="button-add-address"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add New Address
          </Button>
        )}

        {/* Add Address Form */}
        {showForm && (
          <Card>
            <CardContent className="p-4">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="label"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Address Label</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="e.g., Home, Office" 
                            {...field}
                            value={field.value || ""}
                            data-testid="input-address-label"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="fullAddress"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Address</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="House/Flat No., Street" 
                            {...field} 
                            data-testid="input-full-address"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="landmark"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Landmark</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Nearby landmark" 
                            {...field}
                            value={field.value || ""}
                            data-testid="input-landmark"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="City" 
                              {...field} 
                              data-testid="input-city"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="pincode"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Pincode</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="400001" 
                              {...field} 
                              data-testid="input-pincode"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      type="submit" 
                      className="flex-1"
                      disabled={createAddress.isPending}
                      data-testid="button-save-address"
                    >
                      {createAddress.isPending ? "Saving..." : "Save Address"}
                    </Button>
                    <Button 
                      type="button" 
                      variant="outline"
                      onClick={() => {
                        setShowForm(false);
                        form.reset();
                      }}
                      data-testid="button-cancel"
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        )}

        {/* Addresses List */}
        {!addresses || addresses.length === 0 ? (
          !showForm && (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                <MapPin className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold mb-2">No saved addresses</h3>
              <p className="text-muted-foreground">Add a delivery address to get started</p>
            </div>
          )
        ) : (
          <div className="space-y-3">
            {addresses.map((address) => (
              <Card key={address.id} className="hover-elevate">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-muted-foreground" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1" data-testid={`text-address-label-${address.id}`}>
                        {address.label}
                      </h3>
                      <p className="text-sm text-muted-foreground" data-testid={`text-address-full-${address.id}`}>
                        {address.fullAddress}
                      </p>
                      {address.landmark && (
                        <p className="text-sm text-muted-foreground">
                          Near {address.landmark}
                        </p>
                      )}
                      <p className="text-sm text-muted-foreground">
                        {address.city}, {address.pincode}
                      </p>
                    </div>

                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="text-destructive"
                      onClick={() => handleDelete(address.id)}
                      disabled={deleteAddress.isPending}
                      data-testid={`button-delete-${address.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
