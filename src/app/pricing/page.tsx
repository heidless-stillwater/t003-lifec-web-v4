import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SERVICES } from '@/lib/constants';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function PricingPage() {
  return (
    <div>
      <section className="relative h-[40vh] min-h-[300px] w-full bg-primary text-primary-foreground">
        <Image
          src="https://placehold.co/1920x600"
          alt="Abstract representation of value and growth"
          layout="fill"
          objectFit="cover"
          className="opacity-20"
          data-ai-hint="abstract growth"
        />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-headline text-5xl font-bold md:text-6xl">Pricing & Plans</h1>
          <p className="mt-4 max-w-3xl text-lg md:text-xl">
            Transparent pricing for transformative coaching. Invest in yourself today.
          </p>
        </div>
      </section>
      
      <section className="py-20 lg:py-24">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Card key={service.title} className="flex flex-col">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="font-headline text-3xl">{service.title}</CardTitle>
                  <CardDescription className="text-lg">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow text-center">
                  <div className="my-4">
                    <span className="font-headline text-5xl font-bold">{service.price.split(' ')[0]}</span>
                    <span className="text-muted-foreground"> / {service.price.split(' ')[2]}</span>
                  </div>
                  <ul className="space-y-2 text-left text-muted-foreground">
                    <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> One-on-one sessions</li>
                    <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Personalized action plan</li>
                    <li className="flex items-center"><CheckCircle className="mr-2 h-5 w-5 text-green-500" /> Email support</li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                    <Link href="/contact">Get Started</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
