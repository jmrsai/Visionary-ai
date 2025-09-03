import { VisionaryClient } from '@/components/visionary-client';
import { FeaturesSection } from '@/components/features-section';
import { Eye, ShieldAlert } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background font-body text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center">
          <div className="flex items-center gap-3">
            <Eye className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline text-primary">
              Visionary
            </h1>
          </div>
        </div>
      </header>

      <main className="flex-grow w-full">
        <section className="relative w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-background">
          <div className="container mx-auto text-center px-4 md:px-6">
            <div className="space-y-4">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none font-headline">
                AI-Powered Eye Health Analysis
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                Describe your symptoms, upload any relevant documents, and our AI will provide a preliminary analysis.
              </p>
            </div>
          </div>
        </section>
        <VisionaryClient />
        <FeaturesSection />
      </main>

      <footer className="container mx-auto w-full max-w-4xl px-4 py-8 text-center text-muted-foreground text-xs">
        <div className="flex items-start justify-center gap-2 rounded-lg border border-dashed border-amber-500/50 bg-amber-500/ p-4 text-amber-700 dark:text-amber-400">
          <ShieldAlert className="h-4 w-4 mt-0.5 flex-shrink-0" />
          <p className="text-left">
            Disclaimer: Visionary is an AI-powered tool for preliminary analysis and is not a substitute for professional medical advice. Always consult a qualified healthcare provider for any health concerns.
          </p>
        </div>
        <p className="mt-4">&copy; {new Date().getFullYear()} Visionary. All rights reserved.</p>
      </footer>
    </div>
  );
}
