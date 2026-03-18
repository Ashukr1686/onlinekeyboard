
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { VirtualKeyboard } from "@/components/VirtualKeyboard";
import { PASHTO_KEY_LAYOUT } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowLeft,
  ArrowUp,
  Globe,
  GraduationCap,
  History,
  Lightbulb,
  PenTool,
  Users,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Pashto Keyboard | Type Pashto Instantly',
  description: 'Type in Pashto instantly using our online virtual keyboard. Access all unique Pashto characters like ښ, ږ, ړ, ډ, ټ, and ڼ. Perfect for students and native speakers.',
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
  "Pashto Unique Letters — ښ, ږ, ړ, ډ, ټ, ڼ, ې, ئ, څ, ځ",
  "Arabic-Persian Alphabet — Standard letters used in Pashto script",
  "Pashto Numerals — ۱, ۲, ۳, ۴, ۵, ۶, ۷, ۸, ۹, ۰",
  "Punctuation & Symbols — Essential marks for formal writing"
];

const userTypes = [
  {
    icon: <Users className="w-10 h-10" />,
    title: "Native Speakers",
    description: "Communicating with family and friends in Pashto across the globe."
  },
  {
    icon: <GraduationCap className="w-10 h-10" />,
    title: "Language Learners",
    description: "Practicing the complex Pashto script and learning distinct sounds."
  },
  {
    icon: <PenTool className="w-10 h-10" />,
    title: "Writers & Poets",
    description: "Drafting Pashto literature, news, or blog posts with accuracy."
  },
  {
    icon: <Globe className="w-10 h-10" />,
    title: "Expats",
    description: "Filling out forms or messaging when a physical Pashto keyboard is unavailable."
  }
];

const typingTips = [
  "Pashto is written from right to left. Our text area handles the orientation automatically.",
  "Focus on unique characters like ښ and ږ which represent specific Pashto phonemes.",
  "Type your text, click copy, and paste it into any social media app or document.",
  "Use Pashto numerals for dates and numbers to maintain script consistency.",
  "Practice the middle row for the most common Pashto consonants."
];

export default function PashtoKeyboardPage() {
  const pashtoLandscapeImage = PlaceHolderImages.find(img => img.id === 'pashto-landscape');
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
        <h1 className="text-4xl md:text-6xl font-bold font-headline mb-2 text-center px-4">Pashto Keyboard</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 text-center px-4">The Afghan Spirit in Every Keystroke</p>
        <VirtualKeyboard layout={PASHTO_KEY_LAYOUT} textAreaId="pashto-textarea" />

        <div className="w-full max-w-6xl mx-auto mt-16 md:mt-24 space-y-16 md:space-y-24 px-4">
          
          <section className="text-center max-w-3xl mx-auto">
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground">
              Pashto is an Indo-Iranian language spoken by millions in Afghanistan and Pakistan. Its script is a beautiful extension of the Arabic alphabet, tailored to capture the unique sounds of the Pashtun culture.
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="space-y-4">
                  <SectionTitle>What Characters Are Included?</SectionTitle>
                  <p className="text-lg text-muted-foreground">Our Pashto tool includes all 45 letters of the Pashto alphabet, including the ones that differ from Persian and Arabic.</p>
                  <Card className="border-2 border-foreground bg-primary/10 p-6">
                      <CardContent className="p-0 space-y-4">
                          <ul className="list-disc list-inside space-y-2 text-foreground/90 font-medium">
                              {includedCharacters.map(char => <li key={char}>{char}</li>)}
                          </ul>
                      </CardContent>
                  </Card>
              </div>
              {pashtoLandscapeImage && (
                  <div className="border-4 border-foreground rounded-lg shadow-[8px_8px_0px_hsl(var(--primary))]">
                      <Image
                          src={pashtoLandscapeImage.imageUrl}
                          alt={pashtoLandscapeImage.description}
                          width={800}
                          height={600}
                          className="rounded-md w-full h-auto"
                          data-ai-hint={pashtoLandscapeImage.imageHint}
                      />
                  </div>
              )}
          </section>

          <section className="space-y-12">
              <SectionTitle>Who Should Use Pashto Keyboard?</SectionTitle>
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
                      <CardTitle className="text-3xl font-headline">Ready to type in Pashto?</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className="text-lg text-foreground/90">Experience the logical layout designed for speed and accuracy. No more searching for hidden characters.</p>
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
