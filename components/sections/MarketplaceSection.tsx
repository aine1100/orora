"use client"
import { useState } from "react";
import Image from "next/image";
import { ShoppingCart, Syringe, Leaf, Bone, X, PackageSearch } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";

const categories = [
  {
    name: "Livestock",
    icon: ShoppingCart,
    description: "Browse healthy livestock from trusted sellers"
  },
  {
    name: "Medicines",
    icon: Syringe,
    description: "Quality veterinary medicines and treatments"
  },
  {
    name: "Animal Feed",
    icon: Leaf,
    description: "Nutritious feeds for all types of livestock"
  },
  {
    name: "Supplements",
    icon: Bone,
    description: "Essential supplements and vitamins"
  }
];

const allProducts = [
  {
    id: 1,
    name: "Healthy Dairy Cow",
    category: "Livestock",
    price: "$1,200",
    image: "/vet.jpg",
    tags: ["Vaccinated", "Health Certificate"],
    description: "A healthy dairy cow with complete vaccination records and health certification.",
    specifications: {
      age: "3 years",
      breed: "Holstein Friesian",
      weight: "550 kg",
      vaccination: "Up to date",
    }
  },
  {
    id: 2,
    name: "Premium Cattle Feed",
    category: "Animal Feed",
    price: "$45.99",
    image: "/vet.jpg",
    tags: ["Organic", "High Protein"],
    description: "High-quality organic feed specially formulated for cattle.",
    specifications: {
      weight: "25 kg",
      protein: "18%",
      type: "Dry feed",
      origin: "Local organic farms"
    }
  },
  {
    id: 3,
    name: "Livestock Antibiotics",
    category: "Medicines",
    price: "$89.99",
    image: "/vet.jpg",
    tags: ["Prescription", "FDA Approved"],
    description: "FDA-approved antibiotics for livestock treatment.",
    specifications: {
      type: "Injectable",
      volume: "100ml",
      storage: "2-8°C",
      prescription: "Required"
    }
  }
];

