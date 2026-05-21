"use client";

import { motion } from "framer-motion";
import { ClipboardList, Stethoscope, HeartHandshake, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "Muayene & Teşhis",
    description: "İlk randevunuzda ağız içi kamera ve dijital röntgen ile durumunuzu birlikte inceliyoruz."
  },
  {
    icon: Stethoscope,
    title: "Kişiye Özel Planlama",
    description: "Beklentilerinizi dinliyor, estetik ve sağlık için en ideal tedavi rotasını oluşturuyoruz."
  },
  {
    icon: HeartHandshake,
    title: "Ağrısız Tedavi",
    description: "Modern anestezi teknikleriyle, tedavinizin her saniyesinde konforunuzu garanti altına alıyoruz."
  },
  {
    icon: ShieldCheck,
    title: "Takip & Gülümseme",
    description: "Tedavi bittiğinde sizi unutmuyor, düzenli kontrollerle kalıcı gülüşünüzü koruyoruz."
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-white relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl z-0 pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block">Sıfır Stres</span>
            <h2 className="mb-6">Sağlıklı Bir Gülüşe<br/>Giden Yolculuğunuz</h2>
            <p className="text-secondary/70 text-lg font-light">
              Kliniğimizden içeri adım attığınız andan itibaren şeffaf, özenli ve sadece size özel planlanan bir süreç deneyimleyeceksiniz.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative">
          {/* Connecting Dashed Line - Desktop Only */}
          <div className="hidden lg:block absolute top-12 left-[12%] right-[12%] h-[2px] border-t-2 border-dashed border-primary/20 -z-10"></div>

          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative w-24 h-24 mb-8">
                {/* Number Badge */}
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-accent text-white rounded-full flex items-center justify-center font-bold text-sm z-20 shadow-lg">
                  {index + 1}
                </div>
                
                {/* Icon Container */}
                <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center shadow-depth-1 border border-neutral-secondary/50 text-primary z-10 relative group-hover:-translate-y-2 group-hover:shadow-depth-2 transition-all duration-300 group-hover:border-primary/20">
                  <step.icon size={36} strokeWidth={1.5} className="group-hover:text-accent transition-colors duration-300" />
                </div>
                
                {/* Glowing shadow beneath icon */}
                <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              </div>
              
              <h3 className="text-xl mb-4 font-bold text-primary">{step.title}</h3>
              <p className="text-secondary/70 text-sm leading-relaxed font-light">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
