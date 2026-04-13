import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { MapPin, Bed, Bath, Square, ChevronLeft, Phone, Mail, CheckCircle } from "lucide-react";
import { PROPERTIES } from "../constants";
import { formatPrice } from "../lib/utils";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function PropertyDetails() {
  const { id } = useParams();
  const property = PROPERTIES.find((p) => p.id === id);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-blue-950">Property Not Found</h2>
          <Link to="/properties" className="text-blue-900 font-bold hover:underline">
            Back to All Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <Link to="/properties" className="inline-flex items-center gap-2 text-gray-500 font-bold hover:text-blue-950 transition-colors mb-8">
          <ChevronLeft className="w-5 h-5" /> Back to All Properties
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Gallery */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Swiper
                modules={[Navigation, Pagination]}
                navigation
                pagination={{ clickable: true }}
                className="h-[500px]"
              >
                {property.gallery.map((img, i) => (
                  <SwiperSlide key={i}>
                    <img
                      src={img}
                      alt={`${property.title} - ${i + 1}`}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold text-blue-950">{property.title}</h1>
                  <div className="flex items-center gap-2 text-gray-500 font-medium">
                    <MapPin className="w-5 h-5 text-yellow-500" />
                    {property.location}
                  </div>
                </div>
                <div className="text-3xl font-bold text-blue-900 bg-blue-50 px-8 py-4 rounded-2xl border border-blue-100">
                  {formatPrice(property.price)}
                  {property.type === "Rent" && <span className="text-sm font-normal opacity-70"> / mo</span>}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-8 py-8 border-y border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 rounded-2xl">
                    <Bed className="w-6 h-6 text-blue-900" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-950">{property.beds}</p>
                    <p className="text-sm text-gray-500 font-medium uppercase tracking-widest">Beds</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 rounded-2xl">
                    <Bath className="w-6 h-6 text-blue-900" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-950">{property.baths}</p>
                    <p className="text-sm text-gray-500 font-medium uppercase tracking-widest">Baths</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 rounded-2xl">
                    <Square className="w-6 h-6 text-blue-900" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-blue-950">{property.sqft}</p>
                    <p className="text-sm text-gray-500 font-medium uppercase tracking-widest">sqft</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-blue-950">Description</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {property.description}
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-blue-950">Features</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-gray-700 font-medium">
                      <CheckCircle className="w-5 h-5 text-yellow-500" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Agent Card */}
            <div className="bg-blue-950 text-white p-8 rounded-3xl shadow-2xl space-y-8">
              <div className="text-center space-y-4">
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-white/10 shadow-xl"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xl font-bold">{property.agent.name}</h4>
                  <p className="text-white/60 font-medium uppercase tracking-widest text-xs">Property Agent</p>
                </div>
              </div>

              <div className="space-y-4">
                <button className="w-full py-4 bg-yellow-500 text-blue-950 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-yellow-400 transition-all">
                  <Phone className="w-5 h-5" /> Call Agent
                </button>
                <button className="w-full py-4 bg-white/10 text-white rounded-2xl font-bold border border-white/20 flex items-center justify-center gap-2 hover:bg-white/20 transition-all">
                  <Mail className="w-5 h-5" /> Email Agent
                </button>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 space-y-4">
              <h4 className="text-xl font-bold text-blue-950">Location Map</h4>
              <div className="w-full h-64 bg-gray-200 rounded-2xl flex items-center justify-center">
                <span className="text-gray-400 font-bold uppercase tracking-widest text-xs">Map Placeholder</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
