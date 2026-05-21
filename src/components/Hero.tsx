"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Calendar, Star, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] flex items-center justify-center pt-32 pb-20 overflow-hidden bg-neutral">
      {/* Parallax Background */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        <Image
          src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=2000&auto=format&fit=crop"
          alt="Modern Dental Clinic Interior Istanbul"
          fill
          className="object-cover opacity-15"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-br from-neutral via-neutral/90 to-neutral/40"></div>
      </motion.div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        <motion.div 
          className="flex-1 text-center lg:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-accent/20 mb-8 shadow-sm">
            <Star size={14} className="text-accent fill-accent" />
            <span className="text-sm font-medium text-primary tracking-wide uppercase">Yeni Nesil Diş Hekimliği</span>
          </div>
          
          <h1 className="mb-6">
            Mükemmel Gülüşün, <br />
            <span className="text-gradient-gold">Sanat ve Bilimle Buluştuğu Nokta.</span>
          </h1>
          <p className="text-secondary/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
            Sıradan bir diş tedavisinin ötesinde; estetik diş hekimliği ve en güncel dijital teknolojilerle tasarlanmış, kişiye özel gülüş deneyimi. Maltepe'deki butik kliniğimizde özgüveninizi yeniden keşfedin.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center gap-3 bg-primary text-white px-8 py-4 rounded-full font-medium hover:shadow-depth-2 hover:scale-[1.02] transition-all duration-300 ease-out-custom group"
            >
              Randevu Talebi Oluştur
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#services" 
              className="inline-flex items-center justify-center gap-2 bg-white/50 backdrop-blur-md text-primary border border-primary/20 px-8 py-4 rounded-full font-medium hover:bg-white hover:border-primary/40 transition-all duration-300 ease-out-custom"
            >
              Uzmanlık Alanlarımız
            </a>
          </div>

          <div className="mt-12 flex items-center justify-center lg:justify-start gap-8 opacity-80">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-accent" size={24} />
              <span className="text-sm font-medium">Uluslararası Standartlar</span>
            </div>
            <div className="w-px h-8 bg-primary/20"></div>
            <div className="flex items-center gap-2">
              <Calendar className="text-accent" size={24} />
              <span className="text-sm font-medium">Dijital İş Akışı</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          className="flex-1 w-full max-w-lg lg:max-w-none relative"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative w-full aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-depth-3 border-4 border-white/40">
            <Image
              src="/hero_image_user.png"
              alt="Healthy beautiful smile"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
