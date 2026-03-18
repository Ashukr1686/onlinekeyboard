
import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, Keyboard, Languages, Sparkles, Mic2, BookOpen, PenTool } from 'lucide-react';

export const metadata: Metadata = {
  description: 'Easy-to-use online virtual keyboards for Spanish, Thai, Tamil, Pashto, IPA, and universal Diacritics. Practice your typing with our neobrutalist-designed keyboards. No installation required.',
};

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-full py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
          Welcome to the
          <span className="block text-6xl md:text-8xl text-primary mt-2">Online Keyboards</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl px-4">
        <Link href="/spanish" className="group">
          <Card className="h-full border-4 border-foreground bg-accent/20 hover:bg-accent/40 transition-colors duration-300 shadow-[8px_8px_0px_hsl(var(--foreground))] hover:shadow-[10px_10px_0px_hsl(var(--primary))] hover:-translate-x-1 hover:-translate-y-1">
            <CardHeader className="p-8">
              <div className="mb-4 text-accent"><Sparkles className="w-10 h-10" /></div>
              <CardTitle className="text-3xl font-headline font-bold flex items-center justify-between">
                Spanish
                <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity" />
              </CardTitle>
              <CardDescription className="text-lg text-foreground/80 pt-2">
                Type with all the special characters of the Spanish language. ¡Hola!
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
        
        <Link href="/thai" className="group">
          <Card className="h-full border-4 border-foreground bg-primary/20 hover:bg-primary/40 transition-colors duration-300 shadow-[8px_8px_0px_hsl(var(--foreground))] hover:shadow-[10px_10px_0px_hsl(var(--accent))] hover:-translate-x-1 hover:-translate-y-1">
            <CardHeader className="p-8">
              <div className="mb-4 text-primary"><Keyboard className="w-10 h-10" /></div>
              <CardTitle className="text-3xl font-headline font-bold flex items-center justify-between">
                Thai
                <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity" />
              </CardTitle>
              <CardDescription className="text-lg text-foreground/80 pt-2">
                Practice your Thai typing with the standard Kedmanee layout. สวัสดี!
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/tamil" className="group">
          <Card className="h-full border-4 border-foreground bg-orange-100 dark:bg-orange-900/20 hover:bg-orange-200 transition-colors duration-300 shadow-[8px_8px_0px_hsl(var(--foreground))] hover:shadow-[10px_10px_0px_hsl(var(--primary))] hover:-translate-x-1 hover:-translate-y-1">
            <CardHeader className="p-8">
              <div className="mb-4 text-orange-500"><BookOpen className="w-10 h-10" /></div>
              <CardTitle className="text-3xl font-headline font-bold flex items-center justify-between">
                Tamil
                <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity" />
              </CardTitle>
              <CardDescription className="text-lg text-foreground/80 pt-2">
                Type in the ancient and beautiful Tamil script. வணக்கம்!
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/pashto" className="group">
          <Card className="h-full border-4 border-foreground bg-green-100 dark:bg-green-900/20 hover:bg-green-200 transition-colors duration-300 shadow-[8px_8px_0px_hsl(var(--foreground))] hover:shadow-[10px_10px_0px_hsl(var(--primary))] hover:-translate-x-1 hover:-translate-y-1">
            <CardHeader className="p-8">
              <div className="mb-4 text-green-600"><PenTool className="w-10 h-10" /></div>
              <CardTitle className="text-3xl font-headline font-bold flex items-center justify-between">
                Pashto
                <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity" />
              </CardTitle>
              <CardDescription className="text-lg text-foreground/80 pt-2">
                The Afghan spirit captured in a complete digital script. سلام!
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/ipa" className="group">
          <Card className="h-full border-4 border-foreground bg-accent/10 hover:bg-accent/20 transition-colors duration-300 shadow-[8px_8px_0px_hsl(var(--foreground))] hover:shadow-[10px_10px_0px_hsl(var(--primary))] hover:-translate-x-1 hover:-translate-y-1">
            <CardHeader className="p-8">
              <div className="mb-4 text-primary/80"><Mic2 className="w-10 h-10" /></div>
              <CardTitle className="text-3xl font-headline font-bold flex items-center justify-between">
                IPA
                <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity" />
              </CardTitle>
              <CardDescription className="text-lg text-foreground/80 pt-2">
                International Phonetic Alphabet for precise linguistic transcription.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>

        <Link href="/diacritics" className="group">
          <Card className="h-full border-4 border-foreground bg-foreground/5 hover:bg-foreground/10 transition-colors duration-300 shadow-[8px_8px_0px_hsl(var(--foreground))] hover:shadow-[10px_10px_0px_hsl(var(--primary))] hover:-translate-x-1 hover:-translate-y-1">
            <CardHeader className="p-8">
              <div className="mb-4 text-foreground/70"><Languages className="w-10 h-10" /></div>
              <CardTitle className="text-3xl font-headline font-bold flex items-center justify-between">
                Diacritics
                <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity" />
              </CardTitle>
              <CardDescription className="text-lg text-foreground/80 pt-2">
                Universal accented characters for European and Slavic languages.
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  );
}