export default function MarketplaceSection() {
  type Category = {
    name: string;
    icon: React.ElementType;
    description: string;
  };

  type PriceRange = "all" | "under100" | "100to500" | "over500";
  
  interface Product {
    id: number;
    name: string;
    category: string;
    price: string;
    image: string;
    tags: string[];
    description: string;
    specifications: Record<string, string>;
  }

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [priceRange, setPriceRange] = useState<PriceRange>("all");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  // Get all unique tags from products
  const allTags = Array.from(
    new Set(allProducts.flatMap(product => product.tags))
  );

  // Filter products based on selected filters
  const filteredProducts = allProducts.filter(product => {
    const categoryMatch = selectedCategory === "all" || product.category === selectedCategory;
    const tagMatch = selectedTags.length === 0 || 
      selectedTags.some(tag => product.tags.includes(tag));
    const priceMatch = priceRange === "all" || 
      (priceRange === "under100" && parseFloat(product.price.replace("$", "")) < 100) ||
      (priceRange === "100to500" && parseFloat(product.price.replace("$", "")) >= 100 && parseFloat(product.price.replace("$", "")) < 500) ||
      (priceRange === "over500" && parseFloat(product.price.replace("$", "")) >= 500);

    return categoryMatch && tagMatch && priceMatch;
  });

  return (
    <section className="py-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-green-950 mb-4">
            Livestock Marketplace
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your one-stop shop for livestock, feeds, medicines, and veterinary supplies
          </p>
        </div>

        {/* Main Content with Sidebar Layout */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-64 flex-shrink-0 space-y-6">
            {/* Categories */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedCategory(category.name === selectedCategory ? "all" : category.name)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-all ${
                      selectedCategory === category.name
                        ? "bg-green-50 text-green-950"
                        : "hover:bg-gray-50 text-gray-700"
                    }`}
                  >
                    <category.icon className="w-5 h-5" />
                    <span className="text-sm font-medium">{category.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Price Range</h3>
              <Select onValueChange={(value) => setPriceRange(value)}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select price range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="under100">Under $100</SelectItem>
                  <SelectItem value="100to500">$100 - $500</SelectItem>
                  <SelectItem value="over500">Over $500</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter by Tags</h3>
              <div className="space-y-3">
                {allTags.map((tag) => (
                  <label key={tag} className="flex items-center space-x-2">
                    <Checkbox
                      checked={selectedTags.includes(tag)}
                      onCheckedChange={(checked) => {
                        setSelectedTags(
                          checked
                            ? [...selectedTags, tag]
                            : selectedTags.filter((t) => t !== tag)
                        );
                      }}
                    />
                    <span className="text-sm text-gray-700">{tag}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Active Filters */}
            <div className="mb-6 flex flex-wrap gap-2">
              {selectedCategory !== "all" && (
                <div className="inline-flex items-center gap-1 bg-green-50 text-green-950 px-3 py-1 rounded-full text-sm">
                  {selectedCategory}
                  <button 
                    onClick={() => setSelectedCategory("all")}
                    className="hover:text-green-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
              {selectedTags.map((tag) => (
                <div key={tag} className="inline-flex items-center gap-1 bg-green-50 text-green-950 px-3 py-1 rounded-full text-sm">
                  {tag}
                  <button 
                    onClick={() => setSelectedTags(selectedTags.filter(t => t !== tag))}
                    className="hover:text-green-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Products Grid */}
            <div className="w-full">
              {filteredProducts.length === 0 ? (
                <div className="py-32 flex flex-col items-center justify-center text-center">
                  <PackageSearch className="w-16 h-16 text-gray-400 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">No Products Found</h3>
                  <p className="text-gray-600 max-w-md">
                    We couldn't find any products matching your current filters. Try adjusting your selection or clearing some filters.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory("all");
                      setPriceRange("all");
                      setSelectedTags([]);
                    }}
                    className="mt-4 px-4 py-2 text-sm text-green-950 hover:text-green-900 font-medium"
                  >
                    Clear all filters
                  </button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product) => (
                    <div 
                      key={product.id}
                      className="bg-white rounded-xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all group"
                    >
                      <div className="relative h-48 bg-gray-50">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="p-6">
                        <div className="text-sm text-green-950 font-medium mb-2">
                          {product.category}
                        </div>
                        <h4 className="text-lg font-semibold text-gray-900 mb-2">
                          {product.name}
                        </h4>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {product.tags.map((tag, tagIndex) => (
                            <span 
                              key={tagIndex}
                              className="text-xs bg-green-50 text-green-950 px-2 py-1 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xl font-bold text-green-950">
                            {product.price}
                          </span>
                          <button 
                            onClick={() => setSelectedProduct(product)}
                            className="px-4 py-2 bg-green-950 text-white rounded-full text-sm hover:bg-green-900 transition-colors"
                          >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Call to Action */}
            <div className="bg-green-950 rounded-2xl p-8 text-center mt-12">
              <h3 className="text-2xl font-bold text-white mb-4">
                Are you a Supplier?
              </h3>
              <p className="text-green-100 mb-6 max-w-2xl mx-auto">
                Join our marketplace to reach thousands of farmers and veterinarians. List your livestock, products, or services today.
              </p>
              <button className="bg-white text-green-950 px-8 py-3 rounded-full font-medium hover:bg-green-50 transition-colors">
                Become a Seller
              </button>
            </div>
          </div>
        </div>

        {/* Product Details Modal */}
        <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-green-950">
                {selectedProduct?.name}
              </DialogTitle>
              <DialogDescription>
                <div className="mt-4">
                  <div className="relative h-64 w-full mb-4">
                    {selectedProduct && (
                      <Image
                        src={selectedProduct.image}
                        alt={selectedProduct.name}
                        fill
                        className="object-cover rounded-lg"
                      />
                    )}
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">Description</h4>
                      <p className="text-gray-600">{selectedProduct?.description}</p>
                    </div>
                    
                    <Separator />
                    
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Specifications</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {selectedProduct?.specifications && 
                          Object.entries(selectedProduct.specifications).map(([key, value]) => (
                            <div key={key}>
                              <span className="text-sm text-gray-500">{key}:</span>
                              <p className="text-gray-900">{value as string}</p>
                            </div>
                          ))
                        }
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-4">
                      <span className="text-2xl font-bold text-green-950">
                        {selectedProduct?.price}
                      </span>
                      <button className="px-6 py-2 bg-green-950 text-white rounded-full hover:bg-green-900 transition-colors">
                        Contact Seller
                      </button>
                    </div>
                  </div>
                </div>
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}