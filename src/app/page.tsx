"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Award, Star, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="layered-gradient"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="LUXE"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "canvas-reveal",
      }}
      title="Elegance Redefined."
      description="Experience unparalleled craftsmanship and sophisticated design tailored for the discerning individual."
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-composition-flowers-interior-room_169016-5468.jpg"
      imageAlt="Luxury lifestyle scene"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/still-life-flowers-with-decorative-objects-living-room_169016-6353.jpg",
          alt: "still life flowers with decorative objects in the living room",
        },
        {
          src: "http://img.b2bpic.net/free-photo/warm-pendant-lamp-cozy-bedroom-soft-glow_169016-70924.jpg",
          alt: "Warm pendant lamp in a cozy bedroom soft glow",
        },
        {
          src: "http://img.b2bpic.net/free-photo/flower-vase-modern-interior_23-2151928969.jpg",
          alt: "Flower vase in modern interior",
        },
        {
          src: "http://img.b2bpic.net/free-photo/living-room-with-blue-sofa-vase-flowers-coffee-table_123827-23874.jpg",
          alt: "A living room with a blue sofa and a vase of flowers on a coffee table.",
        },
        {
          src: "http://img.b2bpic.net/free-photo/stylish-sexy-woman-dressed-elegant-tuxedo-suit-walking-city-summer-spring-day_285396-8001.jpg",
          alt: "Stylish sexy woman dressed in elegant tuxedo suit walking in city on summer spring day",
        },
      ]}
      avatarText="Trusted by over 5,000 design enthusiasts"
      marqueeItems={[
        {
          type: "text",
          text: "Timeless Heritage",
        },
        {
          type: "text",
          text: "Bespoke Quality",
        },
        {
          type: "text",
          text: "Global Excellence",
        },
        {
          type: "text",
          text: "Sustainable Luxury",
        },
        {
          type: "text",
          text: "Artisan Precision",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Our Heritage"
      description={[
        "Founded on the principles of timeless quality and modern innovation, we create experiences that resonate with elegance.",
        "Our commitment to excellence ensures every detail is meticulously curated to perfection.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyOne
      useInvertedBackground={false}
      title="Signature Features"
      description="Discover what sets our craftsmanship apart from the ordinary."
      accordionItems={[
        {
          id: "f1",
          title: "Artisan Craftsmanship",
          content: "Every piece is handcrafted by master artisans to ensure supreme quality.",
        },
        {
          id: "f2",
          title: "Sustainable Luxury",
          content: "We prioritize ethical sourcing and environmentally conscious production.",
        },
        {
          id: "f3",
          title: "Bespoke Service",
          content: "Tailored experiences designed to meet your individual requirements.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/artisan-doing-woodcutting_23-2150600768.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      textboxLayout="split"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Signature Vase",
          price: "$1,200",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-modern-vases-curtain_23-2149681150.jpg",
        },
        {
          id: "p2",
          name: "Silk Throw",
          price: "$850",
          imageSrc: "http://img.b2bpic.net/free-photo/set-decorative-pillows-scandinavian-minimalist-style_169016-10960.jpg",
        },
        {
          id: "p3",
          name: "Leather Journal",
          price: "$450",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-arrangement-with-books-drink_23-2148917224.jpg",
        },
        {
          id: "p4",
          name: "Ceramic Bowl",
          price: "$300",
          imageSrc: "http://img.b2bpic.net/free-photo/minimalist-modern-vases-assortment_23-2149681072.jpg",
        },
        {
          id: "p5",
          name: "Gold Fountain Pen",
          price: "$2,500",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-elegant-desk-composition_23-2148975838.jpg",
        },
        {
          id: "p6",
          name: "Artisanal Tray",
          price: "$600",
          imageSrc: "http://img.b2bpic.net/free-photo/everyday-home-utensils-dark-marble-background_58702-17714.jpg",
        },
      ]}
      title="Curated Collections"
      description="Exquisite selections for your lifestyle."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "15+",
          title: "Years",
          description: "Of expertise",
          icon: Award,
        },
        {
          id: "m2",
          value: "5k+",
          title: "Clients",
          description: "Served globally",
          icon: Users,
        },
        {
          id: "m3",
          value: "99%",
          title: "Satisfaction",
          description: "Rating average",
          icon: Star,
        },
      ]}
      title="Our Impact"
      description="Excellence measured by milestones."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "Excellence",
          quote: "Truly remarkable craftsmanship.",
          name: "Elena P.",
          role: "Collector",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-using-mobile-phone-coffee-shop_53876-42686.jpg",
        },
        {
          id: "t2",
          title: "Quality",
          quote: "The attention to detail is unmatched.",
          name: "James W.",
          role: "Architect",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-businessman-smiling_23-2150771071.jpg",
        },
        {
          id: "t3",
          title: "Luxury",
          quote: "A timeless addition to my home.",
          name: "Sophie M.",
          role: "Designer",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-gorgeous-attractive-smiling-woman-dressed-elegant-blue-suit-walking-city_285396-7917.jpg",
        },
        {
          id: "t4",
          title: "Bespoke",
          quote: "Perfectly tailored to my vision.",
          name: "Marcus R.",
          role: "CEO",
          imageSrc: "http://img.b2bpic.net/free-photo/mature-police-officer-workplace_1098-14754.jpg",
        },
        {
          id: "t5",
          title: "Purity",
          quote: "Simply stunning pieces.",
          name: "Anna S.",
          role: "Art Enthusiast",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-unknown-young-man-posing_23-2149417572.jpg",
        },
      ]}
      title="Client Reflections"
      description="Hear from those who experience our luxury."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Shipping",
          content: "We ship globally with insurance.",
        },
        {
          id: "q2",
          title: "Returns",
          content: "Complimentary returns within 30 days.",
        },
        {
          id: "q3",
          title: "Customization",
          content: "Bespoke options are available.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/portrait-woman-talking-phone_23-2148660681.jpg"
      title="Frequently Asked"
      description="Answers to your inquiries."
      faqsAnimation="slide-up"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-static",
      }}
      tag="Inquire"
      title="Let's Connect"
      description="Reach out to start your bespoke journey."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="LUXE"
      copyrightText="© 2025 Luxe Brands."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
