"use client";

import { motion } from "framer-motion";
import { Microscope, ScanFace, ActivitySquare, Sparkles } from "lucide-react";
import Image from "next/image";

const technologies = [
  {
    icon: ScanFace,
    title: "3D Dijital Tarayıcı",
    description: "Geleneksel ölçü alma yöntemlerine son. Dijital tarayıcılarımızla ağız içinizin 3 boyutlu modelini saniyeler içinde çıkarıyoruz."
  },
  {
    icon: ActivitySquare,
    title: "Panoramik & Tomografik Röntgen",
    description: "Diş ve çene yapınızı en ince ayrıntısına kadar inceleyerek, implant ve gömülü diş operasyonlarında sıfır hata payı hedefliyoruz."
  },
  {
    icon: Microscope,
    title: "Dental Mikroskop",
    description: "Kanal tedavilerinde gözle görülemeyen detayları 25 kata kadar büyüterek, tedavinin başarı oranını maksimize ediyoruz."
  },
  {
    icon: Sparkles,
    title: "Lazer Diş Hekimliği",
    description: "Ağrısız, kanamasız ve dikişsiz diş eti tedavileri ile iyileşme sürecinizi hızlandırıyoruz."
  }
];

export default function Technology() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            className="flex-1 w-full"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-depth-2">
              <Image 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1000&auto=format&fit=crop"
                alt="Modern Dental Technology"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 mix-blend-multiply"></div>
              
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg border border-white/40">
                <p className="font-heading text-xl text-primary font-bold mb-2">Modern Klinik Altyapısı</p>
                <p className="text-secondary/70 text-sm">Uluslararası standartlarda sterilizasyon ve tedavi kalitesi.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block">Teknoloji & Donanım</span>
            <h2 className="mb-6">Geleceğin Diş Hekimliği, Bugün Sizinle.</h2>
            <p className="text-secondary/70 mb-10 text-lg font-light leading-relaxed">
              Tedavi süreçlerinizi hızlandırmak, ağrıyı minimuma indirmek ve kusursuz sonuçlar elde etmek için kliniğimizi en son teknoloji cihazlarla donattık.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {technologies.map((tech, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center flex-shrink-0">
                    <tech.icon size={24} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary mb-2">{tech.title}</h3>
                    <p className="text-secondary/60 text-sm leading-relaxed">{tech.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
