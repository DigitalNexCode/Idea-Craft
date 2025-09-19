import Logo from '@/components/logo';
import IdeaCraftClient from './client-page';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 sm:p-8 md:p-12">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        {/* Header can go here if needed, but for now a simple title is fine */}
      </div>

      <div className="relative flex flex-col place-items-center before:absolute before:h-[300px] before:w-full before:-translate-x-1/2 before:rounded-full before:bg-gradient-radial before:from-white before:to-transparent before:blur-2xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-full after:translate-x-1/3 after:bg-gradient-conic after:from-sky-200 after:via-blue-200 after:blur-2xl after:content-[''] before:dark:bg-gradient-to-br before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 sm:before:w-[480px] sm:after:w-[240px] before:lg:h-[360px]">
        <div className="flex items-center gap-4">
          <Logo />
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent-foreground/80 dark:to-accent">
            IdeaCraft AI
          </h1>
        </div>
        <p className="mt-4 text-center text-lg text-muted-foreground max-w-2xl">
          Turn your fleeting thoughts into concrete plans. Select a project type, describe your idea, and let AI build a detailed development prompt for you.
        </p>
      </div>

      <div className="w-full max-w-3xl mt-12">
        <IdeaCraftClient />
      </div>
    </main>
  );
}
