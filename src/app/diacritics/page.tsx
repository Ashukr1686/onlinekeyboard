
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { VirtualKeyboard } from "@/components/VirtualKeyboard";
import { DIACRITICS_KEY_LAYOUT } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowLeft,
  ArrowUp,
  Globe,
  GraduationCap,
  Languages,
  Lightbulb,
  PenTool,
  Users,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Diacritics Keyboard | Type Accented Characters Instantly',
  description: 'Type all common European diacritics and accented characters instantly. Includes accents, umlauts, cedillas, and more for French, German, Italian, and other languages.',
};

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-4xl md:text-5xl font-bold font-headline text-center">{children}</h2>
);

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="border-4 border-foreground bg-card p-6 rounded-lg shadow-[8px_8px_0px_hsl(var(--foreground))] h-full">
    <div className="text-primary mb-4">{icon}</div>
    <h3 className="text-2xl font-bold font-headline mb-2">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

const includedCharacters = [
  "Accents — á, é, í, ó, ú, à, è, ì, ò, ù",
  "Umlauts & Diaeresis — ä, ë, ï, ö, ü, ÿ",
  "Circumflex — â, ê, î, ô, û",
  "Tildes — ã, ñ, õ",
  "Cedillas & Others — ç, š, ž, ć, ś, ł, ą, ę",
  "Stand-alone marks — ´, `, ^, ¨, ~, ˇ, ˘, ˙, ˚, ˛, ¸, ˝"
];

const userTypes = [
  {
    icon: <Languages className="w-10 h-10" />,
    title: "Polyglots",
    description: "Switching between multiple European languages without changing OS settings."
  },
  {
    icon: <PenTool className="w-10 h-10" />,
    title: "Content Writers",
    description: "Ensuring names and terms are spelled correctly with proper accents."
  },
  {
    icon: <GraduationCap className="w-10 h-10" />,
    title: "Linguists & Students",
    description: "Transcribing and studying phonetic or orthographic details."
  },
  {
    icon: <Users className="w-10 h-10" />,
    title: "Web Developers",
    description: "Testing character encoding or typing content for multilingual sites."
  }
];

const typingTips = [
  "Use combining marks for flexibility — add marks to almost any letter.",
  "Check your target language rules — a tilde in Spanish is different from a tilde in Portuguese.",
  "Don't ignore the cedilla — it significantly changes pronunciation in French and Turkish.",
  "Copy and Paste is your friend — build complex sentences here and paste them into any app."
];

export default function DiacriticsKeyboardPage() {
  const writingDeskImage = PlaceHolderImages.find(img => img.id === 'writing-desk');
  const typingHandsImage = PlaceHolderImages.find(img => img.id === 'typing-hands');

  return (
    <div className="flex flex-col py-8">
      <div className="w-full max-w-5xl mx-auto mb-8 px-4">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group">
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
          <span>Back to Home</span>
        </Link>
      </div>

      <div id="keyboard-area" className="flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-bold font-headline mb-2 text-center px-4">Diacritics Keyboard</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 text-center px-4">Universal Accents & Marks at Your Fingertips</p>
        <VirtualKeyboard layout={DIACRITICS_KEY_LAYOUT} textAreaId="diacritics-textarea" />

        <div className="w-full max-w-6xl mx-auto mt-16 md:mt-24 space-y-16 md:space-y-24 px-4">
          
          <section className="text-center max-w-3xl mx-auto">
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground">
              A diacritic is a mark, point, or sign added or attached to a letter or character to distinguish it from another of similar form. Our universal diacritics keyboard provides instant access to these essential marks for dozens of languages.
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="space-y-4">
                  <SectionTitle>What Characters Are Included?</SectionTitle>
                  <p className="text-lg text-muted-foreground">We've compiled the most frequently used diacritics and accented characters from across the globe into one easy-to-use interface.</p>
                  <Card className="border-2 border-foreground bg-primary/10 p-6">
                      <CardContent className="p-0 space-y-4">
                          <ul className="list-disc list-inside space-y-2 text-foreground/90 font-medium">
                              {includedCharacters.map(char => <li key={char}>{char}</li>)}
                          </ul>
                      </CardContent>
                  </Card>
              </div>
              {writingDeskImage && (
                  <div className="border-4 border-foreground rounded-lg shadow-[8px_8px_0px_hsl(var(--primary))]">
                      <Image
                          src={writingDeskImage.imageUrl}
                          alt={writingDeskImage.description}
                          width={800}
                          height={600}
                          className="rounded-md w-full h-auto"
                          data-ai-hint={writingDeskImage.imageHint}
                      />
                  </div>
              )}
          </section>

          <section className="space-y-12">
              <SectionTitle>Who Should Use Diacritics Keyboard?</SectionTitle>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {userTypes.map(user => (
                    <FeatureCard key={user.title} {...user} />
                  ))}
              </div>
          </section>

          <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              {typingHandsImage && (
                  <div className="order-2 md:order-1 border-4 border-foreground rounded-lg shadow-[8px_8px_0px_hsl(var(--accent))]">
                      <Image
                          src={typingHandsImage.imageUrl}
                          alt={typingHandsImage.description}
                          width={800}
                          height={600}
                          className="rounded-md w-full h-auto"
                          data-ai-hint={typingHandsImage.imageHint}
                      />
                  </div>
              )}
              <div className="order-1 md:order-2 space-y-4">
                  <SectionTitle>Quick Typing Tips</SectionTitle>
                  <div className="space-y-4">
                    {typingTips.map((tip, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 border-2 border-foreground rounded-lg bg-card">
                        <Lightbulb className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                        <p className="text-lg text-muted-foreground font-medium">{tip}</p>
                      </div>
                    ))}
                  </div>
              </div>
          </section>

          <section>
              <Card className="bg-accent/20 border-4 border-foreground shadow-[8px_8px_0px_hsl(var(--foreground))]">
                  <CardHeader>
                      <CardTitle className="text-3xl font-headline">Ready to start typing?</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className="text-lg text-foreground/90">Our diacritics tool is completely free and requires no configuration. Simply scroll up and begin.</p>
                      <Button asChild className="mt-6">
                        <a href="#keyboard-area">
                          <ArrowUp className="w-5 h-5 mr-2" />
                          Scroll to Keyboard
                        </a>
                      </Button>
                  </CardContent>
              </Card>
          </section>

        </div>
      </div>
    </div>
  );
}
