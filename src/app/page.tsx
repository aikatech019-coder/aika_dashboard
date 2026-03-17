import Hero from "@/components/Hero";
import CollectionGallery from "@/components/CollectionGallery";
import About from "@/components/About";
import InquiryForm from "@/components/InquiryForm";

export default function Home() {
  return (
    <>
      <Hero />
      <CollectionGallery />
      <About />
      <InquiryForm />

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ClothingStore",
            name: "AIKA",
            description:
              "Curated fashion collections — where timeless elegance meets contemporary design.",
            url: "https://aikafashion.com",
            sameAs: ["https://instagram.com/aikafashion"],
            makesOffer: {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Curated Fashion Collection",
                category: "Clothing & Accessories",
              },
            },
          }),
        }}
      />
    </>
  );
}
