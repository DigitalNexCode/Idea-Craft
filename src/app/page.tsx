
import Logo from '@/components/logo';
import IdeaCraftClient from './client-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Rocket, Bot, Zap, TestTube, Twitter, Github, Dribbble } from 'lucide-react';
import Image from 'next/image';
import ScrollButton from './scroll-button';
import Link from 'next/link';

const features = [
  {
    icon: <Bot className="w-6 h-6 text-primary" />,
    title: 'Guided Elaboration',
    description: 'Contextual questions to flesh out your concept.',
  },
  {
    icon: <Rocket className="w-6 h-6 text-primary" />,
    title: 'Best-in-Class AI',
    description: 'Leverages top-tier prompting models for superior results.',
  },
  {
    icon: <Zap className="w-6 h-6 text-primary" />,
    title: 'AI-Powered Refinement',
    description: 'Iteratively improve your prompts with AI assistance.',
  },
  {
    icon: <TestTube className="w-6 h-6 text-primary" />,
    title: 'Fallback Reliability',
    description: 'Seamlessly switches to a free model if the primary one fails.',
  },
];

const testimonials = [
  {
    name: 'Alex Rivera',
    title: 'Indie Developer',
    quote: 'IdeaCraft AI is a game-changer. It took my vague idea and turned it into a structured, actionable prompt that I could immediately start building on.',
    image: 'https://picsum.photos/seed/1/100/100'
  },
  {
    name: 'Samantha Lee',
    title: 'UX Designer',
    quote: 'The guided questions are pure genius. It helped me think through user flows and features I hadn\'t even considered. My project briefs are so much clearer now.',
     image: 'https://picsum.photos/seed/2/100/100'
  },
  {
    name: 'David Chen',
    title: 'Startup Founder',
    quote: 'As a non-technical founder, this tool is invaluable. I can now communicate my vision to developers with a level of detail that was impossible before.',
     image: 'https://picsum.photos/seed/3/100/100'
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center px-4 sm:px-6">
          <div className="mr-auto flex items-center">
            <a className="mr-6 flex items-center space-x-2" href="/">
              <Logo />
              <span className="font-bold sm:inline-block">IdeaCraft AI</span>
            </a>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
                <Link href="/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative w-full pt-12 md:pt-24 lg:pt-32">
          <div className="container px-4 md:px-6 text-center flex flex-col items-center">
            <div className="max-w-3xl">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-br from-gray-200 to-gray-400">
                From Spark to Specification
              </h1>
              <p className="mt-4 text-lg md:text-xl text-muted-foreground">
                Transform your app and website ideas into detailed, developer-ready prompts with the power of AI.
              </p>
            </div>
            <ScrollButton />
          </div>
          <div className="absolute inset-0 -z-10 h-full w-full bg-transparent bg-[radial-gradient(#29ABE244_1px,transparent_1px)] [background-size:32px_32px]"></div>
        </section>

        <section id="features" className="container py-16 md:py-24 lg:py-32 px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.title} className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="ideacraft" className="container py-16 md:py-24 lg:py-32 px-4 md:px-6">
          <div className="w-full max-w-3xl mx-auto">
            <IdeaCraftClient />
          </div>
        </section>

        <section id="testimonials" className="bg-background py-16 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Loved by Innovators</h2>
              <p className="mt-4 text-muted-foreground md:text-xl">
                See what developers and founders are saying about IdeaCraft AI.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name}>
                  <CardContent className="pt-6">
                    <p className="text-muted-foreground">"{testimonial.quote}"</p>
                    <div className="mt-4 flex items-center">
                       <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                      <div className="ml-4">
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container py-12 px-4 md:px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <Logo />
                <span className="text-lg font-bold">IdeaCraft AI</span>
              </div>
              <p className="text-muted-foreground">AI-powered prompt generation for your next big idea.</p>
            </div>
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold mb-2">Links</h3>
                <ul className="space-y-2">
                  <li><a href="#features" className="text-muted-foreground hover:text-foreground">Features</a></li>
                  <li><a href="#ideacraft" className="text-muted-foreground hover:text-foreground">Generator</a></li>
                  <li><a href="#testimonials" className="text-muted-foreground hover:text-foreground">Testimonials</a></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Connect</h3>
                <div className="flex space-x-4">
                  <a href="#" className="text-muted-foreground hover:text-foreground"><Twitter className="h-5 w-5" /></a>
                  <a href="#" className="text-muted-foreground hover:text-foreground"><Github className="h-5 w-5" /></a>
                  <a href="#" className="text-muted-foreground hover:text-foreground"><Dribbble className="h-5 w-5" /></a>
                </div>
              </div>
              <div>
                 <h3 className="font-semibold mb-2">Newsletter</h3>
                 <p className="text-muted-foreground text-sm mb-2">Get updates on new features.</p>
                 <div className="flex w-full max-w-sm items-center space-x-2">
                    <Input type="email" placeholder="Email" />
                    <Button type="submit" size="sm">Subscribe</Button>
                  </div>
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-muted-foreground text-sm">
            © {new Date().getFullYear()} IdeaCraft AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
