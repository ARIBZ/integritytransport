import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  Truck,
  MapPin,
  ShieldCheck,
  Rocket,
  Bike,
  Gauge,
} from 'lucide-react';
import { Logo } from '@/components/common/logo';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero');

  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          <Logo />
          <Button asChild>
            <Link href="/login">Login / Sign Up</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="relative w-full py-20 md:py-32 lg:py-40">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl font-headline">
              Connecting Lagos, One Delivery at a Time.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-foreground/80">
              Fast, reliable, and intelligent delivery services right at your
              fingertips. From a single document to a truckload, Integrity logistics
              has you covered.
            </p>
            <div className="mt-10">
              <Button asChild size="lg">
                <Link href="/login">Get Started</Link>
              </Button>
            </div>
          </div>
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover -z-10 opacity-10"
              data-ai-hint={heroImage.imageHint}
            />
          )}
        </section>

        <section id="how-it-works" className="py-16 bg-card sm:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-primary font-headline">
              How It Works
            </h2>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <MapPin className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-lg font-medium text-foreground">
                  1. Place Your Order
                </h3>
                <p className="mt-2 text-base text-muted-foreground">
                  Enter pickup & delivery details and choose your vehicle.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Truck className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-lg font-medium text-foreground">
                  2. We Handle The Rest
                </h3>
                <p className="mt-2 text-base text-muted-foreground">
                  A nearby driver accepts your order and our AI finds the best
                  route.
                </p>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <ShieldCheck className="h-8 w-8" />
                </div>
                <h3 className="mt-5 text-lg font-medium text-foreground">
                  3. Track & Receive
                </h3>
                <p className="mt-2 text-base text-muted-foreground">
                  Follow your delivery in real-time and get it safely.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-16 sm:py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-primary font-headline">
              Features That Deliver
            </h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Rocket className="w-8 h-8 text-accent" />
                  <CardTitle>AI Route Optimization</CardTitle>
                </CardHeader>
                <CardContent>
                  Our smart system analyzes traffic to find the fastest delivery
                  routes in Lagos, saving you time and money.
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Bike className="w-8 h-8 text-accent" />
                  <CardTitle>Multiple Vehicle Options</CardTitle>
                </CardHeader>
                <CardContent>
                  From bikes and drones for small items to large trucks for bulk
                  goods, we have the right vehicle for every need.
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center gap-4">
                  <Gauge className="w-8 h-8 text-accent" />
                  <CardTitle>Admin & Driver Dashboards</CardTitle>
                </CardHeader>
                <CardContent>
                  Powerful tools for our partners to manage deliveries, track
                  earnings, and monitor operations efficiently.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-card border-t">
        <div className="container mx-auto px-4 py-6 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Integrity logistics. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
