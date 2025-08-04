import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight } from 'lucide-react';
import { SERVICES, TESTIMONIALS } from '@/lib/constants';
import AiTipsForm from '@/components/ai-tips-form';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <AITipsSection />
      <TestimonialsSection />
      <CtaSection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative h-[60vh] min-h-[500px] w-full bg-primary text-primary-foreground">
      <Image
        src="https://placehold.co/1920x1080"
        alt="Person looking at a sunset"
        layout="fill"
        objectFit="cover"
        className="opacity-20"
        data-ai-hint="motivational landscape"
      />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
        <h1 className="font-headline text-5xl font-bold md:text-7xl">
          Unlock Your Potential
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl">
          At Fly Coaching, we empower you to break barriers, achieve your goals,
          and soar to new heights in your personal and professional life.
        </p>
        <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="/contact">Start Your Journey <ArrowRight className="ml-2 h-5 w-5" /></Link>
        </Button>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-32">
      <div className="container mx-auto grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-headline text-4xl font-bold">About Fly Coaching</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We are a team of certified professionals dedicated to helping you navigate challenges and seize opportunities. Our tailored approach ensures you receive the guidance you need to thrive.
          </p>
          <Button asChild variant="link" className="mt-4 pl-0 text-lg text-primary">
            <Link href="/about">Learn More About Us <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
        <div className="relative h-80 w-full">
          <Image
            src="https://placehold.co/600x400"
            alt="Team collaborating"
            className="rounded-lg object-cover shadow-xl"
            layout="fill"
            data-ai-hint="team meeting"
          />
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="bg-primary/5 py-20 lg:py-32">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">Our Services</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We offer a range of services designed to meet your unique needs and goals.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.slice(0, 3).map((service) => (
            <Card key={service.title} className="flex transform flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="flex-row items-center gap-4">
                <service.icon className="h-10 w-10 text-primary" />
                <div>
                  <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                  <CardDescription className="text-lg font-bold text-accent">{service.price}</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p>{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" variant="outline">
            <Link href="/services">View All Services</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function AITipsSection() {
  return (
    <section id="ai-tips" className="py-20 lg:py-32">
      <div className="container mx-auto grid grid-cols-1 items-center gap-12 md:grid-cols-2">
        <div className="relative h-96 w-full">
          <Image 
            src="https://placehold.co/600x450" 
            alt="Abstract AI visualization" 
            className="rounded-lg object-cover shadow-xl"
            layout="fill"
            data-ai-hint="abstract technology"
          />
        </div>
        <div>
          <h2 className="font-headline text-4xl font-bold">Get AI-Powered Pro Tips</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Leverage the power of AI to get instant, actionable coaching tips. Enter a topic you're struggling with and our smart assistant will provide you with best practices.
          </p>
          <div className="mt-6">
            <AiTipsForm />
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-primary/5 py-20 lg:py-32">
      <div className="container mx-auto">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold">What Our Clients Say</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Real stories from people we've helped on their journey to success.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.slice(0, 3).map((testimonial) => (
            <Card key={testimonial.name} className="flex flex-col justify-between">
              <CardContent className="pt-6">
                <p className="italic">"{testimonial.quote}"</p>
              </CardContent>
              <CardHeader>
                <div className="flex items-center">
                  <Avatar>
                    <AvatarImage src={testimonial.avatarUrl} alt={testimonial.name} data-ai-hint="professional headshot" />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="ml-4">
                    <CardTitle className="text-base font-bold">{testimonial.name}</CardTitle>
                    <CardDescription>{testimonial.title}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section id="contact" className="py-20 lg:py-32">
      <div className="container mx-auto text-center">
        <h2 className="font-headline text-4xl font-bold">Ready to Fly?</h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Your journey towards a more fulfilling life and career starts with a single step. Let's take it together.
        </p>
        <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
          <Link href="/contact">Start Here <ArrowRight className="ml-2 h-5 w-5" /></Link>
        </Button>
      </div>
    </section>
  );
}
