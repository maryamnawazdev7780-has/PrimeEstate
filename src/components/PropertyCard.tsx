import { motion } from "motion/react";
import { MapPin, Bed, Bath, Square, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Property } from "../types";
import { formatPrice } from "../lib/utils";

interface PropertyCardProps {
  property: Property;
  index: number;
  key?: string;
}

export default function PropertyCard({ property, index }: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -10 }}
      className="group relative bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 transition-all duration-500 hover:shadow-blue-900/10"
    >
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden">
        <motion.img
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.8 }}
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1 bg-blue-950 text-white text-xs font-bold rounded-full uppercase tracking-wider">
            {property.type}
          </span>
          <span className="px-3 py-1 bg-yellow-500 text-blue-950 text-xs font-bold rounded-full uppercase tracking-wider">
            {property.category}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-xl text-white font-bold text-lg shadow-lg">
            {formatPrice(property.price)}
            {property.type === "Rent" && <span className="text-xs font-normal opacity-70"> / mo</span>}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-4">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-blue-950 group-hover:text-blue-800 transition-colors">
            {property.title}
          </h3>
          <div className="flex items-center gap-1 text-gray-500 text-sm">
            <MapPin className="w-4 h-4 text-yellow-500" />
            {property.location}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
          <div className="flex flex-col items-center gap-1">
            <Bed className="w-5 h-5 text-blue-900" />
            <span className="text-xs font-bold text-gray-900">{property.beds} Beds</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Bath className="w-5 h-5 text-blue-900" />
            <span className="text-xs font-bold text-gray-900">{property.baths} Baths</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Square className="w-5 h-5 text-blue-900" />
            <span className="text-xs font-bold text-gray-900">{property.sqft} sqft</span>
          </div>
        </div>

        <Link to={`/property/${property.id}`}>
          <motion.button
            whileHover={{ x: 5 }}
            className="w-full py-3 bg-gray-50 text-blue-950 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-950 hover:text-white transition-all duration-300"
          >
            View Details <ChevronRight className="w-4 h-4" />
          </motion.button>
        </Link>
      </div>
    </motion.div>
  );
}
