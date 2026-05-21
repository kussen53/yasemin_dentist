"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Adınız en az 2 karakter olmalıdır."),
  email: z.string().email("Geçerli bir e-posta adresi giriniz."),
  phone: z.string().min(10, "Geçerli bir telefon numarası giriniz."),
  message: z.string().min(10, "Mesajınız en az 10 karakter olmalıdır."),
});

type FormData = z.infer<typeof formSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      // API call to send email
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        reset();
        setTimeout(() => setSubmitSuccess(false), 5000);
      } else {
        alert("Bir hata oluştu, lütfen daha sonra tekrar deneyin.");
      }
    } catch (error) {
      console.error(error);
      alert("Bir hata oluştu, lütfen daha sonra tekrar deneyin.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-neutral-secondary/20 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block">İletişim & Ulaşım</span>
            <h2 className="mb-6">Sizi Kliniğimize Bekliyoruz.</h2>
            <p className="text-secondary/70 text-lg font-light">
              Sorularınız, ücretsiz ön muayene talepleriniz veya randevu planlaması için bizimle anında iletişime geçebilirsiniz.
            </p>
          </motion.div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          <motion.div 
            className="flex-1 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bg-white p-8 rounded-3xl shadow-depth-1 border border-neutral-secondary/50 space-y-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full z-0"></div>
              
              <h3 className="text-2xl font-bold text-primary relative z-10">İletişim Bilgilerimiz</h3>
              
              <div className="space-y-6 relative z-10">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div className="pt-1">
                    <p className="font-bold text-primary mb-1">Klinik Adresi</p>
                    <p className="text-secondary/70 text-sm leading-relaxed">Cevizli, Tugay Yolu Cd.<br/>Piazza Konut No : 69 B, Maltepe/İstanbul</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div className="pt-1">
                    <p className="font-bold text-primary mb-1">Telefon</p>
                    <a href="tel:+902163706279" className="text-secondary/70 text-sm hover:text-accent transition-colors">
                      (0216) 370 62 79
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div className="pt-1">
                    <p className="font-bold text-primary mb-1">E-posta</p>
                    <a href="mailto:info@yaseminulusansoyman.com" className="text-secondary/70 text-sm hover:text-accent transition-colors">
                      info@yaseminulusansoyman.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div className="pt-1">
                    <p className="font-bold text-primary mb-1">Çalışma Saatleri</p>
                    <p className="text-secondary/70 text-sm">Pzt - Cts: 10:30 - 17:00</p>
                    <p className="text-secondary/70 text-sm">Pazar: Kapalı</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-64 rounded-3xl overflow-hidden shadow-depth-1 border border-neutral-secondary/50 relative">
              <iframe 
                src="https://maps.google.com/maps?q=Di%C5%9F%20Hekimi%20Yasemin%20Ulusan%20Soyman&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Klinik Konumu"
              ></iframe>
            </div>
          </motion.div>

          <motion.div 
            className="flex-1 bg-white p-8 md:p-10 rounded-3xl shadow-depth-2 border border-primary/10"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-2xl font-bold text-primary mb-2">Hızlı Randevu Talebi</h3>
            <p className="text-secondary/70 text-sm mb-8">Formu doldurun, asistanlarımız sizi en kısa sürede arasın.</p>
            
            {submitSuccess && (
              <div className="mb-6 p-4 bg-green-50 text-green-800 rounded-xl border border-green-200 text-sm font-medium flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                Talebiniz alındı. Kısa süre içinde dönüş yapacağız.
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-primary mb-2">Ad Soyad</label>
                <input
                  id="name"
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-secondary/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent bg-neutral-secondary/10 transition-all text-sm"
                  placeholder="Örn: Ayşe Yılmaz"
                  {...register("name")}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.name.message}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="block text-sm font-bold text-primary mb-2">Telefon</label>
                  <input
                    id="phone"
                    type="tel"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-secondary/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent bg-neutral-secondary/10 transition-all text-sm"
                    placeholder="05XX XXX XX XX"
                    {...register("phone")}
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.phone.message}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-primary mb-2">E-posta (İsteğe Bağlı)</label>
                  <input
                    id="email"
                    type="email"
                    className="w-full px-4 py-3 rounded-xl border border-neutral-secondary/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent bg-neutral-secondary/10 transition-all text-sm"
                    placeholder="ornek@email.com"
                    {...register("email")}
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.email.message}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-primary mb-2">Şikayetiniz veya Talebiniz</label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-neutral-secondary/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent bg-neutral-secondary/10 resize-none transition-all text-sm"
                  placeholder="Kısaca belirtiniz..."
                  {...register("message")}
                ></textarea>
                {errors.message && <p className="text-red-500 text-xs mt-1.5 font-medium">{errors.message.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed shadow-depth-1 hover:shadow-depth-2 hover:-translate-y-1 ease-out-custom flex items-center justify-center gap-2 mt-2"
              >
                {isSubmitting ? "Gönderiliyor..." : (
                  <>
                    Talebi Gönder <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
