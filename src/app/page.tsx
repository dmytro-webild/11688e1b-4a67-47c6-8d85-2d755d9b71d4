"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TeamCardEleven from '@/components/sections/team/TeamCardEleven';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLarge"
        background="floatingGradient"
        cardStyle="solid"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Specialists",
          id: "#team",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
      ]}
      brandName="Riyadh Dental Excellence"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "gradient-bars",
      }}
      title="Premium Dental Care Trusted by Riyadh"
      description="Experience dentistry designed for your comfort. Expert specialists, transparent treatment plans, and results that exceed expectations."
      testimonials={[
        {
          name: "Khalid A.",
          handle: "@khalid",
          testimonial: "Exceptional service and clinical expertise. The team made me feel completely at ease.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/female-patient-sitting-writing-clipboard_107420-73986.jpg?_wi=1",
          imageAlt: "luxurious modern dental treatment room",
        },
        {
          name: "Sarah M.",
          handle: "@sarah",
          testimonial: "The best dental experience in Riyadh. Truly professional.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-male-dentist-room-with-medical-equipment-background_613910-15236.jpg?_wi=1",
          imageAlt: "dentist in professional attire clinical setting",
        },
        {
          name: "Ahmed F.",
          handle: "@ahmed",
          testimonial: "Transparent pricing and world-class care.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-doctor-uniform-hospital_23-2148733958.jpg?_wi=1",
          imageAlt: "professional dentist portrait male",
        },
        {
          name: "Layla O.",
          handle: "@layla",
          testimonial: "I finally found a dentist I trust completely.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/female-doctor-standing-with-arms-crossed-clinic_107420-65658.jpg?_wi=1",
          imageAlt: "female dentist portrait high resolution",
        },
        {
          name: "Omar K.",
          handle: "@omar",
          testimonial: "Highly recommended for all your dental needs in Riyadh.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-doctor-sitting-isolated-grey_651396-917.jpg?_wi=1",
          imageAlt: "dental clinic specialist portrait",
        },
      ]}
      buttons={[
        {
          text: "Book Appointment",
          href: "#contact",
        },
        {
          text: "Message on WhatsApp",
          href: "https://wa.me/yournumber",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/female-patient-sitting-writing-clipboard_107420-73986.jpg?_wi=2"
      imageAlt="Serene dental clinic treatment room"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-mid-adult-man-sitting-chair-by-dentist-clinic_662251-2558.jpg",
          alt: "Patient 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/happy-doctor-informing-senior-patient-about-health-insurance-options-consultations-clinic_637285-1891.jpg",
          alt: "Patient 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-smiling-young-female-dentist-standing-by-teenage-girl-clinic_662251-2519.jpg",
          alt: "Patient 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-adult-working-social-integration-workspace_23-2149341144.jpg",
          alt: "Patient 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-doctor-uniform-hospital_23-2148733958.jpg",
          alt: "Patient 5",
        },
      ]}
      avatarText="Trusted by 500+ Patients"
      marqueeItems={[
        {
          type: "text",
          text: "State-of-the-art Technology",
        },
        {
          type: "text",
          text: "Internationally Certified",
        },
        {
          type: "text",
          text: "Patient-Centric Care",
        },
        {
          type: "text",
          text: "Modern Sterilization",
        },
        {
          type: "text",
          text: "Transparent Pricing",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Clinical Excellence, Designed for You"
      description="Our clinic integrates international standards with a calm, patient-first approach. From cosmetic enhancements to restorative procedures, we provide comprehensive solutions within a facility built for maximum comfort and sterility."
      imageSrc="http://img.b2bpic.net/free-photo/handsome-male-dentist-room-with-medical-equipment-background_613910-15236.jpg?_wi=2"
      imageAlt="Our modern clinical treatment facility"
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardEleven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      groups={[
        {
          id: "group-1",
          groupTitle: "Clinical Leadership",
          members: [
            {
              id: "d1",
              title: "Dr. Omar",
              subtitle: "Chief Surgeon",
              detail: "15+ years experience in restorative implantology.",
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-doctor-uniform-hospital_23-2148733958.jpg?_wi=2",
            },
            {
              id: "d2",
              title: "Dr. Sarah",
              subtitle: "Orthodontic Specialist",
              detail: "Advanced expertise in clear aligner technology.",
              imageSrc: "http://img.b2bpic.net/free-photo/female-doctor-standing-with-arms-crossed-clinic_107420-65658.jpg?_wi=2",
            },
            {
              id: "d3",
              title: "Dr. Faisal",
              subtitle: "Cosmetic Expert",
              detail: "Renowned for smile transformations.",
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-doctor-sitting-isolated-grey_651396-917.jpg?_wi=2",
            },
            {
              id: "d4",
              title: "Dr. Hana",
              subtitle: "Periodontics Lead",
              detail: "Specialist in gum health and complex care.",
              imageSrc: "http://img.b2bpic.net/free-photo/professional-medical-development-scientist-laboratory_482257-10502.jpg?_wi=1",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/professional-medical-development-scientist-laboratory_482257-10502.jpg?_wi=2",
          imageAlt: "cosmetic dentist portrait professional",
        },
      ]}
      title="Meet Our Dental Specialists"
      description="Led by internationally trained experts, our team is dedicated to precise care and artistic results."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          title: "Perfect Result",
          quote: "The cosmetic work was seamless and perfectly executed.",
          name: "Hassan M.",
          role: "Finance Director",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-mid-adult-man-sitting-chair-by-dentist-clinic_662251-2558.jpg",
        },
        {
          id: "t2",
          title: "Highly Recommend",
          quote: "The entire process was painless and very clear.",
          name: "Nora S.",
          role: "Architect",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-doctor-informing-senior-patient-about-health-insurance-options-consultations-clinic_637285-1891.jpg",
        },
        {
          id: "t3",
          title: "Great Experience",
          quote: "I appreciate the attention to detail and patient care.",
          name: "Fahad K.",
          role: "Consultant",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-young-female-dentist-standing-by-teenage-girl-clinic_662251-2519.jpg",
        },
        {
          id: "t4",
          title: "Expert Team",
          quote: "The most professional dental team in the city.",
          name: "Amira H.",
          role: "Marketing Head",
          imageSrc: "http://img.b2bpic.net/free-photo/young-adult-working-social-integration-workspace_23-2149341144.jpg?_wi=1",
        },
        {
          id: "t5",
          title: "Excellent Service",
          quote: "I was nervous initially, but the staff was so gentle.",
          name: "Yousef A.",
          role: "Entrepreneur",
          imageSrc: "http://img.b2bpic.net/free-photo/young-adult-working-social-integration-workspace_23-2149341144.jpg?_wi=2",
        },
      ]}
      title="Trusted by Riyadh Professionals"
      description="Hear from our patients about their experiences with our team."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "Do you offer financing?",
          content: "Yes, we provide transparent, phased payment plans.",
        },
        {
          id: "q2",
          title: "Are your treatments international standard?",
          content: "Absolutely. We adhere to the highest global safety protocols.",
        },
        {
          id: "q3",
          title: "How long is a consultation?",
          content: "Typically 30-45 minutes depending on the complexity.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-stomatologist-speaking-video-camera-sitting-chair-dental-clinic-with-assistent-background-dentistry-doctor-looking-webcam-explaining-treatment-while-nurse-is-talking-with-patient_482257-13315.jpg"
      title="Frequently Asked Questions"
      description="Clear answers about our procedures and clinic policies."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Clinic",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Specialists",
              href: "#team",
            },
            {
              label: "Booking",
              href: "#contact",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Riyadh Dental Excellence"
      bottomRightText="All rights reserved"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
