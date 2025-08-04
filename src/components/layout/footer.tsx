import Link from 'next/link';
import { Wind, Mail, Phone, MapPin, Twitter, Linkedin, Facebook } from 'lucide-react';
import { NAV_LINKS } from '@/lib/constants';

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Wind className="h-8 w-8 text-primary" />
      <span className="font-headline text-2xl font-bold">Fly Coaching</span>
    </Link>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary/5">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4 md:col-span-1">
            <Logo />
            <p className="text-muted-foreground">
              Empowering you to achieve your personal and professional goals.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-6 w-6" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin className="h-6 w-6" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-6 w-6" /></Link>
            </div>
          </div>
          
          <div>
            <h3 className="font-headline text-lg font-semibold">Navigate</h3>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-headline text-lg font-semibold">Contact Us</h3>
            <ul className="mt-4 space-y-3 text-muted-foreground">
              <li className="flex items-start">
                <MapPin className="mt-1 h-5 w-5 shrink-0" />
                <span className="ml-3">123 Coaching Lane, Success City, 12345</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 shrink-0" />
                <a href="tel:+1234567890" className="ml-3 hover:text-primary">(123) 456-7890</a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 shrink-0" />
                <a href="mailto:contact@flycoaching.com" className="ml-3 hover:text-primary">contact@flycoaching.com</a>
              </li>
            </ul>
          </div>

           <div>
            <h3 className="font-headline text-lg font-semibold">Website</h3>
             <ul className="mt-4 space-y-2">
                <li><a href="https://flycoaching.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">flycoaching.com</a></li>
            </ul>
           </div>

        </div>

        <div className="mt-12 border-t pt-8 text-center text-muted-foreground">
          <p>&copy; {year} Fly Coaching. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
