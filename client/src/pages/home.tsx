import { useState } from "react";
import { Link } from "wouter";
import { Search, MapPin, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useCategories, useProducts, useAddToCart } from "@/lib/api-hooks";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const { data: popularProducts, isLoading: productsLoading } = useProducts({ popular: true });
  const addToCart = useAddToCart();

  const handleAddToCart = async (productId: string) => {
    if (!user) return;
    
    try {
      await addToCart.mutateAsync({
        userId: user.id,
        productId,
        quantity: 1,
      });
      toast({
        title: "Added to cart",
        description: "Product added to your cart successfully",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to add to cart",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border">
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium text-sm">{user?.name || "Welcome"}</p>
                <p className="text-xs text-muted-foreground">Delivery Location</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
        </div>
      </div>

      {/* Hero Banner */}
      <div className="relative h-48 bg-gradient-to-br from-yellow-400 via-green-400 to-secondary overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-between px-6">
          <div className="space-y-2">
            <Badge className="bg-yellow-300 text-yellow-900 hover:bg-yellow-300">Premium Water</Badge>
            <h1 className="text-3xl font-bold text-white drop-shadow-lg">Fresh & Pure</h1>
            <p className="text-sm text-white/90">Delivered to your doorstep</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-white drop-shadow-lg">HYDRATE</p>
            <p className="text-2xl font-bold text-white drop-shadow-lg">DAILY!</p>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="p-4">
        {categoriesLoading ? (
          <div className="grid grid-cols-4 gap-3">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-28 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-3">
            {categories?.map((category) => (
              <Link key={category.id} href={`/products?category=${category.slug}`}>
                <div className="flex flex-col items-center gap-2 hover-elevate active-elevate-2 p-2 rounded-lg cursor-pointer">
                  <div className="w-20 h-20 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                      <div className="w-12 h-12 bg-secondary/20 rounded" />
                    </div>
                  </div>
                  <p className="text-xs font-medium text-center">{category.name}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Most Popular Products */}
      <div className="px-4 py-2">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">Most Popular Products</h2>
          <Link href="/products">
            <Button variant="ghost" size="sm" className="text-secondary" data-testid="button-view-all">
              VIEW ALL <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>

        {productsLoading ? (
          <div className="space-y-4">
            {[...Array(2)].map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {popularProducts?.map((product) => (
              <Link key={product.id} href={`/product/${product.id}`}>
                <Card className="hover-elevate active-elevate-2 cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
                        <div className="w-20 h-20 bg-secondary/20 rounded" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="font-medium line-clamp-2">{product.name}</h3>
                          <p className="text-sm text-muted-foreground">{product.size}</p>
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-lg font-bold">₹{product.price}</p>
                            <p className="text-xs text-muted-foreground">Per {product.unit}</p>
                          </div>
                          <div className="flex gap-2">
                            {product.isSubscribable && (
                              <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={(e) => {
                                  e.preventDefault();
                                  e.stopPropagation();
                                }}
                                data-testid={`button-subscribe-${product.id}`}
                              >
                                SUBSCRIBE
                              </Button>
                            )}
                            <Button 
                              size="sm" 
                              onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleAddToCart(product.id);
                              }}
                              disabled={addToCart.isPending}
                              data-testid={`button-add-${product.id}`}
                            >
                              {addToCart.isPending ? "..." : "ADD"}
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
