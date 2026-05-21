"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const services = [
  {
    image: "/services/implant.png",
    title: "Dijital İmplantoloji & All-on-4/6",
    description: "Eksik dişlerin telafisinde, 3D tomografi destekli cerrahi rehberlerle milimetrik hassasiyetle uygulanan ömür boyu garantili titanyum çözümler. Konforlu ve hızlı iyileşme süreci."
  },
  {
    image: "/services/smile.png",
    title: "Kişiselleştirilmiş Gülüş Tasarımı",
    description: "Yüz hatlarınız, dudak dinamikleriniz ve karakteriniz analiz edilerek dijital ortamda planlanan estetik mükemmeliyet. Tedaviye başlamadan önce bitmiş halini görün."
  },
  {
    image: "/services/crown.png",
    title: "E-max & Monolitik Zirkonyum",
    description: "Işık geçirgenliği en üst düzeyde olan, metal içermeyen biyouyumlu restorasyonlarla, kendi dişlerinizden ayırt edilemeyen, doğal ve uzun ömürlü mükemmel sonuçlar."
  },
  {
    image: "/services/aligner.png",
    title: "Şeffaf Plak (Telsiz Ortodonti)",
    description: "Günlük yaşantınızdan ve estetiğinizden ödün vermeden, tamamen şeffaf ve çıkarılabilir plaklarla (Invisalign konsepti) uygulanan konforlu çapraşık diş tedavisi."
  },
  {
    image: "/services/endo.png",
    title: "Endodonti (Kök Kanal Tedavisi)",
    description: "Gelişmiş döner alet sistemleri ve apeks bulucu cihazlarla, iltihaplı dişlerin çekimden kurtarılarak ağrısız ve tek seansta fonksiyonuna geri döndürüldüğü mikro tedaviler."
  },
  {
    image: "/services/gums.png",
    title: "Periodontoloji (Pembe Estetik)",
    description: "Gülüşünüzün çerçevesi olan diş etlerinizdeki asimetrilerin ve koyu renklenmelerin, cerrahi olmayan modern lazer teknolojisiyle hızlı ve ağrısız olarak şekillendirilmesi."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-white">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-bl-[100%] z-0 blur-3xl"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block">Uzmanlık Alanlarımız</span>
            <h2 className="mb-6">Kişiselleştirilmiş Modern Diş Tedavileri</h2>
            <p className="text-secondary/70 text-lg font-light">
              Sağlıklı ve estetik bir gülüş için, en güncel teknolojiler ve uzman kadromuzla yanınızdayız.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              <div className="bg-white rounded-[2rem] p-4 shadow-depth-1 hover:shadow-depth-3 transition-all duration-500 border border-neutral-secondary/40 h-full flex flex-col hover:-translate-y-2">
                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-6">
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
                  
                  {/* Image */}
                  <Image 
                    src={service.image} 
                    alt={service.title} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out-custom"
                  />
                  
                  {/* Float button on hover */}
                  <div className="absolute bottom-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-primary translate-y-16 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 z-20 shadow-lg group-hover:text-accent">
                    <ArrowRight size={20} className="-rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                  </div>
                </div>
                
                <div className="px-4 pb-4 flex flex-col flex-grow">
                  <h3 className="text-xl mb-3 text-primary font-bold group-hover:text-accent transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-secondary/70 font-light flex-grow leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
