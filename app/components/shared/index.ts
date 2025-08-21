// Layout Components
export { default as MainLayout } from "./main-layout/MainLayout";
export { default as Navbar } from "./navbar/Navbar";

// Animation Components
// export { default as ScrollAnimation } from "./scroll-animation";
export {
  AnimationProvider,
  useAnimation,
} from "./animation-context/AnimationContext";

// Hero Components
export { default as HeroContainer } from "../home-page/banner-container/hero-container/HeroContainer";
export { default as HeroSection } from "../home-page/banner-container/hero-section/HeroSection";
export { default as HeroImage } from "../home-page/banner-container/hero-image";
export { default as HeroHeadline } from "../home-page/banner-container/hero-headline/HeroHeadline";

// UI Components
export { default as CTAButtons } from "../home-page/banner-container/cta-buttons/CTAButtons";
// export { default as CircularImage } from "./circular-image";
// export { default as OverlayCard } from "./overlay-card";

// Feature Components
export { default as FeatureSection } from "../home-page/feature-container/feature-section/FeatureSection";
export { default as FeatureHeadline } from "../home-page/feature-container/feature-headline/FeatureHeadline";
export { default as FeatureGrid } from "../home-page/feature-container/feature-grid/FeatureGrid";
export { default as FeatureCard } from "../home-page/feature-container/feature-card/FeatureCard";

// Promo Components
export { default as PromoSection } from "../home-page/promo-container/promo-section/PromoSection";
export { default as PromoHeadline } from "../home-page/promo-container/promo-headline/PromoHeadline";
export { default as PromoContent } from "../home-page/promo-container/promo-content/PromoContent";
export { default as PromoButton } from "../home-page/promo-container/promo-button/PromoButton";

// Promo Banner Components
export { default as PromoBannerSection } from "../home-page/promo-banner-container/promo-banner-section/PromoBannerSection";
export { default as PromoBanner } from "../home-page/promo-container/promo-banner/PromoBanner";

// FAQ Components
export { default as FAQSection } from "../home-page/faq-container/faq-section/FAQSection";

// Specialist Components
export { default as SpecialistSection } from "../home-page/specialist-container/specialist-section/SpecialistSection";
export { default as SpecialistHeadline } from "../home-page/specialist-container/specialist-headline/SpecialistHeadline";
export { default as SpecialistGrid } from "../home-page/specialist-container/specialist-grid/SpecialistGrid";
export { default as SpecialistCard } from "../home-page/specialist-container/specialist-card/SpecialistCard";
export { default as SpecialistButton } from "../home-page/specialist-container/specialist-button/SpecialistButton";

// Testimonial Components
export { default as TestimonialSection } from "../home-page/testimonial-container/testimonial-section/TestimonialSection";
export { default as TestimonialHeadline } from "../home-page/testimonial-container/testimonial-headline/TestimonialHeadline";
export { default as TestimonialGrid } from "../home-page/testimonial-container/testimonial-grid/TestimonialGrid";
export { default as LargeTestimonialCard } from "../home-page/testimonial-container/large-testimonial-card/LargeTestimonialCard";
export { default as SmallTestimonialCard } from "../home-page/testimonial-container/small-testimonial-card/SmallTestimonialCard";
