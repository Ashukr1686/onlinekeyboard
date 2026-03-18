
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { VirtualKeyboard } from "@/components/VirtualKeyboard";
import { TAMIL_KEY_LAYOUT } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ArrowLeft,
  ArrowUp,
  BookOpen,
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
  title: 'Tamil Keyboard | Type Tamil Instantly',
  description: 'Type in Tamil instantly using our online virtual keyboard. Access all vowels, consonants, and Grantha characters for classical and modern Tamil writing.',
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
  "Vowels (Uyir) — அ, ஆ, இ, ஈ, உ, ஊ, எ, ஏ, ஐ, ஒ, ஓ, ஔ",
  "Consonants (Mei) — க், ங், ச், ஞ், ட், ண், த், ந், ப், ம்...",
  "Combining Marks — ா, ி, ீ, ு, ூ, ெ, ே, ை, ொ, ோ, ௌ, ்",
  "Grantha Characters — ஜ, ஷ, ஸ, ஹ, க்ஷ, ஸ்ரீ",
  "Tamil Numerals — ௦, ௧, ௨, ௩, ௪, ௫, ௬, ௭, ௮, ௯"
];

const userTypes = [
  {
    icon: <Users className="w-10 h-10" />,
    title: "Native Speakers",
    description: "Communicating with family and friends in their mother tongue on any device."
  },
  {
    icon: <GraduationCap className="w-10 h-10" />,
    title: "Language Students",
    description: "Learning the beautiful Tamil script and practicing sentence construction."
  },
  {
    icon: <History className="w-10 h-10" />,
    title: "Scholars",
    description: "Transcribing classical Tamil literature or modern academic papers."
  },
  {
    icon: <PenTool className="w-10 h-10" />,
    title: "Content Creators",
    description: "Drafting social media posts, blogs, or articles in Tamil accurately."
  }
];

const typingTips = [
  "Type the root consonant first, then the vowel mark to form a composite character.",
  "The 'Pulli' (dot mark ்) is used to indicate a pure consonant sound.",
  "Modern Tamil often uses Grantha characters for loanwords and specific names.",
  "Practice the layout to understand the logical grouping of sounds.",
  "Copy your finished text to use it in any app, email, or website."
];

export default function TamilKeyboardPage() {
  const tamilHeritageImage = PlaceHolderImages.find(img => img.id === 'tamil-heritage');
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
        <h1 className="text-4xl md:text-6xl font-bold font-headline mb-2 text-center px-4">Tamil Keyboard</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 text-center px-4">The Classic Dravidian Script at Your Fingertips</p>
        <VirtualKeyboard layout={TAMIL_KEY_LAYOUT} textAreaId="tamil-textarea" />

        <div className="w-full max-w-6xl mx-auto mt-16 md:mt-24 space-y-16 md:space-y-24 px-4">
          
          <section className="text-center max-w-3xl mx-auto">
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground">
              Tamil is one of the longest-surviving classical languages in the world. Our online Tamil keyboard provides a simple way to type this ancient and rhythmic script without any complex software installation.
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="space-y-4">
                  <SectionTitle>What Characters Are Included?</SectionTitle>
                  <p className="text-lg text-muted-foreground">Our Tamil tool supports the essential characters for modern communication and classical transcription.</p>
                  <Card className="border-2 border-foreground bg-primary/10 p-6">
                      <CardContent className="p-0 space-y-4">
                          <ul className="list-disc list-inside space-y-2 text-foreground/90 font-medium">
                              {includedCharacters.map(char => <li key={char}>{char}</li>)}
                          </ul>
                      </CardContent>
                  </Card>
              </div>
              {tamilHeritageImage && (
                  <div className="border-4 border-foreground rounded-lg shadow-[8px_8px_0px_hsl(var(--primary))]">
                      <Image
                          src={tamilHeritageImage.imageUrl}
                          alt={tamilHeritageImage.description}
                          width={800}
                          height={600}
                          className="rounded-md w-full h-auto"
                          data-ai-hint={tamilHeritageImage.imageHint}
                      />
                  </div>
              )}
          </section>

          <section className="space-y-12">
              <SectionTitle>Who Should Use Tamil Keyboard?</SectionTitle>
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
                      <CardTitle className="text-3xl font-headline">Ready to type in Tamil?</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className="text-lg text-foreground/90">Start typing your sentences right now. Copy the result and use it anywhere across the web.</p>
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
