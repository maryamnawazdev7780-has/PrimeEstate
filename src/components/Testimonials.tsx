import { motion } from "motion/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Quote, Star } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Robert Fox",
    role: "Home Owner",
    content: "PrimeEstate helped me find my dream home in Malibu. The process was seamless and the team was incredibly professional.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Jane Cooper",
    role: "Investor",
    content: "As an investor, I value efficiency and market knowledge. PrimeEstate delivers both in spades. Highly recommended!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Guy Hawkins",
    role: "Business Owner",
    content: "The attention to detail and luxury portfolio at PrimeEstate is unmatched. They truly understand what high-end living means.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <span className="text-yellow-500 font-bold uppercase tracking-widest text-sm">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-blue-950 leading-tight">
            What Our <span className="text-blue-900 italic font-serif">Clients</span> Say
          </h2>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
          className="pb-16"
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={item.name}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 h-full flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                      ))}
                    </div>
                    <Quote className="w-10 h-10 text-blue-50/50" />
                  </div>
                  <p className="text-gray-600 text-lg italic leading-relaxed">
                    "{item.content}"
                  </p>
                </div>
                
                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-gray-50">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-full object-cover shadow-lg border-2 border-white"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-blue-950">{item.name}</h4>
                    <p className="text-sm text-gray-500 font-medium">{item.role}</p>
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
