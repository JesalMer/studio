import { categories } from "@/lib/data";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface FilterPanelProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategories: string[];
  setSelectedCategories: (categories: string[]) => void;
  priceRange: [number];
  setPriceRange: (range: [number]) => void;
  rating: number;
  setRating: (rating: number) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
}

export function FilterPanel({
  searchQuery,
  setSearchQuery,
  selectedCategories,
  setSelectedCategories,
  priceRange,
  setPriceRange,
  rating,
  setRating,
  sortBy,
  setSortBy,
}: FilterPanelProps) {
  
  const handleCategoryChange = (categoryId: string) => {
    const newCategories = selectedCategories.includes(categoryId)
      ? selectedCategories.filter((c) => c !== categoryId)
      : [...selectedCategories, categoryId];
    setSelectedCategories(newCategories);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label htmlFor="search">Search</Label>
          <Input
            id="search"
            placeholder="Product name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Separator />
        <div>
          <Label>Sort By</Label>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Popular</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Separator />
        <div>
          <Label className="mb-2 block">Category</Label>
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`category-${category.id}`}
                  checked={selectedCategories.includes(category.id)}
                  onCheckedChange={() => handleCategoryChange(category.id)}
                />
                <Label htmlFor={`category-${category.id}`}>{category.name}</Label>
              </div>
            ))}
          </div>
        </div>
        <Separator />
        <div>
          <Label>Price Range</Label>
          <div className="mt-2">
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={1000}
              step={10}
            />
            <div className="mt-2 text-sm text-muted-foreground">
              Up to ${priceRange[0]}
            </div>
          </div>
        </div>
        <Separator />
        <div>
          <Label>Rating</Label>
          <RadioGroup value={String(rating)} onValueChange={(v) => setRating(Number(v))} className="mt-2 space-y-2">
            {[4, 3, 2, 1].map((r) => (
              <div key={r} className="flex items-center space-x-2">
                <RadioGroupItem value={String(r)} id={`rating-${r}`} />
                <Label htmlFor={`rating-${r}`}>{r} Stars & Up</Label>
              </div>
            ))}
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="0" id="rating-any" />
              <Label htmlFor="rating-any">Any</Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
}
