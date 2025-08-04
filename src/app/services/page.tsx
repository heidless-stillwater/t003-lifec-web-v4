import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SERVICES } from '@/lib/constants';
import Image from 'next/image';

export default function ServicesPage() {
  return (
    <div>
      <section className="relative h-[40vh] min-h-[300px] w-full bg-primary text-primary-foreground">
        <Image
          src="https://placehold.co/1920x600"
          alt="A person planning on a whiteboard"
          layout="fill"
          objectFit="cover"
          className="opacity-20"
          data-ai-hint="planning strategy"
        />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-headline text-5xl font-bold md:text-6xl">Our Services</h1>
          <p className="mt-4 max-w-3xl text-lg md:text-xl">
            Tailored coaching programs designed to unlock your potential.
          </p>
        </div>
      </section>
      
      <section className="py-20 lg:py-24">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Card key={service.title} className="flex transform flex-col transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader className="flex-row items-center gap-4">
                  <service.icon className="h-12 w-12 text-primary" />
                  <div>
                    <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                    <CardDescription className="text-lg font-bold text-accent">{service.price}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
