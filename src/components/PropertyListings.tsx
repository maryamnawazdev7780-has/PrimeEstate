import { useState } from "react";
import { motion } from "motion/react";
import { Search, Filter as FilterIcon } from "lucide-react";
import { PROPERTIES } from "../constants";
import PropertyCard from "./PropertyCard";

interface PropertyListingsProps {
  limit?: number;
}

export default function PropertyListings({ limit }: PropertyListingsProps) {
  const [filter, setFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "House", "Apartment", "Villa", "Penthouse"];

  let filteredProperties = PROPERTIES.filter((p) => {
    const matchesCategory = filter === "All" || p.category === filter;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (limit) {
    filteredProperties = filteredProperties.slice(0, limit);
  }

  return (
    <section id="properties" className="py-24 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <span className="text-yellow-500 font-bold uppercase tracking-widest text-sm">Our Portfolio</span>
            <h2 className="text-4xl md:text-5xl font-bold text-blue-950 leading-tight">
              Exclusive <span className="text-blue-900 italic font-serif">Properties</span> <br />
              For You
            </h2>
          </motion.div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
            {/* Search Bar */}
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search location, title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-900/20 transition-all shadow-sm"
              />
            </div>
            
            {/* Filter Toggle (Desktop) */}
            <div className="hidden lg:flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-gray-200 shadow-sm">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                    filter === cat ? "bg-blue-950 text-white shadow-lg" : "text-gray-500 hover:text-blue-950"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property, index) => (
            <PropertyCard key={property.id} property={property} index={index} />
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg font-medium">No properties found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  );
}
