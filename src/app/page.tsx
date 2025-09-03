import { VisionaryClient } from '@/components/visionary-client';
import { FeaturesSection } from '@/components/features-section';
import { Eye, ShieldAlert } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background font-body text-foreground">
      <header className="container mx-auto w-full max-w-4xl px-4 py-6">
        <div className="flex items-center gap-3">
          <Eye className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold font-headline text-primary">
            Visionary
          </h1>
        </div>
      </header>

      <main className="flex-grow w-full">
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
