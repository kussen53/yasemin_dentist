"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

const values = [
  "Estetik ve Fonksiyonun Uyumu: Sadece güzel görünen değil, biyolojik olarak sağlıklı ve uzun ömürlü sonuçlar hedeflenir.",
  "Dijital Diş Hekimliği: 3D ağız içi tarayıcılar ve dijital gülüş tasarımı (Digital Smile Design) ile hata payı sıfıra indirilir.",
  "Şeffaf İletişim: Sürpriz maliyetler olmadan, tedavi planının her adımı misafirimizle şeffafça paylaşılır.",
  "Konfor Odaklı Atmosfer: Klinik stresinden uzak, Dental Spa konseptinde rahatlatıcı bir tedavi deneyimi."
];

export default function Philosophy() {
  return (
    <section className="py-24 bg-neutral">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            className="flex-1 relative w-full aspect-[4/3] lg:aspect-square"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1.0] }}
          >
            <div className="absolute inset-0 bg-accent/10 rounded-[2rem] transform translate-x-4 translate-y-4"></div>
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1000&auto=format&fit=crop"
              alt="Clean modern clinic interior"
              fill
              className="object-cover rounded-[2rem] shadow-depth-1 relative z-10"
            />
          </motion.div>

          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.1, 0.25, 1.0] }}
          >
            <h2 className="mb-6 text-primary">Maltepe'nin Kalbinde,<br/>Kalıcı Sağlık ve Estetik Vizyonu.</h2>
            <p className="text-secondary/80 mb-8 leading-relaxed">
              Misyonumuz; diş hekimliği dünyasında estetik, fonksiyon ve sağlığı kusursuz bir dengeyle birleştirmektir. Tedavilerimizi uygularken, en kaliteli biyolojik materyalleri (E-max, Monolitik Zirkonyum vb.) tercih ediyor ve kanıta dayalı hekimlik pratiğiyle kalıcı çözümler üretiyoruz.
            </p>
            
            <div className="space-y-4">
              {values.map((value, index) => {
                const [title, desc] = value.split(': ');
                return (
                  <div key={index} className="flex items-start gap-4">
                    <CheckCircle2 className="text-highlight mt-1 shrink-0" size={24} />
                    <p className="text-secondary/90 font-medium">
                      <strong className="text-primary">{title}:</strong> <span className="font-light">{desc}</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
