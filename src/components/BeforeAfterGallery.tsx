"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const cases = [
  {
    title: "Dijital Gülüş Tasarımı (Smile Design)",
    description: "Multidisipliner yaklaşımla 7 günde tamamlanan pembe estetik (diş eti seviyelemesi) ve 10 üye E-max monolitik restorasyon ile elde edilen doğal ve kusursuz görünüm.",
    before: "/gallery/smile_before.png",
    after: "/gallery/smile_after.png"
  },
  {
    title: "Invisalign (Şeffaf Plak) Tedavisi",
    description: "Şiddetli çapraşıklık vakasının, diş çekimi yapılmaksızın 14 aylık dijital ortodonti (şeffaf plak) planlaması sonucunda ideal ark formuna kavuşturulması.",
    before: "/gallery/invisalign_before.png",
    after: "/gallery/invisalign_after.png"
  },
  {
    title: "All-on-6 İmplant Cerrahisi",
    description: "Tam dişsizlik durumundaki misafirimizin, 3D rehberli cerrahi ile tek seansta yerleştirilen 6 adet premium implant ve sabit zirkonyum köprü ile fonksiyon ve estetiğinin geri kazandırılması.",
    before: "/gallery/implant_before.png",
    after: "/gallery/implant_after.png"
  }
];

export default function BeforeAfterGallery() {
  return (
    <section className="py-24 bg-neutral-secondary/20 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div 
            className="max-w-2xl"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block">Değişimi Keşfedin</span>
            <h2 className="mb-6">Gerçek Hastalar, <br/>Gerçek Gülüşler.</h2>
            <p className="text-secondary/70 text-lg font-light">
              Uyguladığımız tedavilerle hastalarımızın hayatında yarattığımız değişime tanık olun.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors group bg-white px-6 py-3 rounded-full shadow-sm border border-neutral-secondary/50">
              Tüm Vakaları İncele
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {cases.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-2xl shadow-depth-1 border border-neutral-secondary/50 overflow-hidden group"
            >
              <div className="relative aspect-[4/3] w-full flex">
                <div className="w-1/2 h-full relative">
                  <Image src={item.before} alt="Before" fill className="object-cover" />
                  <div className="absolute top-4 left-4 bg-black/60 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                    Öncesi
                  </div>
                </div>
                <div className="w-1/2 h-full relative border-l-2 border-white/50">
                  <Image src={item.after} alt="After" fill className="object-cover" />
                  <div className="absolute top-4 right-4 bg-primary/80 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm">
                    Sonrası
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                <p className="text-secondary/70 text-sm leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
