
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Palette, Zap, ShoppingBag, Star, Pencil, Sparkles, ShoppingCart } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import * as React from "react";
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { User } from 'lucide-react';
// CustomCursor is now in RootLayout, so remove import from here
// import CustomCursor from '@/components/shared/CustomCursor'; 

gsap.registerPlugin(ScrollTrigger);

// Placeholder data for showcase items
const showcaseItems = [
  {
    id: 1,
    title: 'AI Designed T-Shirt',
    imageUrl: '/images/clothora/ai-designed-tshirt.png',
    dataAiHint: 'concept t-shirt',
    description: 'A unique t-shirt with an AI-generated concept graphic, perfect for casual wear.',
  },
  {
    id: 2,
    title: 'AI Patterned Pants',
    imageUrl: '/images/clothora/ai-patterned-pants.png',
    dataAiHint: 'patterned pants',
    description: 'Comfortable pants featuring an intricate pattern designed by artificial intelligence.',
  },
  {
    id: 3,
    title: 'AI Generated Shirt',
    imageUrl: '/images/clothora/ai-generated-shirt.png',
    dataAiHint: 'concept shirt',
    description: 'A stylish shirt with a modern, AI-generated design, suitable for various occasions.',
  },
  {
    id: 4,
    title: 'Custom Graphic Tee',
    imageUrl: '/images/clothora/custom-graphic-tee.png',
    dataAiHint: 'graphic tee',
    description: 'Express yourself with a custom graphic tee, brought to life by AI.',
  },
  {
    id: 5,
    title: 'Artistic Print Trousers',
    imageUrl: '/images/clothora/artistic-print-trousers.png',
    dataAiHint: 'artistic trousers',
    description: 'Make a statement with trousers featuring a unique artistic print from our AI.',
  },
];

// Feature data
const features = [
  {
    icon: <Palette className="w-10 h-10 md:w-12 md:h-12 text-primary mb-4" />,
    title: 'AI-Powered Design',
    description: 'Leverage cutting-edge AI to generate unique clothing designs from your text prompts.',
  },
  {
    icon: <Zap className="w-10 h-10 md:w-12 md:h-12 text-primary mb-4" />,
    title: 'Instant Visualization',
    description: 'See your ideas come to life in seconds with our rapid design preview.',
  },
  {
    icon: <ShoppingBag className="w-10 h-10 md:w-12 md:h-12 text-primary mb-4" />,
    title: 'Customize & Order',
    description: 'Fine-tune your design with various options and place your order seamlessly.',
  },
];

// How it works steps
const howItWorksSteps = [
  {
    title: 'Describe Your Vision',
    description: 'Use natural language to tell our AI what kind of clothing you envision. Be as detailed or as creative as you like!',
    icon: <Pencil className="w-10 h-10 md:w-12 md:h-12 text-primary mb-4" />,
  },
  {
    title: 'AI Generates Designs',
    description: 'Our advanced AI interprets your prompt and generates unique, high-quality clothing designs for items like pants or shirts in moments.',
    icon: <Sparkles className="w-10 h-10 md:w-12 md:h-12 text-primary mb-4" />,
  },
  {
    title: 'Customize & Order',
    description: 'Refine the generated design for your shirt, choose your size, color, and other preferences, then place your order.',
    icon: <ShoppingCart className="w-10 h-10 md:w-12 md:h-12 text-primary mb-4" />,
  },
];

// Testimonials data
const testimonials = [
  {
    id: 1,
    quote: "Clothora transformed my vague idea into a stunning reality! The process was so intuitive and fun. I'm already designing my next piece.",
    name: 'Adarsh',
    title: 'Fashion Enthusiast',
    avatarSeed: 'aiAvatarAlex',
    avatar: <User className="w-10 h-10 text-primary" />,
    rating: 5,
    dataAiHint: 'ai portrait',
  },
  {
    id: 2,
    quote: "I never thought I could design my own clothes. Clothora made it incredibly easy. The quality of the generated designs is top-notch!",
    name: 'Rishabh',
    title: 'Creative Hobbyist',
    avatarSeed: 'aiAvatarJamie',
    avatar: <User className="w-10 h-10 text-primary" />,
    rating: 5,
    dataAiHint: 'ai portrait',
  },
  {
    id: 3,
    quote: "As a small boutique owner, Clothora helps me create unique concepts for my collections. It's a game-changer for inspiration.",
    name: 'Michael',
    title: 'Indie Designer',
    avatarSeed: 'aiAvatarCasey',
    avatar: <User className="w-10 h-10 text-primary" />,
    rating: 4,
    dataAiHint: 'ai portrait',
  },
  {
    id: 4,
    quote: "The customization options are fantastic. I finally got the exact retro-futuristic jacket I always dreamed of. Highly recommended!",
    name: 'Satvik',
    title: 'Style Visionary',
    avatarSeed: 'aiAvatarMorgan',
    avatar: <User className="w-10 h-10 text-primary" />,
    rating: 5,
    dataAiHint: 'ai portrait',
  },
  {
    id: 5,
    quote: "Fast, easy, and the results are incredible. Clothora is the future of personalized fashion.",
    name: 'Rachel',
    title: 'Tech Savvy Designer',
    avatarSeed: 'aiAvatarRiley',
    avatar: <User className="w-10 h-10 text-primary" />,
    rating: 5,
    dataAiHint: 'ai portrait',
  },
];


