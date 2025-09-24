import CategoriesSection from "@/components/home/CategoriesSection";
import HomeFooter from "@/components/home/HomeFooter";
import MainSlider from "@/components/home/MainSlider";
import ProductsSection from "@/components/home/ProductsSection";

export default function Home() {
  return (
    <>
      <MainSlider />
      <CategoriesSection />
      <ProductsSection />
      <HomeFooter />

    </>
  );
}

