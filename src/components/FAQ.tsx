"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircleQuestion } from "lucide-react";
import clsx from "clsx";

const faqs = [
  {
    question: "İlk muayene (konsültasyon) süreciniz nasıl işliyor?",
    answer: "İlk görüşmemiz tamamen tanısaldır. 3D panoramik röntgeniniz ve ağız içi tarayıcılarla elde edilen dijital verileriniz ışığında, estetik ve medikal beklentilerinizi dinliyoruz. Siz kahvenizi yudumlarken, size özel en uygun tedavi alternatiflerini ve şeffaf maliyet planlamasını birlikte oluşturuyoruz."
  },
  {
    question: "İmplant tedavisi ağrılı bir süreç midir?",
    answer: "Kliniğimizde uygulanan dijital cerrahi rehber (guide) teknolojisi sayesinde implant işlemleri, diş eti kesilmeden (dikişsiz) milimetrik hassasiyetle gerçekleştirilir. Bu sayede operasyon sırasında hiçbir ağrı hissetmezsiniz ve işlem sonrası iyileşme süreci son derece hızlı ve konforlu geçer."
  },
  {
    question: "Dijital Gülüş Tasarımı (Zirkonyum/E-max) ne kadar sürer?",
    answer: "Geleneksel ölçü yöntemlerini kullanmadan, tamamen dijital iş akışıyla ilerliyoruz. Kişiye özel gülüş tasarımınız laboratuvar ortamında milimetrik olarak üretilir. Vakaya göre değişmekle birlikte, hayalinizdeki doğal gülüşe genellikle 2-3 seansta (ortalama 5-7 gün içinde) kavuşursunuz."
  },
  {
    question: "Diş hekimi fobisi (korkusu) olan hastalar için yaklaşımınız nedir?",
    answer: "Kliniğimizin Dental Spa konsepti, tamamen kaygıyı azaltmak üzerine kurgulanmıştır. Şefkatli ve empatik yaklaşımımızla adım adım ilerliyor, her aşamada sizi bilgilendiriyoruz. İhtiyaç duyan misafirlerimiz için sedasyon (bilinçli uyku) seçenekleri ile tedavileri tek seansta, hiçbir şey hatırlamadan tamamlıyoruz."
  },
  {
    question: "Tedavilerde kullanılan materyallerin kalitesi nasıl garanti ediliyor?",
    answer: "Uyguladığımız tüm implant ve protetik (kaplama) materyaller, dünyaca kabul görmüş, FDA onaylı ve sertifikalı premium markalardan oluşmaktadır. İşlem sonrasında kullanılan materyallerin orijinal garanti sertifikaları size teslim edilir ve periyodik kontrollerle tedavinizin uzun ömrü kliniğimizin güvencesi altındadır."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-bl-[100%] z-0 blur-3xl"></div>
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="sticky top-24"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <MessageCircleQuestion className="text-accent" size={24} />
              </div>
              <h2 className="mb-6">Aklınıza Takılanlar</h2>
              <p className="text-secondary/70 text-lg font-light leading-relaxed mb-8">
                Tedavilerimiz, süreçlerimiz veya kliniğimiz hakkında en çok merak edilen soruları sizin için derledik. Farklı bir sorunuz varsa bizimle iletişime geçmekten çekinmeyin.
              </p>
              <a href="#contact" className="inline-flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors">
                Bize Soru Sorun &rarr;
              </a>
            </motion.div>
          </div>

          <div className="lg:w-2/3">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={clsx(
                    "bg-neutral/30 backdrop-blur-sm rounded-2xl border transition-all duration-300 overflow-hidden",
                    openIndex === index ? "border-accent/40 shadow-depth-2" : "border-neutral-secondary/50 shadow-sm hover:border-primary/20 hover:shadow-depth-1"
                  )}
                >
                  <button
                    className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    aria-expanded={openIndex === index}
                  >
                    <span className={clsx(
                      "font-bold text-lg transition-colors",
                      openIndex === index ? "text-accent" : "text-primary"
                    )}>
                      {faq.question}
                    </span>
                    <div className={clsx(
                      "w-8 h-8 rounded-full flex items-center justify-center transition-colors flex-shrink-0 ml-4",
                      openIndex === index ? "bg-accent text-white" : "bg-primary/5 text-primary"
                    )}>
                      {openIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 text-secondary/80 font-light leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
