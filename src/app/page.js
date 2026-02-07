import Image from "next/image";
import HeroSection from "../../components/HeroSection";
import ContactSection from "../../components/ContactSection";
import ProductSection from "../../components/ProductSection";
import VideoSection from "../../components/VideoSection";
import BenefitSection from "../../components/BenefitSection";
import HowToUseSection from "../../components/HowToUseSection";
import WhyBuySection from "../../components/WhyBuySection";
import CheckOutSection from "../../components/CheckOutSection";
import ReviewsSection from "../../components/ReviewsSection";
import Footer from "../../components/Footer";

export default function Home() {
  return (
    <main>
      <HeroSection></HeroSection>
      <ContactSection></ContactSection>
      <ProductSection></ProductSection>
      <VideoSection></VideoSection>
      <BenefitSection></BenefitSection>
      <HowToUseSection></HowToUseSection>
      <WhyBuySection></WhyBuySection>
      <CheckOutSection></CheckOutSection>
      <ReviewsSection></ReviewsSection>
      <Footer></Footer>
    </main>
  );
}
