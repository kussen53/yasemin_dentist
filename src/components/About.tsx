"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Coffee, Heart } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-neutral relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-16">
          <motion.div 
            className="flex-1"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 text-accent mb-4">
              <Heart size={16} className="fill-accent" />
              <span className="uppercase tracking-widest text-sm font-bold">Klinik Vizyonumuz</span>
            </div>
            <h2 className="mb-6">Sıradan Bir Tedavinin Ötesinde,<br/>Kişiselleştirilmiş Bir Deneyim.</h2>
            
            <div className="space-y-6 text-secondary/80 font-light text-lg leading-relaxed mb-8">
              <p>
                Diş hekimliğini sadece tıbbi bir süreç değil, kişiye özel bir sanat formu olarak görüyoruz. Dr. Yasemin Ulusan Soyman liderliğindeki uzman kadromuzla, modern diş hekimliğinin tüm olanaklarını huzurlu ve steril bir atmosferde sizlere sunuyoruz.
              </p>
              <p>
                Bizim için her misafirimiz benzersizdir; bu yüzden standart prosedürler yerine, sadece size özel tasarlanmış tedavi protokolleri uyguluyoruz. Sağlığınızı uluslararası standartlarda korurken, estetik beklentilerinizi dijital iş akışımızla en üst düzeyde karşılıyoruz.
              </p>
              <p className="font-medium text-primary flex items-center gap-3 bg-primary/5 p-4 rounded-xl border border-primary/10">
                <Coffee className="text-accent shrink-0" size={24} />
                <span>Diş hekimi korkusunu geride bıraktıran şefkatli yaklaşımımızla tanışmanız için sizi kliniğimize davet ediyoruz. Önce kahvemizi içelim, sonra özgüvenle gülümsemenizi tasarlayalım.</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center bg-primary text-white px-8 py-4 rounded-full font-medium hover:shadow-depth-2 hover:-translate-y-1 transition-all duration-300 ease-out-custom"
              >
                Tanışma Randevusu Alın
              </a>
              <div className="flex items-center gap-4 px-6 py-2">
                <div className="w-12 h-12 rounded-full border-2 border-accent p-1">
                  <Image 
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=150&auto=format&fit=crop" 
                    alt="Dr. Yasemin Ulusan Soyman" 
                    width={40} height={40} 
                    className="rounded-full object-cover w-full h-full"
                  />
                </div>
                <div>
                  <p className="font-bold text-primary text-sm leading-tight">Dr. Yasemin Ulusan Soyman</p>
                  <p className="text-secondary/60 text-xs">Kurucu Diş Hekimi</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 relative w-full max-w-md mx-auto aspect-[3/4]"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute inset-0 border-2 border-accent/30 rounded-[2.5rem] transform -translate-x-6 translate-y-6"></div>
            <div className="absolute inset-0 bg-primary/5 rounded-[2.5rem] transform translate-x-4 -translate-y-4"></div>
            <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden shadow-depth-2">
              <Image
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1000&auto=format&fit=crop"
                alt="Dr. Yasemin Ulusan Soyman"
                fill
                className="object-cover relative z-10"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent z-20"></div>
            </div>
            
            <motion.div 
              className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-depth-2 z-30 flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-highlight">
                10+
              </div>
              <div className="text-sm font-medium text-secondary/80 leading-tight">
                Yıllık Klinik<br/>Mükemmeliyet
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
