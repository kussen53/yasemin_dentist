"use client";

import { motion } from "framer-motion";
import { Star, CheckCircle, ArrowRight } from "lucide-react";
import Image from "next/image";

const testimonials = [
  {
    name: "Ayşe KAYA",
    date: "1 hafta önce",
    quote: "Dişçi korkum yüzünden yıllardır ertelediğim tedavilerimi Yasemin Hanım'ın nazik ve sabırlı yaklaşımıyla hiç acı hissetmeden tamamladım. İşinde uzman, ilgili ve hastalarına gerçekten değer veren bir hekim.",
  },
  {
    name: "Murat TUNÇ",
    date: "1 ay önce",
    quote: "Kliniğin temizliği ve modernliği içeri girer girmez güven veriyor. İmplant sürecim başından sonuna kadar kusursuz ilerledi. Zorlu tedaviyi sürekli açıklama yaparak kolay atlattırdılar.",
  },
  {
    name: "Zeynep YILMAZ",
    date: "2 ay önce",
    quote: "Kızımın ilk diş hekimi deneyimiydi. Yasemin Hanım'ın çocuklara yaklaşımı o kadar içten ki, kızım bir sonraki randevuyu sabırsızlıkla bekliyor. Fiyatlar açısından da çok şeffaflar.",
  },
  {
    name: "Serhat S.",
    date: "3 ay önce",
    quote: "Kliniğin temizliği, çalışanların güler yüzü, doktorun ilgisi ve aldığım hizmet çok güzeldi. Birçok problemi (kanal-diş çekimi-kaplama) güven veren çalışması ile çözdük.",
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-neutral-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div 
            className="max-w-2xl"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1 text-accent bg-accent/10 px-3 py-1.5 rounded-full">
                <Star size={14} className="fill-accent" />
                <span className="text-sm font-bold text-primary">5.0 Mükemmel</span>
              </div>
              <span className="text-secondary/60 text-sm font-medium tracking-wide flex items-center gap-1">
                <CheckCircle size={14} className="text-highlight" /> Trustindex Onaylı
              </span>
            </div>
            <h2>Güvenle Gülümseyen<br />Hastalarımız</h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a href="https://google.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors group">
              Tüm Yorumları Oku 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-depth-1 border border-neutral-secondary/50 hover:shadow-depth-2 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-primary text-sm leading-tight">{testimonial.name}</p>
                    <p className="text-secondary/50 text-xs mt-0.5">{testimonial.date}</p>
                  </div>
                </div>
                {/* Simulated Google Icon */}
                <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-[10px] font-bold pb-0.5">
                  G
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-[#fbbc04] fill-[#fbbc04]" />
                ))}
              </div>
              
              <p className="text-secondary/80 text-sm leading-relaxed flex-grow">
                {testimonial.quote}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
