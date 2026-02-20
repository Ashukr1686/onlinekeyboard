import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { VirtualKeyboard } from "@/components/VirtualKeyboard";
import { SPANISH_KEY_LAYOUT } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import {
  ArrowLeft,
  ArrowUp,
  Briefcase,
  CheckCircle2,
  ClipboardCopy,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  MousePointerClick,
  Plane,
  Users,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Spanish Keyboard | Type Spanish Instantly',
  description: 'Type in Spanish with our online keyboard. Includes all special characters like ñ, á, é, í, ó, ú, ü, ¿, and ¡. Easy to use and perfect for practice or when you don\'t have a Spanish keyboard layout.',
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
  "Accented vowels — á, é, í, ó, ú (and uppercase Á, É, Í, Ó, Ú)",
  "The letter ñ / Ñ — essential for words like español, mañana, año",
  "Diaeresis — ü / Ü for words like pingüino, vergüenza",
  "Inverted punctuation — ¿ and ¡ required by Spanish grammar rules"
];

const userTypes = [
  {
    icon: <GraduationCap className="w-10 h-10" />,
    title: "Language learners",
    description: "Who need accents typed correctly for homework or practice."
  },
  {
    icon: <Plane className="w-10 h-10" />,
    title: "Travelers",
    description: "Messaging locals or filling forms in Spanish."
  },
  {
    icon: <Briefcase className="w-10 h-10" />,
    title: "Students & professionals",
    description: "Writing Spanish content on non-Spanish keyboards."
  },
  {
    icon: <Users className="w-10 h-10" />,
    title: "Expats",
    description: "Using shared computers without Spanish input configured."
  }
];

const typingTips = [
  "Never skip accents — si (if) and sí (yes) are different words entirely.",
  "ñ ≠ n — ano and año mean very different things.",
  "Always open with ¿ or ¡ — they're required in correct Spanish, not optional.",
  "Uppercase accents matter — use Á, É, Í, Ó, Ú in formal writing."
];

const faqs = [
  {
    q: "How do I type Spanish accents without a Spanish keyboard?",
    a: "The quickest way is to use an online Spanish virtual keyboard like this one. Click the accented character you need, and it's added to your text box instantly. Then copy and paste the finished text wherever you need it."
  },
  {
    q: "What Spanish characters are not on a standard English keyboard?",
    a: "The characters missing from a standard US English keyboard are: á, é, í, ó, ú (accented vowels), Á, É, Í, Ó, Ú (uppercase accented vowels), ñ and Ñ, ü and Ü, ¿ (inverted question mark), and ¡ (inverted exclamation mark)."
  },
  {
    q: "Is ñ a separate letter in Spanish?",
    a: "Yes. The ñ is its own letter in the Spanish alphabet, listed between n and o. It represents a distinct sound and cannot be replaced with n without changing the meaning or correctness of a word."
  },
  {
    q: "Can I use this keyboard on my phone?",
    a: "Yes. The tool is fully responsive and works on all smartphones and tablets. You can tap characters on the on-screen keyboard just as easily as on a desktop."
  },
  {
    q: "Is this tool free?",
    a: "Completely free. No sign-up, no subscription, and no usage limits."
  },
  {
    q: "Does it work for all Spanish-speaking countries?",
    a: "Yes. The core Spanish character set is the same across all Spanish-speaking countries. Regional vocabulary and spelling conventions vary, but the characters — accented vowels, ñ, ü, ¿, ¡ — are universal to standard Spanish."
  },
  {
    q: "Can I type a full document using this tool?",
    a: "Yes. There's no character limit in the text box. You can type or build as much text as you need, then copy it all at once."
  },
  {
    q: "Is my text saved or stored anywhere?",
    a: "No. Everything you type exists only in your browser during your session. Nothing is sent to any server or saved anywhere."
  },
  {
    q: "What's the difference between Spanish keyboard layouts (Spain vs Latin America)?",
    a: "The character set is the same. The differences between regional keyboard layouts relate to the physical positions of characters on a hardware keyboard, which doesn't apply to this online tool. You get all Spanish characters regardless."
  }
];

