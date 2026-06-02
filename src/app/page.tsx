"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Box, Building, Calendar, Feather, Recycle, Sparkles, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="small"
        sizing="mediumLargeSizeMediumTitles"
        background="circleGradient"
        cardStyle="outline"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Collections",
          id: "#collections",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Locations",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Indenim"
    />
  </div>

  <div id="home" data-section="home">
      <HeroCarouselLogo
      logoText="Indenim"
      description="Discover curated clothing collections and lifestyle products at Indenim. Shop in-store at TRC Indenim Termez or explore our latest styles online."
      buttons={[
        {
          text: "Shop Now",
          href: "#collections",
        },
        {
          text: "Visit Us Today",
          href: "#faq",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-caucasian-ladies-their-20s-wear-shirts-pants-posing-while-sitting-studio-pink-background-elegant-style-fashion-trends_197531-31991.jpg?_wi=1",
          imageAlt: "Modern fashion store interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/school-scene-with-queer-teens_23-2150379345.jpg?_wi=1",
          imageAlt: "People shopping for clothes",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/spring-marketing-sales_23-2151949779.jpg?_wi=1",
          imageAlt: "Denim collection display",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-smiling-photographer-girl-taking-photos-using-her-retro-camera_158538-1374.jpg",
          imageAlt: "Fashion models on a runway",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-girl-white-top-making-purchases-clothes-store-with-sale-clothes-rack-background-young-lady-happily-looking-aside-while-taking-credit-card-shopping-bags-from-shop-assistant_574295-3542.jpg",
          imageAlt: "Customer service in store",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/woman-standing-with-shopping-bags_1157-33432.jpg",
          imageAlt: "Accessories display",
        },
      ]}
      autoplayDelay={4000}
      showDimOverlay={true}
    />
  </div>

  <div id="collections" data-section="collections">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="two-columns-alternating-heights"
      useInvertedBackground={true}
      products={[
        {
          id: "1",
          name: "Classic Denim Jacket",
          price: "$89.99",
          imageSrc: "http://img.b2bpic.net/free-photo/full-length-shot-emotional-lady-jeans-standing-with-peace-sign-brick-wall-pretty-shapely-woman-denim-attire-posing-street-near-wall_197531-5046.jpg",
          imageAlt: "Classic Denim Jacket",
        },
        {
          id: "2",
          name: "Elegant Floral Midi Dress",
          price: "$129.99",
          imageSrc: "http://img.b2bpic.net/free-photo/fashion-girls-city_1157-17200.jpg",
          imageAlt: "Elegant Floral Midi Dress",
        },
        {
          id: "3",
          name: "Urban Graphic Tee",
          price: "$34.99",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-portrait-with-flowers_23-2148830410.jpg",
          imageAlt: "Urban Graphic Tee",
        },
        {
          id: "4",
          name: "High-Waisted Pleated Skirt",
          price: "$79.99",
          imageSrc: "http://img.b2bpic.net/free-photo/funny-crazy-glamor-stylish-sexy-smiling-beautiful-blond-young-woman-model-pink-hipster-clothes-studio_158538-13287.jpg",
          imageAlt: "High-Waisted Pleated Skirt",
        },
        {
          id: "5",
          name: "Premium Slim-Fit Trousers",
          price: "$99.99",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-man-with-laptop-walking-street_23-2147860918.jpg",
          imageAlt: "Premium Slim-Fit Trousers",
        },
        {
          id: "6",
          name: "Chic Jumpsuit with Belt",
          price: "$119.99",
          imageSrc: "http://img.b2bpic.net/free-photo/two-fashionable-women-stylish-clothes-sunglasses-posing-middle-business-urban-district_613910-10922.jpg",
          imageAlt: "Chic Jumpsuit with Belt",
        },
      ]}
      title="Our Latest Arrivals"
      description="Step into style with our newest collections, featuring the freshest trends and timeless pieces designed to elevate your wardrobe."
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Modern Denim Essentials",
          description: "Discover our signature denim collection, blending classic comfort with contemporary cuts and washes. Perfect for everyday style.",
          icon: Box,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/line-three-different-zips_23-2148212677.jpg",
              imageAlt: "Denim fabric close up",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/attractive-stylish-casual-student-girl-denim-jacket-with-coffee-textbooks-thoughtfully-looking-away-outdoor_574295-1379.jpg",
              imageAlt: "Woman in denim jeans",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/modern-caucasian-ladies-their-20s-wear-shirts-pants-posing-while-sitting-studio-pink-background-elegant-style-fashion-trends_197531-31991.jpg?_wi=2",
          imageAlt: "high quality denim fabric close up",
        },
        {
          title: "Sustainable & Ethical Fashion",
          description: "We are committed to sourcing environmentally friendly materials and partnering with ethical manufacturers, ensuring fashion that feels good and does good.",
          icon: Recycle,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-packing_23-2148975570.jpg",
              imageAlt: "Eco friendly fabric",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/happy-adult-women-taking-selfie_23-2148385691.jpg",
              imageAlt: "Diverse people smiling",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/school-scene-with-queer-teens_23-2150379345.jpg?_wi=2",
          imageAlt: "high quality denim fabric close up",
        },
        {
          title: "Exclusive Seasonal Updates",
          description: "Stay ahead of trends with our regularly updated seasonal collections, featuring limited-edition pieces inspired by global fashion capitals.",
          icon: Sparkles,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/craftsman-tailoring-studio_482257-84190.jpg",
              imageAlt: "Tailoring workshop",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/fashion-industry-showcases-elegant-garment-collection-stage-generated-by-ai_188544-17006.jpg",
              imageAlt: "Fashion runway show",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/spring-marketing-sales_23-2151949779.jpg?_wi=2",
          imageAlt: "high quality denim fabric close up",
        },
      ]}
      title="Curated Styles for Every Occasion"
      description="Explore our diverse range of clothing and accessories, meticulously selected to offer the perfect blend of comfort, style, and durability. From casual chic to elegant evening wear, Indenim has something for everyone."
      tag="Our Collections"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="Our Story"
      title="Indenim: Where Style Meets Heritage"
      description="Founded on a passion for quality and contemporary design, Indenim brings a unique fashion experience to Tashkent and Termez. We believe in clothing that not only looks good but feels good, empowering our customers to express their individuality."
      subdescription="With a commitment to sourcing the finest materials and curating collections that reflect global trends while honoring local tastes, Indenim is more than a store—it's a destination for modern elegance."
      icon={Sparkles}
      imageSrc="http://img.b2bpic.net/free-photo/ai-generated-modern-styled-entryway_23-2150692253.jpg"
      imageAlt="Modern Indenim store interior"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "years",
          value: "10+",
          title: "Years in Fashion",
          description: "A decade of bringing modern styles to our community.",
          icon: Calendar,
        },
        {
          id: "customers",
          value: "50K+",
          title: "Happy Customers",
          description: "Serving a growing base of fashion-conscious individuals.",
          icon: Users,
        },
        {
          id: "stores",
          value: "2",
          title: "Store Locations",
          description: "Proudly serving Tashkent and Termez with unique collections.",
          icon: Building,
        },
        {
          id: "collections",
          value: "20+",
          title: "Unique Collections",
          description: "Curated selections updated seasonally to inspire your style.",
          icon: Feather,
        },
      ]}
      title="Indenim By The Numbers"
      description="Our journey is defined by passion, quality, and the trust of our valued customers. We're proud of the milestones that reflect our commitment to excellence."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Dilara K.",
          role: "Fashion Enthusiast",
          testimonial: "Indenim always has the latest trends with incredible quality. My go-to store for everything stylish in Tashkent!",
          imageSrc: "http://img.b2bpic.net/free-photo/stylish-casual-hipster-girl-cap-glasses-jeans-wear-listening-music-from-headphones-mobile-phone-against-large-graffiti-wall_627829-7735.jpg",
          imageAlt: "Dilara K. testimonial",
        },
        {
          id: "2",
          name: "Aziz J.",
          role: "Local Entrepreneur",
          testimonial: "Found the perfect blend of casual and chic. The staff at Termez is always so helpful and welcoming. Highly recommend!",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-stylish-young-african-man-standing-against-city-skyline_23-2148151906.jpg",
          imageAlt: "Aziz J. testimonial",
        },
        {
          id: "3",
          name: "Elena P.",
          role: "Travel Blogger",
          testimonial: "As a visitor, I was impressed by the unique selection at Indenim. A true gem for fashion lovers in Uzbekistan!",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-city_1157-16548.jpg",
          imageAlt: "Elena P. testimonial",
        },
        {
          id: "4",
          name: "Temur S.",
          role: "Student",
          testimonial: "Great prices for premium quality. Indenim makes it easy to stay trendy without breaking the bank. Love their denim!",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-funny-expression_1194-3033.jpg",
          imageAlt: "Temur S. testimonial",
        },
        {
          id: "5",
          name: "Gulnara M.",
          role: "Retail Manager",
          testimonial: "The collections are fresh, diverse, and always on point. Indenim truly understands modern fashion for our region.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-woman-standing-near-window-talking-mobile-phone_23-2147974633.jpg",
          imageAlt: "Gulnara M. testimonial",
        },
      ]}
      title="What Our Customers Say"
      description="Hear from our community about their Indenim experience. We are dedicated to providing exceptional service and quality fashion."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Tashkent Fashion Week",
        "Uzbek Textile Co.",
        "Central Asian Style",
        "Silk Road Designs",
        "Artisan Wear",
        "Trendsetters Magazine",
        "Modern Bazaar",
        "Urban Chic Collective",
      ]}
      title="Partnering for Style"
      description="We collaborate with leading local designers and complementary brands to bring you exclusive collections and enhance your shopping experience at Indenim."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "Where are your stores located?",
          content: "Indenim has two flagship stores: one in Tashkent (exact address and landmarks) and one at TRC Indenim Termez (exact address and landmarks).",
        },
        {
          id: "2",
          title: "What are your store hours?",
          content: "Our stores in Tashkent and Termez are open from 10:00 AM to 8:00 PM, Monday to Saturday, and 11:00 AM to 7:00 PM on Sundays. Holiday hours may vary.",
        },
        {
          id: "3",
          title: "Do you offer online shopping?",
          content: "Currently, our website primarily showcases our collections. We are actively working on expanding our online shopping capabilities for your convenience. Please sign up for our newsletter for updates!",
        },
        {
          id: "4",
          title: "What are your return and exchange policies?",
          content: "We offer returns and exchanges for unworn items with original tags and receipt within 14 days of purchase. Please visit our stores for assistance.",
        },
        {
          id: "5",
          title: "Is parking available at your locations?",
          content: "Yes, ample parking is available at both our Tashkent and Termez store locations. Please follow the signs for designated customer parking.",
        },
      ]}
      sideTitle="Your Questions, Answered"
      sideDescription="Find quick answers to common questions about our stores, collections, and services. If you can't find what you're looking for, feel free to contact us directly."
      faqsAnimation="slide-up"
      textPosition="left"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Get in Touch with Indenim"
      description="Whether you have a question about our collections, need directions to our stores, or want to provide feedback, we're here to help. Reach out to us through the form below or visit us directly at our Tashkent or Termez locations."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone Number (Optional)",
          required: false,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 4,
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/exclusive-offer-with-discount_23-2151912078.jpg"
      imageAlt="Indenim store exterior"
      mediaAnimation="slide-up"
      mediaPosition="right"
      buttonText="Send Message"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Home",
              href: "#home",
            },
            {
              label: "Collections",
              href: "#collections",
            },
            {
              label: "New Arrivals",
              href: "#collections",
            },
          ],
        },
        {
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Customer Reviews",
              href: "#testimonials",
            },
            {
              label: "Brand Partners",
              href: "#social-proof",
            },
          ],
        },
        {
          items: [
            {
              label: "Store Locations",
              href: "#faq",
            },
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
          ],
        },
      ]}
      logoText="Indenim"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
