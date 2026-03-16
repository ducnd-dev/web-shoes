import { HeroBanner } from "@/components/home/HeroBanner";
import { HomeCategories } from "@/components/home/HomeCategories";
import { HomeFeatured } from "@/components/home/HomeFeatured";
import { HomeTrending } from "@/components/home/HomeTrending";
import { HomePromo } from "@/components/home/HomePromo";
import { HomeNewsletter } from "@/components/home/HomeNewsletter";
import { AnimatedSection } from "@/components/home/AnimatedSection";

export default function Home() {
  return (
    <>
      <HeroBanner />
      <AnimatedSection>
        <HomeCategories />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <HomeFeatured />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <HomeTrending />
      </AnimatedSection>
      <AnimatedSection delay={0.05}>
        <HomePromo />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <HomeNewsletter />
      </AnimatedSection>
    </>
  );
}
