import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, TrendingUp, Flame, Leaf, Wheat } from "lucide-react";

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: "breakfast" | "lunch" | "snacks" | "pastries" | "sandwiches" | "desserts" | "beverages" | "other";
  tags: string[]; // ["vegan", "gluten-free", "spicy", "organic"]
  ingredients: string[];
  popularity: number;
  imageUrl?: string;
  isAvailable: boolean;
}

interface SmartMenuProps {
  items?: MenuItem[];
  isLoading?: boolean;
}

const CATEGORY_LABELS: Record<string, string> = {
  breakfast: "☕ Breakfast",
  lunch: "🥗 Lunch",
  snacks: "🍪 Snacks",
  pastries: "🥐 Pastries",
  sandwiches: "🥪 Sandwiches",
  desserts: "🍰 Desserts",
  beverages: "🥤 Beverages",
  other: "✨ Other",
};

const TAG_COLORS: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
  vegan: { bg: "bg-secondary/10", text: "text-secondary", icon: <Leaf className="w-3 h-3" /> },
  "gluten-free": { bg: "bg-accent/10", text: "text-accent", icon: <Wheat className="w-3 h-3" /> },
  spicy: { bg: "bg-primary/10", text: "text-primary", icon: <Flame className="w-3 h-3" /> },
  organic: { bg: "bg-green-100", text: "text-green-700", icon: <Leaf className="w-3 h-3" /> },
};

export default function SmartMenu({ items = [], isLoading = false }: SmartMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showRecommendations, setShowRecommendations] = useState(true);

  // Demo items if none provided
  const demoItems: MenuItem[] = [
    {
      id: 1,
      name: "Croissant Beurre",
      description: "Traditional French butter croissant with layers of laminated pastry",
      price: "3.50",
      category: "pastries",
      tags: ["organic"],
      ingredients: ["flour", "butter", "salt", "yeast"],
      popularity: 95,
      isAvailable: true,
    },
    {
      id: 2,
      name: "Pan au Chocolat",
      description: "Buttery pastry with premium Swiss chocolate bars",
      price: "4.00",
      category: "pastries",
      tags: ["organic"],
      ingredients: ["flour", "butter", "chocolate", "yeast"],
      popularity: 88,
      isAvailable: true,
    },
    {
      id: 3,
      name: "Mediterranean Veggie Bowl",
      description: "Fresh vegetables, hummus, olives, and feta on whole grain bread",
      price: "8.50",
      category: "lunch",
      tags: ["vegan", "organic"],
      ingredients: ["whole grain bread", "hummus", "olives", "feta", "vegetables"],
      popularity: 72,
      isAvailable: true,
    },
    {
      id: 4,
      name: "Gluten-Free Sourdough",
      description: "Artisan sourdough made with ancient grains, no wheat",
      price: "5.50",
      category: "pastries",
      tags: ["gluten-free", "organic"],
      ingredients: ["ancient grains", "sourdough starter", "salt", "water"],
      popularity: 65,
      isAvailable: true,
    },
    {
      id: 5,
      name: "Spicy Chili Focaccia",
      description: "Olive oil focaccia with chili flakes and rosemary",
      price: "4.50",
      category: "snacks",
      tags: ["spicy", "vegan", "organic"],
      ingredients: ["flour", "olive oil", "chili flakes", "rosemary"],
      popularity: 58,
      isAvailable: true,
    },
    {
      id: 6,
      name: "Matcha Latte",
      description: "Ceremonial grade matcha with steamed oat milk",
      price: "5.50",
      category: "beverages",
      tags: ["vegan"],
      ingredients: ["matcha", "oat milk", "water"],
      popularity: 80,
      isAvailable: true,
    },
  ];

  const displayItems = items.length > 0 ? items : demoItems;

  const filtered = useMemo(() => {
    return displayItems.filter((item) => {
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch && item.isAvailable;
    });
  }, [displayItems, selectedCategory, searchTerm]);

  const recommended = useMemo(
    () => displayItems.filter((item) => item.popularity >= 70).sort((a, b) => b.popularity - a.popularity).slice(0, 3),
    [displayItems]
  );

  const categories = Array.from(new Set(displayItems.map((item) => item.category)));

  return (
    <div className="w-full space-y-8">
      {/* Recommendations Section */}
      {showRecommendations && recommended.length > 0 && (
        <div className="bg-gradient-to-r from-accent/10 via-transparent to-primary/10 border border-accent/20 rounded-lg p-6 sm:p-8">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-accent" />
            <h3 className="text-lg sm:text-xl font-bold text-foreground">Our Favorites</h3>
          </div>
          <p className="text-sm text-muted-foreground mb-6">
            Customer favorites & most popular items this week
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommended.map((item) => (
              <Card
                key={item.id}
                className="bg-background hover:shadow-lg transition-shadow border-accent/20 cursor-pointer group"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-base group-hover:text-primary transition-colors">
                      {item.name}
                    </CardTitle>
                    <span className="text-xl font-bold text-accent">{item.price} CHF</span>
                  </div>
                  <CardDescription className="text-xs">{item.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <TrendingUp className="w-4 h-4 text-accent" />
                    <span>{item.popularity}% customers love this</span>
                  </div>
                  {item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => {
                        const color = TAG_COLORS[tag] || { bg: "bg-muted", text: "text-muted-foreground", icon: null };
                        return (
                          <Badge key={tag} className={`${color.bg} ${color.text} border-0 gap-1`}>
                            {color.icon}
                            {tag}
                          </Badge>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Search & Filter Section */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search menu items..."
            className="pl-10 h-11 border-2 border-border focus:border-primary"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Category tabs */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
          <TabsList className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 h-auto bg-transparent p-0">
            <TabsTrigger
              value="all"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg"
            >
              All
            </TabsTrigger>
            {categories.map((category) => (
              <TabsTrigger
                key={category}
                value={category}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-lg text-xs sm:text-sm"
              >
                {CATEGORY_LABELS[category]?.split(" ")[0] || category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Menu Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading ? (
          // Loading skeleton
          [...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-4 bg-muted rounded w-3/4 mb-2" />
                <div className="h-3 bg-muted rounded w-1/2" />
              </CardHeader>
              <CardContent>
                <div className="h-20 bg-muted rounded" />
              </CardContent>
            </Card>
          ))
        ) : filtered.length > 0 ? (
          filtered.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow border-border/50 group cursor-pointer">
              <CardHeader>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <CardTitle className="text-base group-hover:text-primary transition-colors">
                    {item.name}
                  </CardTitle>
                  <span className="text-lg font-bold text-primary">{item.price} CHF</span>
                </div>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {item.ingredients.length > 0 && (
                  <div className="text-xs text-muted-foreground">
                    <span className="font-semibold">Ingredients:</span> {item.ingredients.join(", ")}
                  </div>
                )}
                {item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => {
                      const color = TAG_COLORS[tag] || { bg: "bg-muted", text: "text-muted-foreground", icon: null };
                      return (
                        <Badge key={tag} className={`${color.bg} ${color.text} border-0 gap-1 text-xs`}>
                          {color.icon}
                          {tag}
                        </Badge>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="col-span-full">
            <CardContent className="text-center py-12">
              <p className="text-muted-foreground">No items found. Try adjusting your filters.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
