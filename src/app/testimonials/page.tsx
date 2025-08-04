import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TESTIMONIALS } from '@/lib/constants';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function TestimonialsPage() {
  return (
    <div>
      <section className="relative h-[40vh] min-h-[300px] w-full bg-primary text-primary-foreground">
        <Image
          src="https://placehold.co/1920x600"
          alt="People happily collaborating"
          layout="fill"
          objectFit="cover"
          className="opacity-20"
          data-ai-hint="happy people"
        />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <h1 className="font-headline text-5xl font-bold md:text-6xl">Client Success Stories</h1>
          <p className="mt-4 max-w-3xl text-lg md:text-xl">
            Hear directly from those who have transformed their lives with Fly Coaching.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((testimonial, index) => (
              <Card key={index} className="flex flex-col justify-between">
                <CardContent className="pt-6">
                  <p className="text-lg italic text-muted-foreground">"{testimonial.quote}"</p>
                </CardContent>
                <CardHeader>
                  <div className="flex items-center">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={testimonial.avatarUrl} alt={testimonial.name} data-ai-hint="professional headshot" />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="ml-4">
                      <CardTitle className="text-xl font-bold">{testimonial.name}</CardTitle>
                      <CardDescription className="text-base">{testimonial.title}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
