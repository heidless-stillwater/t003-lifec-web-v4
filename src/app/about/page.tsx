import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Award, Target, Users, ArrowRight } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const teamMembers = [
  { name: 'Jane Doe', role: 'Founder & Lead Coach', avatarUrl: 'https://placehold.co/150x150.png', hint: 'professional woman' },
  { name: 'John Smith', role: 'Career Development Expert', avatarUrl: 'https://placehold.co/150x150.png', hint: 'professional man' },
  { name: 'Emily White', role: 'Life & Performance Coach', avatarUrl: 'https://placehold.co/150x150.png', hint: 'smiling woman' },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative h-[40vh] min-h-[300px] w-full bg-primary text-primary-foreground">
        <Image
          src="https://placehold.co/1920x600"
          alt="Wide panoramic view of mountains"
          layout="fill"
          objectFit="cover"
          className="opacity-20"
          data-ai-hint="panoramic landscape"
        />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-headline text-5xl font-bold md:text-6xl">About Fly Coaching</h1>
          <p className="mt-4 max-w-3xl text-lg md:text-xl">
            Our story, our mission, and the team dedicated to your success.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative h-96 w-full">
            <Image
              src="https://placehold.co/600x450"
              alt="A compass pointing towards a direction"
              className="rounded-lg object-cover shadow-xl"
              layout="fill"
              data-ai-hint="compass direction"
            />
          </div>
          <div>
            <h2 className="font-headline text-4xl font-bold">Our Philosophy</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We believe that everyone holds the key to their own potential. Sometimes, all it takes is the right partner to help you find the lock. At Fly Coaching, we don't just offer advice; we build relationships, foster discovery, and provide the tools and support you need to chart your own course to success. Our coaching is a collaborative process, grounded in trust, empathy, and a deep-seated belief in your ability to achieve greatness.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-primary/5 py-20 lg:py-24">
        <div className="container mx-auto text-center">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center">
              <Award className="h-12 w-12 text-accent" />
              <h3 className="mt-4 font-headline text-2xl font-bold">Our Mission</h3>
              <p className="mt-2 text-muted-foreground">To provide exceptional, personalized coaching that empowers individuals and organizations to unlock their full potential and achieve meaningful, lasting success.</p>
            </div>
            <div className="flex flex-col items-center">
              <Target className="h-12 w-12 text-accent" />
              <h3 className="mt-4 font-headline text-2xl font-bold">Our Vision</h3>
              <p className="mt-2 text-muted-foreground">To be the most trusted and impactful coaching partner, creating a world where everyone has the clarity and confidence to pursue their passions and goals.</p>
            </div>
            <div className="flex flex-col items-center">
              <Users className="h-12 w-12 text-accent" />
              <h3 className="mt-4 font-headline text-2xl font-bold">Our Values</h3>
              <p className="mt-2 text-muted-foreground">We are guided by integrity, a commitment to growth, deep empathy, and a passion for empowering others on their unique journeys.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container mx-auto text-center">
          <h2 className="font-headline text-4xl font-bold">Meet Our Team</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A collective of passionate, experienced, and certified coaches.
          </p>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
            {teamMembers.map((member) => (
              <div key={member.name} className="flex flex-col items-center">
                <Avatar className="h-32 w-32">
                  <AvatarImage src={member.avatarUrl} alt={member.name} data-ai-hint={member.hint} />
                  <AvatarFallback>{member.name.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <h3 className="mt-4 text-xl font-bold">{member.name}</h3>
                <p className="text-accent">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-accent py-20 text-accent-foreground lg:py-24">
        <div className="container mx-auto text-center">
          <h2 className="font-headline text-4xl font-bold">Ready to Begin Your Transformation?</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg">
            Let's connect and explore how we can help you achieve your goals.
          </p>
          <Button asChild size="lg" className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90">
            <Link href="/contact">Get in Touch <ArrowRight className="ml-2 h-5 w-5" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
