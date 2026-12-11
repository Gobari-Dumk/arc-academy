import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { Curriculum } from "@/components/sections/Curriculum";
import { Method } from "@/components/sections/Method";
import { Evidence } from "@/components/sections/Evidence";
import { Different } from "@/components/sections/Different";
import { ProductPreview } from "@/components/sections/ProductPreview";
import { Pricing } from "@/components/sections/Pricing";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <BrandIntro />
        <Curriculum />
        <Method />
        <Evidence />
        <Different />
        <ProductPreview />
        <Pricing />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
