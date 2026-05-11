import { getFeaturedProduct } from "@/data/products";
import { Hero } from "@/components/home/Hero";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Storytelling } from "@/components/home/Storytelling";
import { Features } from "@/components/home/Features";
import { VideoShowcase } from "@/components/home/VideoShowcase";
import { SocialProof } from "@/components/home/SocialProof";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  const featured = getFeaturedProduct();
  return (
    <>
      <Hero product={featured} />
      <AnnouncementBar />
      <Storytelling product={featured} />
      <Features />
      <VideoShowcase />
      <FeaturedProducts />
      <SocialProof />
      <CTASection />
    </>
  );
}
