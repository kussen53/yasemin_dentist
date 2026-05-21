import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Technology from "@/components/Technology";
import BeforeAfterGallery from "@/components/BeforeAfterGallery";
import Philosophy from "@/components/Philosophy";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import Script from "next/script";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dentist",
        "@id": "https://yaseminulusansoyman.com",
        "name": "Diş Hekimi Yasemin Ulusan Soyman",
        "image": "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=1000&auto=format&fit=crop",
        "telephone": "+905550000000",
        "url": "https://yaseminulusansoyman.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Cevizli Mah. Tugay Yolu Cad. No:1",
          "addressLocality": "Maltepe",
          "addressRegion": "İstanbul",
          "addressCountry": "TR"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 40.916173,
          "longitude": 29.136009
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            "opens": "09:00",
            "closes": "19:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Saturday"],
            "opens": "09:00",
            "closes": "15:00"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "İlk muayenede neler yapılıyor?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "İlk muayenenizde detaylı bir ağız içi kontrolünüz yapılır, gerekirse röntgen çekilir. Diş ve diş eti sağlığınız değerlendirilerek size özel bir tedavi planı oluşturulur."
            }
          },
          {
            "@type": "Question",
            "name": "İmplant tedavisi ne kadar sürer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "İmplantın çene kemiğine kaynama süresi genellikle 2-3 ay sürer. Bu sürecin ardından kalıcı protezler yerleştirilir. Ancak her hastanın kemik yapısına göre bu süre değişebilir."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <Script
        id="json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow">
          <Hero />
          <Services />
          <Technology />
          <BeforeAfterGallery />
          <Philosophy />
          <Testimonials />
          <About />
          <Process />
          <FAQ />
          <Contact />
        </main>
        <Footer />
        <FloatingContact />
      </div>
    </>
  );
}
