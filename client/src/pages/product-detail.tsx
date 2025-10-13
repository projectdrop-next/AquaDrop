import { useState } from "react";
import { useRoute, Link } from "wouter";
import { ArrowLeft, Share2, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const [quantity, setQuantity] = useState(2);
  const [subscriptionType, setSubscriptionType] = useState<"daily" | "weekly" | "custom">("daily");
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [selectedDates, setSelectedDates] = useState<Date[]>([]);
  const [showSubscription, setShowSubscription] = useState(false);

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const product = {
    id: params?.id || "1",
    name: "Bisleri 20 L Packaged Drinking Water",
    size: "20 Litre",
    price: "90",
    unit: "jar",
    description: "Bisleri Mineral Water is not just an ordinary bottle of water. Each drop of Bisleri water is a promise of goodness that goes through a rigorous 10 STEP quality process and 90 Quality Tests. It's one of the select brands that adds minerals and in fact...",
    images: ["/api/placeholder/400/400", "/api/placeholder/400/400", "/api/placeholder/400/400"],
  };

  const features = [
    { icon: "🔬", title: "90 Quality Tests" },
    { icon: "💧", title: "With Added Minerals" },
    { icon: "🌍", title: "Double Ozonisation" },
  ];

  return (
    <div className="pb-20">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background border-b border-border">
        <div className="p-4 flex items-center justify-between">
          <Link href="/products">
            <Button variant="ghost" size="icon" data-testid="button-back">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" data-testid="button-share">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Product Images */}
      <div className="relative">
        <div className="aspect-square bg-muted flex items-center justify-center">
          <div className="w-48 h-48 bg-secondary/20 rounded" />
        </div>
        <div className="absolute bottom-4 right-4">
          <Badge className="bg-secondary text-secondary-foreground font-semibold">
            20L
          </Badge>
        </div>
        <div className="absolute bottom-4 left-4">
          <Badge className="bg-secondary text-secondary-foreground font-semibold">
            1 Jar
          </Badge>
        </div>
      </div>

      {/* Image Thumbnails */}
      <div className="flex gap-2 px-4 mt-4">
        {product.images.map((_, index) => (
          <div
            key={index}
            className={`w-20 h-20 rounded-lg border-2 ${
              index === 0 ? 'border-secondary' : 'border-border'
            } bg-muted flex items-center justify-center hover-elevate cursor-pointer`}
            data-testid={`image-thumbnail-${index}`}
          >
            <div className="w-14 h-14 bg-secondary/20 rounded" />
          </div>
        ))}
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-4">
        <div>
          <h1 className="text-xl font-semibold mb-1">{product.name}</h1>
          <p className="text-muted-foreground">{product.size}</p>
        </div>

        <div>
          <p className="text-2xl font-bold">₹{product.price}</p>
          <p className="text-sm text-muted-foreground">Per {product.unit} (inclusive of all taxes)</p>
        </div>

        {/* Quantity Selector */}
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Select Quantity</h3>
          <div className="flex items-center gap-3 border-2 border-secondary rounded-lg px-3 py-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="h-8 w-8 text-secondary"
              data-testid="button-decrease-quantity"
            >
              <Minus className="w-4 h-4" />
            </Button>
            <span className="font-semibold text-lg w-8 text-center" data-testid="text-quantity">
              {quantity}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setQuantity(quantity + 1)}
              className="h-8 w-8 text-secondary"
              data-testid="button-increase-quantity"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Subscription Card */}
        <Card className="bg-gradient-to-r from-secondary/10 to-primary/10 border-secondary/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                <div className="w-20 h-20 bg-secondary/20 rounded" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Subscribe once.</h3>
                <p className="text-sm text-muted-foreground mb-3">Stay hydrated daily.</p>
                <Button
                  onClick={() => setShowSubscription(!showSubscription)}
                  className="bg-secondary hover:bg-secondary/90"
                  size="sm"
                  data-testid="button-subscribe-now"
                >
                  SUBSCRIBE NOW
                </Button>
              </div>
            </div>

            {showSubscription && (
              <div className="mt-4 space-y-4 pt-4 border-t border-secondary/30">
                <div>
                  <h4 className="font-medium mb-2">Subscription Type</h4>
                  <div className="flex gap-2">
                    {(["daily", "weekly", "custom"] as const).map((type) => (
                      <Button
                        key={type}
                        variant={subscriptionType === type ? "default" : "outline"}
                        onClick={() => setSubscriptionType(type)}
                        className={subscriptionType === type ? "bg-accent" : ""}
                        data-testid={`button-subscription-${type}`}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>

                {subscriptionType === "daily" && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-medium">Start Date</label>
                      <Input type="date" className="mt-1" data-testid="input-start-date" />
                    </div>
                    <div>
                      <label className="text-sm font-medium">End Date</label>
                      <Input type="date" className="mt-1" data-testid="input-end-date" />
                    </div>
                  </div>
                )}

                {subscriptionType === "weekly" && (
                  <div>
                    <h4 className="font-medium mb-2">Select Delivery Days</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {days.map((day) => (
                        <Button
                          key={day}
                          variant={selectedDays.includes(day) ? "default" : "outline"}
                          onClick={() => {
                            setSelectedDays((prev) =>
                              prev.includes(day)
                                ? prev.filter((d) => d !== day)
                                : [...prev, day]
                            );
                          }}
                          className={selectedDays.includes(day) ? "bg-accent" : ""}
                          data-testid={`button-day-${day.toLowerCase()}`}
                        >
                          {day}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {subscriptionType === "custom" && (
                  <div>
                    <h4 className="font-medium mb-2">Select Delivery Dates</h4>
                    <div className="bg-white rounded-lg p-2">
                      <Calendar
                        mode="multiple"
                        selected={selectedDates}
                        onSelect={(dates) => setSelectedDates(dates || [])}
                        className="rounded-md"
                      />
                    </div>
                  </div>
                )}

                {(subscriptionType === "daily" || subscriptionType === "weekly") && (
                  <div>
                    <label className="text-sm font-medium">Subscription Duration</label>
                    <Select>
                      <SelectTrigger className="mt-1" data-testid="select-duration">
                        <SelectValue placeholder="Select Duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1month">1 Month</SelectItem>
                        <SelectItem value="3months">3 Months</SelectItem>
                        <SelectItem value="6months">6 Months</SelectItem>
                        <SelectItem value="1year">1 Year</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Features */}
        <div className="flex gap-3 overflow-x-auto pb-2">
          {features.map((feature, index) => (
            <Card key={index} className="flex-shrink-0 w-36">
              <CardContent className="p-3 text-center">
                <div className="text-2xl mb-1">{feature.icon}</div>
                <p className="text-xs font-medium">{feature.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="w-full">
            <TabsTrigger value="description" className="flex-1" data-testid="tab-description">
              Product Description
            </TabsTrigger>
            <TabsTrigger value="delivery" className="flex-1" data-testid="tab-delivery">
              Delivery Instructions
            </TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </TabsContent>
          <TabsContent value="delivery" className="mt-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Delivery will be made within 2-4 hours of order placement. Please ensure someone is available to receive the delivery.
            </p>
          </TabsContent>
        </Tabs>
      </div>

      {/* Add to Cart Button */}
      <div className="fixed bottom-20 left-0 right-0 p-4 bg-background border-t border-border">
        <Button className="w-full h-12 text-base font-semibold" data-testid="button-add-to-cart">
          ADD TO CART
        </Button>
      </div>
    </div>
  );
}
