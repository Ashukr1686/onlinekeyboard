
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { VirtualKeyboard } from "@/components/VirtualKeyboard";
import { IPA_KEY_LAYOUT } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowLeft,
  ArrowUp,
  BookOpen,
  GraduationCap,
  Info,
  Lightbulb,
  Mic2,
  Users,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'IPA Keyboard | Type IPA Instantly',
  description: 'Type International Phonetic Alphabet symbols instantly. Complete with vowels, consonants, and diacritics for linguistic transcription and language study.',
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
  "Vowels — i, y, ɨ, ʉ, ɯ, u, ɪ, ʏ, ʊ, e, ø, ɘ, ɵ, ɤ, o, ə, ɛ, œ, ɜ, ɞ, ʌ, ɔ, æ, ɐ, a, ɶ, ɑ, ɒ",
  "Pulmonic Consonants — p, b, t, d, k, g, f, v, θ, ð, s, z, ʃ, ʒ, h, m, n, ŋ, l, r",
  "Non-pulmonic Consonants — clicks, voiced implosives, and ejectives",
  "Diacritics — stress marks (ˈ, ˌ), length marks (ː), and nasalization (̃)"
];

const userTypes = [
  {
    icon: <GraduationCap className="w-10 h-10" />,
    title: "Linguists",
    description: "Professionals needing precise transcription for research and documentation."
  },
  {
    icon: <BookOpen className="w-10 h-10" />,
    title: "Language Students",
    description: "Learning the correct pronunciation of new languages using phonetic scripts."
  },
  {
    icon: <Mic2 className="w-10 h-10" />,
    title: "Singers & Actors",
    description: "Studying diction and pronunciation for performances and scripts."
  },
  {
    icon: <Users className="w-10 h-10" />,
    title: "Educators",
    description: "Creating teaching materials and dictionary entries with accurate IPA symbols."
  }
];

const typingTips = [
  "Pay attention to similar symbols — e.g., the latin 'a' and the script 'ɑ' represent different sounds.",
  "Use the combining marks — add length, stress, or tone marks immediately after the base symbol.",
  "Check for suprasegmentals — stress and intonation are as important as the sounds themselves.",
  "Copy and Paste — build your full phonetic transcription here and paste it into Word, LaTeX, or web editors."
];

export default function IPAKeyboardPage() {
  const phoneticsImage = PlaceHolderImages.find(img => img.id === 'phonetics-study');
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
        <h1 className="text-4xl md:text-6xl font-bold font-headline mb-2 text-center px-4">IPA Keyboard</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 text-center px-4">International Phonetic Alphabet at Your Fingertips</p>
        <VirtualKeyboard layout={IPA_KEY_LAYOUT} textAreaId="ipa-textarea" />

        <div className="w-full max-w-6xl mx-auto mt-16 md:mt-24 space-y-16 md:space-y-24 px-4">
          
          <section className="text-center max-w-3xl mx-auto">
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground">
              The International Phonetic Alphabet (IPA) is an alphabetic system of phonetic notation based primarily on the Latin script. It was devised by the International Phonetic Association as a standardized representation of the sounds of spoken language.
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="space-y-4">
                  <SectionTitle>What Characters Are Included?</SectionTitle>
                  <p className="text-lg text-muted-foreground">Our IPA tool provides the core set of symbols required for broad and narrow transcription of most world languages.</p>
                  <Card className="border-2 border-foreground bg-primary/10 p-6">
                      <CardContent className="p-0 space-y-4">
                          <ul className="list-disc list-inside space-y-2 text-foreground/90 font-medium">
                              {includedCharacters.map(char => <li key={char}>{char}</li>)}
                          </ul>
                      </CardContent>
                  </Card>
              </div>
              {phoneticsImage && (
                  <div className="border-4 border-foreground rounded-lg shadow-[8px_8px_0px_hsl(var(--primary))]">
                      <Image
                          src={phoneticsImage.imageUrl}
                          alt={phoneticsImage.description}
                          width={800}
                          height={600}
                          className="rounded-md w-full h-auto"
                          data-ai-hint={phoneticsImage.imageHint}
                      />
                  </div>
              )}
          </section>

          <section className="space-y-12">
              <SectionTitle>Who Should Use IPA Keyboard?</SectionTitle>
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
                      <CardTitle className="text-3xl font-headline">Need to transcribe speech?</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className="text-lg text-foreground/90">Start building your phonetic transcriptions right now without needing to memorize complex alt-codes or install specialized software.</p>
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