export default function LandingPage() {
  const autoplayPlugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  const heroRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const howItWorksRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Animation
      if (heroRef.current) {
        gsap.from(heroRef.current.children, {
          opacity: 0,
          y: 50,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
        });
         gsap.from(".hero-image", { // Target the image specifically
            opacity: 0,
            scale: 0.9,
            duration: 1,
            delay: 0.5, // Delay slightly after text
            ease: 'power3.out',
        });
      }

      // Section Animations on Scroll
      const sections = [featuresRef, showcaseRef, howItWorksRef, testimonialsRef, ctaRef, footerRef];
      sections.forEach((sectionRef) => {
        if (sectionRef.current) {
          gsap.from(sectionRef.current.querySelectorAll('.animate-on-scroll'), {
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%', 
            },
          });

          const cards = sectionRef.current.querySelectorAll('.hover-animate-card');
          cards.forEach(card => {
            gsap.to(card, { 
              transformOrigin: 'center center',
              ease: 'power2.out',
            });
            card.addEventListener('mouseenter', () => gsap.to(card, { scale: 1.03, duration: 0.3, ease: 'power2.out' }));
            card.addEventListener('mouseleave', () => gsap.to(card, { scale: 1, duration: 0.3, ease: 'power2.out' }));
          });
        }
      });

      const buttons = document.querySelectorAll('.hover-animate-button');
      buttons.forEach(button => {
        button.addEventListener('mouseenter', () => gsap.to(button, { scale: 1.05, duration: 0.2, ease: 'power1.out' }));
        button.addEventListener('mouseleave', () => gsap.to(button, { scale: 1, duration: 0.2, ease: 'power1.out' }));
      });


    }); 

    return () => {
      ctx.revert(); 
    };
  }, []);


  return (
    <>
      {/* CustomCursor is now rendered in RootLayout */}
      <div className="flex flex-col min-h-screen">
        {/* Hero Section */}
        <section ref={heroRef} className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-background via-muted/30 to-background overflow-hidden">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-primary/80 to-accent">
              Welcome to Clothora
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-10 max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto">
              Unleash your creativity and design unique, custom clothing with the power of artificial intelligence. Your style, imagined and realized.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-base md:text-lg py-3 md:py-4 px-8 md:px-10 shadow-lg hover-animate-button" data-cursor-hoverable="true">
              <Link href="/design">
                Start Designing Now <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <div className="mt-12 md:mt-16 hero-image" data-cursor-hoverable="true">
              <Image
                src="https://i.postimg.cc/B6VvSz5X/hero.png"
                alt="Hero image showcasing AI fashion design collage including t-shirts, pants, and shirts"
                width={1200}
                height={600}
                className="rounded-xl shadow-2xl mx-auto"
                data-ai-hint="fashion collage"
                priority
              />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section ref={featuresRef} className="py-12 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 md:mb-12 animate-on-scroll">Why Choose Clothora?</h2>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {features.map((feature, index) => (
                <Card key={index} className="text-center p-6 shadow-lg hover-animate-card animate-on-scroll" data-cursor-hoverable="true">
                  <CardHeader className="items-center p-2 md:p-4">
                    {feature.icon}
                    <CardTitle className="text-xl md:text-2xl mt-2">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-2 md:p-4">
                    <p className="text-muted-foreground text-sm md:text-base">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Showcase Section */}
        <section ref={showcaseRef} className="py-12 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 md:mb-12 animate-on-scroll">Get Inspired by AI Creations</h2>
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[autoplayPlugin.current]}
              className="w-full max-w-xs sm:max-w-xl md:max-w-3xl lg:max-w-5xl xl:max-w-7xl mx-auto animate-on-scroll"
              data-cursor-hoverable="true"
            >
              <CarouselContent className="-ml-1">
                {showcaseItems.map((item) => (
                  <CarouselItem key={item.id} className="pl-1 md:basis-1/2 lg:basis-1/3">
                    <div className="p-1 h-full">
                      <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group transform hover:scale-[1.02] h-full flex flex-col hover-animate-card" data-cursor-hoverable="true">
                        <div className="aspect-[3/4] relative w-full overflow-hidden">
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            layout="fill"
                            objectFit="cover"
                            className="transition-transform duration-500 group-hover:scale-110"
                            data-ai-hint={item.dataAiHint}
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        </div>
                        <CardContent className="p-4 md:p-6 flex-grow">
                          <CardTitle className="text-lg md:text-xl mb-2">{item.title}</CardTitle>
                          <CardDescription className="text-sm">{item.description}</CardDescription>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex hover-animate-button" data-cursor-hoverable="true" />
              <CarouselNext className="hidden sm:flex hover-animate-button" data-cursor-hoverable="true" />
            </Carousel>
          </div>
        </section>

        {/* How It Works Section */}
        <section ref={howItWorksRef} className="py-12 md:py-20 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 animate-on-scroll">How It Works in 3 Easy Steps</h2>
            <div className="grid md:grid-cols-3 gap-8 md:gap-12 text-center">
              {howItWorksSteps.map((step, index) => (
                <div key={index} className="flex flex-col items-center p-4 md:p-6 rounded-lg hover:bg-muted/50 hover:shadow-lg animate-on-scroll hover-animate-card" data-cursor-hoverable="true">
                  <div className="relative mb-4 md:mb-6">
                    {step.icon} {/* Image inside has data-cursor-hoverable="true" */}
                  </div>
                  <h3 className="text-xl md:text-2xl font-semibold mb-2 md:mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm md:text-base">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section ref={testimonialsRef} className="py-12 md:py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 md:mb-12 animate-on-scroll">What Our Creators Say</h2>
             <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[
                  Autoplay({
                    delay: 4000,
                    stopOnInteraction: true,
                    stopOnMouseEnter: true,
                  }),
                ]}
              className="w-full max-w-xs sm:max-w-xl md:max-w-3xl lg:max-w-5xl xl:max-w-7xl mx-auto animate-on-scroll"
              data-cursor-hoverable="true"
            >
              <CarouselContent className="-ml-4">
                {testimonials.map((testimonial) => (
                  <CarouselItem key={testimonial.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                   <div className="p-1 h-full">
                    <Card className="flex flex-col p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full hover-animate-card" data-cursor-hoverable="true">
                      <CardContent className="flex-grow p-0">
                        <div className="flex mb-3">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'text-accent fill-accent' : 'text-muted-foreground/50'}`} />
                          ))}
                        </div>
                        <p className="text-muted-foreground italic mb-4 text-sm">"{testimonial.quote}"</p>
                      </CardContent>
                      <CardHeader className="p-0 mt-auto border-t pt-4">
                        <div className="flex items-center">
                          {typeof testimonial.avatar === 'string' ? (
                            <Image src={testimonial.avatar} alt={`${testimonial.name} - AI generated avatar`} width={40} height={40} className="rounded-full mr-3" data-ai-hint={testimonial.dataAiHint} data-cursor-hoverable="true" />
                          ) : (
                            <span className="rounded-full mr-3" data-cursor-hoverable="true">{testimonial.avatar}</span>
                          )}
                          <div>
                            <p className="font-semibold text-sm">{testimonial.name}</p>
                            <p className="text-xs text-muted-foreground">{testimonial.title}</p>
                          </div>
                        </div>
                      </CardHeader>
                    </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex hover-animate-button" data-cursor-hoverable="true" />
              <CarouselNext className="hidden sm:flex hover-animate-button" data-cursor-hoverable="true" />
            </Carousel>
          </div>
        </section>

        {/* Call to Action Section */}
        <section ref={ctaRef} className="py-16 md:py-24 lg:py-32 bg-black text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 animate-on-scroll">Ready to Design Your Masterpiece?</h2>
            <p className="text-lg md:text-xl text-white mb-10 max-w-md md:max-w-2xl mx-auto animate-on-scroll">
              Join thousands of creators bringing their unique fashion ideas to life. Click the button below to start your design journey!
            </p>
            <Button asChild size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground text-base md:text-lg py-3 px-6 sm:px-8 md:py-4 md:px-10 shadow-xl hover-animate-button animate-on-scroll" data-cursor-hoverable="true">
              <Link href="/design">
                Create Your Custom Clothing <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>

        {/* Landing Page Footer Section */}
        <section ref={footerRef} className="py-12 md:py-16 bg-background border-t">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4 animate-on-scroll">Dress Your Imagination</h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto animate-on-scroll">
              At Clothora, we believe fashion is a form of self-expression. Our platform empowers you to bring any design to life, no matter how unique. Start creating today and wear your story.
            </p>
            <div className="flex justify-center items-center flex-wrap gap-4 animate-on-scroll">
                <Image src="/images/clothora/tshirt-sketch.png" alt="AI sketch of a t-shirt design" width={200} height={300} className="rounded-lg shadow-md object-cover animate-on-scroll hover-animate-card" data-ai-hint="tshirt sketch" data-cursor-hoverable="true" />
                <Image src="/images/clothora/denim-fabric-swatch.png" alt="AI generated denim fabric swatch for pants" width={200} height={300} className="rounded-lg shadow-md object-cover hidden sm:block animate-on-scroll hover-animate-card" data-ai-hint="denim swatch" data-cursor-hoverable="true" />
                <Image src="/images/clothora/finished-shirt.png" alt="AI designed finished shirt" width={200} height={300} className="rounded-lg shadow-md object-cover hidden md:block animate-on-scroll hover-animate-card" data-ai-hint="finished shirt" data-cursor-hoverable="true" />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