export default function SpanishKeyboardPage() {
  const spanishArchitectureImage = PlaceHolderImages.find(img => img.id === 'spanish-architecture');
  const spanishCafeImage = PlaceHolderImages.find(img => img.id === 'spanish-cafe');

  return (
    <div className="flex flex-col py-8">
        <div className="w-full max-w-5xl mx-auto mb-8 px-4">
            <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group">
                <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                <span>Back to Home</span>
            </Link>
        </div>
      <div id="keyboard-area" className="flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-bold font-headline mb-2 text-center px-4">Spanish Keyboard</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 text-center px-4">Type Spanish Instantly, No Installation Needed</p>
        <VirtualKeyboard layout={SPANISH_KEY_LAYOUT} textAreaId="spanish-textarea" />

        <div className="w-full max-w-6xl mx-auto mt-16 md:mt-24 space-y-16 md:space-y-24 px-4">
          
          <section className="text-center max-w-3xl mx-auto">
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground">
              Our free Spanish keyboard lets you type all Spanish characters directly in your browser — no installation, no setup, no hassle. Just type, copy, and paste.
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="space-y-4">
                  <SectionTitle>What Is It?</SectionTitle>
                  <p className="text-lg text-muted-foreground">A browser-based tool that puts the full Spanish character set on your screen. Click any character, watch it appear in the text box, then copy it anywhere — emails, documents, social media, or messaging apps. Works on every device, completely free.</p>
              </div>
              {spanishArchitectureImage && (
                  <div className="border-4 border-foreground rounded-lg shadow-[8px_8px_0px_hsl(var(--primary))]">
                      <Image
                          src={spanishArchitectureImage.imageUrl}
                          alt={spanishArchitectureImage.description}
                          width={800}
                          height={600}
                          className="rounded-md w-full h-auto"
                          data-ai-hint={spanishArchitectureImage.imageHint}
                      />
                  </div>
              )}
          </section>

          <section className="space-y-8">
            <SectionTitle>How to Use It</SectionTitle>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <Card className="p-6 border-2 border-foreground bg-card shadow-[4px_4px_0px_hsl(var(--foreground))]">
                <MousePointerClick className="w-12 h-12 mx-auto mb-4 text-accent"/>
                <h3 className="text-2xl font-bold font-headline mb-2">1. Click & Type</h3>
                <p className="text-muted-foreground">Click a character on the on-screen keyboard, or use your physical keyboard for regular letters.</p>
              </Card>
              <Card className="p-6 border-2 border-foreground bg-card shadow-[4px_4px_0px_hsl(var(--foreground))]">
                <ClipboardCopy className="w-12 h-12 mx-auto mb-4 text-accent"/>
                <h3 className="text-2xl font-bold font-headline mb-2">2. Copy Text</h3>
                <p className="text-muted-foreground">After typing, click the copy button to copy your Spanish text to your clipboard.</p>
              </Card>
              <Card className="p-6 border-2 border-foreground bg-card shadow-[4px_4px_0px_hsl(var(--foreground))]">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4 text-accent"/>
                <h3 className="text-2xl font-bold font-headline mb-2">3. Paste Anywhere</h3>
                <p className="text-muted-foreground">Your text is ready to be pasted anywhere. No learning curve, no confusion.</p>
              </Card>
            </div>
          </section>

          <section className="space-y-8 max-w-4xl mx-auto">
              <SectionTitle>What Characters Are Included?</SectionTitle>
              <Card className="border-2 border-foreground bg-primary/10 p-6 mt-8">
                  <CardContent className="p-0 space-y-4">
                      <p className="text-muted-foreground">Everything Spanish that's missing from a standard English keyboard:</p>
                      <ul className="list-disc list-inside space-y-2 text-foreground/90">
                          {includedCharacters.map(char => <li key={char}>{char}</li>)}
                      </ul>
                  </CardContent>
              </Card>
          </section>
          
          <section className="space-y-12">
              <SectionTitle>Who Is This Tool For?</SectionTitle>
              {spanishCafeImage && (
                  <div className="border-4 border-foreground rounded-lg shadow-[8px_8px_0px_hsl(var(--accent))] my-12">
                      <Image
                          src={spanishCafeImage.imageUrl}
                          alt={spanishCafeImage.description}
                          width={800}
                          height={500}
                          className="rounded-md w-full h-auto"
                          data-ai-hint={spanishCafeImage.imageHint}
                      />
                  </div>
              )}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {userTypes.map(user => (
                    <FeatureCard key={user.title} {...user} />
                  ))}
              </div>
          </section>

          <section className="text-center max-w-3xl mx-auto">
            <SectionTitle>Why Not Just Change System Settings?</SectionTitle>
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground mt-8">
              Because it's overkill for most people. Switching OS keyboard layouts moves punctuation around and causes more confusion than it solves. If you write in Spanish occasionally, this tool is faster, simpler, and requires zero configuration.
            </p>
          </section>
          
          <section className="space-y-8 max-w-4xl mx-auto">
              <SectionTitle>Quick Typing Tips</SectionTitle>
              <div className="space-y-4">
                {typingTips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-4 p-4 border-2 border-foreground rounded-lg bg-card">
                    <Lightbulb className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
                    <p className="text-lg text-muted-foreground">{tip}</p>
                  </div>
                ))}
              </div>
          </section>
          
          <section className="space-y-8 max-w-4xl mx-auto">
              <SectionTitle>Frequently Asked Questions</SectionTitle>
              <Accordion type="single" collapsible className="w-full border-2 border-foreground rounded-lg bg-card shadow-[4px_4px_0px_hsl(var(--foreground))]">
                  {faqs.map((faq, index) => (
                      <AccordionItem value={`item-${index}`} key={index} className={index === faqs.length - 1 ? "border-b-0" : ""}>
                          <AccordionTrigger className="text-left text-xl font-headline font-bold p-6 hover:no-underline">
                              <HelpCircle className="w-6 h-6 mr-4 text-accent flex-shrink-0" /> {faq.q}
                          </AccordionTrigger>
                          <AccordionContent className="text-lg px-6 pb-6 text-muted-foreground">
                              {faq.a}
                          </AccordionContent>
                      </AccordionItem>
                  ))}
              </Accordion>
          </section>
          
          <section>
              <Card className="bg-accent/20 border-4 border-foreground shadow-[8px_8px_0px_hsl(var(--foreground))]">
                  <CardHeader>
                      <CardTitle className="text-3xl font-headline">Type smarter. Copy faster.</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className="text-lg text-foreground/90">Write Spanish correctly — every time.</p>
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
