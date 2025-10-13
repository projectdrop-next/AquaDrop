import { Link } from "wouter";
import { Search, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useCategories, useProducts, useAddToCart } from "@/lib/api-hooks";
import { useAuth } from "@/lib/auth-context";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function Products() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  const { data: categories, isLoading: categoriesLoading } = useCategories();
  const { data: products, isLoading: productsLoading } = useProducts(
    selectedCategory ? { categoryId: selectedCategory } : undefined
  );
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
        description: "Product added successfully",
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
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="ghost" size="icon" data-testid="button-back">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              <h1 className="text-xl font-semibold">Products</h1>
            </div>
            <Button variant="ghost" size="icon" data-testid="button-search">
              <Search className="w-5 h-5" />
            </Button>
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
              <div
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex flex-col items-center gap-2 p-2 rounded-lg cursor-pointer hover-elevate active-elevate-2 ${
                  selectedCategory === category.id ? 'bg-primary/10' : ''
                }`}
                data-testid={`category-${category.slug}`}
              >
                <div className="w-20 h-20 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center">
                    <div className="w-12 h-12 bg-secondary/20 rounded" />
                  </div>
                </div>
                <p className="text-xs font-medium text-center">{category.name}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Products Grid */}
      <div className="px-4 pb-4">
        {productsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-48 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products?.map((product) => (
              <Card key={product.id} className="overflow-hidden">
                <Link href={`/product/${product.id}`}>
                  <div className="aspect-square bg-muted flex items-center justify-center hover-elevate cursor-pointer">
                    <div className="w-32 h-32 bg-secondary/20 rounded" />
                  </div>
                </Link>
                <CardContent className="p-4">
                  <Link href={`/product/${product.id}`}>
                    <h3 className="font-medium line-clamp-2 mb-1 hover:text-primary cursor-pointer">
                      {product.name}
                    </h3>
                  </Link>
                  <p className="text-sm text-muted-foreground mb-3">{product.size}</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-lg font-bold">₹{product.price}</p>
                      <p className="text-xs text-muted-foreground">Per {product.unit}</p>
                    </div>
                    <Button
                      onClick={() => handleAddToCart(product.id)}
                      className="bg-secondary hover:bg-secondary/90"
                      size="sm"
                      disabled={addToCart.isPending}
                      data-testid={`button-add-${product.id}`}
                    >
                      {addToCart.isPending ? "..." : "ADD"}
                    </Button>
                  </div>
                  {product.isSubscribable && (
                    <Button 
                      variant="outline" 
                      className="w-full mt-3" 
                      size="sm"
                      data-testid={`button-subscribe-${product.id}`}
                    >
                      SUBSCRIBE
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
