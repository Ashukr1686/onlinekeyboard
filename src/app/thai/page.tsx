import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { VirtualKeyboard } from "@/components/VirtualKeyboard";
import { THAI_KEY_LAYOUT } from "@/lib/constants";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import {
  ArrowLeft,
  ArrowUp,
  BookText,
  Briefcase,
  CheckCircle2,
  ClipboardCopy,
  CloudOff,
  Globe,
  GraduationCap,
  HelpCircle,
  Keyboard,
  Languages,
  LayoutGrid,
  Lightbulb,
  Monitor,
  MousePointerClick,
  Plane,
  Smartphone,
  Sparkles,
  Tablet,
  Users,
  Zap,
} from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Thai Keyboard | Type Thai Instantly',
  description: 'Practice typing in Thai with our online keyboard using the Kedmanee layout. สวัสดี! Perfect for learners and anyone needing to type Thai characters.',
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

const features = [
  {
    icon: <Sparkles className="w-10 h-10" />,
    title: "Full Thai alphabet support",
    description: "Every consonant, vowel, tone mark, and special character in the Thai script is available — nothing is missing."
  },
  {
    icon: <LayoutGrid className="w-10 h-10" />,
    title: "Kedmanee keyboard layout",
    description: "The tool uses the standard Kedmanee layout, which is the most widely used Thai keyboard layout in Thailand."
  },
  {
    icon: <Globe className="w-10 h-10" />,
    title: "Works on any device",
    description: "Whether you're on a Windows PC, Mac, iPhone, Android phone, or tablet, the keyboard works seamlessly."
  },
  {
    icon: <ClipboardCopy className="w-10 h-10" />,
    title: "One-click copy",
    description: "A dedicated copy button lets you grab your typed text instantly and paste it wherever you need."
  },
  {
    icon: <CloudOff className="w-10 h-10" />,
    title: "No installation required",
    description: "There's nothing to download or configure. The tool runs entirely in your browser."
  },
  {
    icon: <Zap className="w-10 h-10" />,
    title: "Completely free",
    description: "There are no subscriptions, no hidden fees, and no usage limits."
  },
];

const userTypes = [
  {
    icon: <GraduationCap className="w-10 h-10" />,
    title: "Language learners",
    description: "Practice typing and get comfortable with the Thai script and layout."
  },
  {
    icon: <Plane className="w-10 h-10" />,
    title: "Travelers to Thailand",
    description: "Quickly type place names, addresses, or messages on the go."
  },
  {
    icon: <Users className="w-10 h-10" />,
    title: "Thai diaspora and expats",
    description: "Stay in touch with family and friends back home in your native language."
  },
  {
    icon: <BookText className="w-10 h-10" />,
    title: "Students and academics",
    description: "Work with Thai texts and primary sources without friction."
  },
  {
    icon: <Briefcase className="w-10 h-10" />,
    title: "Businesses and translators",
    description: "Handle Thai-language content efficiently and accurately."
  },
  {
    icon: <Languages className="w-10 h-10" />,
    title: "Phonetic Guide",
    description: "Added for clear understanding and easier learning for non-native speakers."
  }
];

const typingTips = [
  "Type consonants first, then vowels. In Thai, you almost always type the consonant of a syllable before the vowel.",
  "Tone marks go after the consonant. When a syllable needs a tone mark, type the consonant first, then any final consonant (if present), then the tone mark.",
  "Thai has no spaces between words. Traditional Thai writing doesn't use spaces to separate words the way English does.",
  "Thai numerals vs Arabic numerals. Thai has its own set of numerals (๑, ๒, ๓...) but Arabic numerals (1, 2, 3) are also widely used in everyday Thai writing.",
  "Practice on a layout chart. If you're learning to touch-type in Thai, print out a Kedmanee layout chart and practice associating the physical keys with their Thai equivalents."
];

const faqs = [
  {
    q: "How do I type Thai on a computer without a Thai keyboard?",
    a: "The easiest way is to use an online Thai virtual keyboard like this one. Simply open the tool in your browser, click the characters you need, and copy the text. No setup required."
  },
  {
    q: "What is the Thai keyboard layout called?",
    a: "The standard Thai keyboard layout is called the Kedmanee layout. There is also an alternative layout called Pattachote, but Kedmanee is by far the most common and is used in this tool."
  },
  {
    q: "Can I use this Thai keyboard on mobile?",
    a: "Yes. The tool is fully responsive and works on iPhones, Android phones, and tablets. You can tap characters on the on-screen keyboard just as easily as on a desktop."
  },
  {
    q: "Is this tool free to use?",
    a: "Completely free. There are no fees, no sign-ups, and no usage limits."
  },
  {
    q: "Can I use this to type Thai on social media?",
    a: "Yes. Once you've typed your Thai text in the tool, just copy it and paste it into any text field — Facebook, Instagram, Twitter, Line, WhatsApp, or any other platform."
  },
  {
    q: "How do I add a Thai keyboard to Windows or Mac?",
    a: "On Windows, go to Settings → Time & Language → Language, and add Thai. On Mac, go to System Settings → Keyboard → Input Sources and add Thai. However, if you just need to type Thai quickly without changing your system settings, this online tool is the faster option."
  },
  {
    q: "Does the tool support Thai tone marks?",
    a: "Yes, all four Thai tone mark symbols (่ ้ ๊ ๋) are included on the keyboard."
  },
  {
    q: "Is my typed text saved anywhere?",
    a: "No. The tool runs entirely in your browser and nothing you type is saved or transmitted anywhere."
  }
];


export default function ThaiKeyboardPage() {
  const thaiMarketImage = PlaceHolderImages.find(img => img.id === 'thai-market');
  const typingHandsImage = PlaceHolderImages.find(img => img.id === 'typing-hands');
  const languageLearningImage = PlaceHolderImages.find(img => img.id === 'language-learning-desk');

  return (
    <div className="flex flex-col py-8">
      <div className="w-full max-w-5xl mx-auto mb-8 px-4">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group">
              <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
              <span>Back to Home</span>
          </Link>
      </div>
      <div id="keyboard-area" className="flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-bold font-headline mb-2 text-center px-4">Thai Keyboard</h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 text-center px-4">Type Thai Instantly, No Installation Needed</p>
        <VirtualKeyboard layout={THAI_KEY_LAYOUT} textAreaId="thai-textarea" />

        <div className="w-full max-w-6xl mx-auto mt-16 md:mt-24 space-y-16 md:space-y-24 px-4">
          
          <section className="text-center max-w-3xl mx-auto">
            <p className="text-xl md:text-2xl leading-relaxed text-muted-foreground">
              Whether you're a language learner practicing your first sentences, a traveler trying to message a local contact, or a professional working with Thai-language content, one problem always gets in the way: your keyboard doesn't have Thai characters. Our free Thai keyboard solves that instantly — no downloads, no settings to change, no technical knowledge required. Just open the page, start typing, and copy your Thai text wherever you need it.
            </p>
          </section>

          <section className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className="space-y-4">
                  <SectionTitle>What Is a Thai Keyboard?</SectionTitle>
                  <p className="text-lg text-muted-foreground">A Thai keyboard is an on-screen tool that lets you type Thai characters directly in your browser — on any device, anywhere in the world. Instead of installing a Thai language pack on your operating system or buying a specialized keyboard, you simply click or tap the characters you need.</p>
                  <p className="text-lg text-muted-foreground">Our tool supports the full Thai character set: consonants, vowels, tone marks, and punctuation — exactly as they appear on a standard Thai Kedmanee keyboard layout.</p>
              </div>
              {thaiMarketImage && (
                  <div className="border-4 border-foreground rounded-lg shadow-[8px_8px_0px_hsl(var(--primary))]">
                      <Image
                          src={thaiMarketImage.imageUrl}
                          alt={thaiMarketImage.description}
                          width={800}
                          height={600}
                          className="rounded-md w-full h-auto"
                          data-ai-hint={thaiMarketImage.imageHint}
                      />
                  </div>
              )}
          </section>

          <section className="space-y-8">
            <SectionTitle>How to Use the Tool</SectionTitle>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <Card className="p-6 border-2 border-foreground bg-card shadow-[4px_4px_0px_hsl(var(--foreground))]">
                <MousePointerClick className="w-12 h-12 mx-auto mb-4 text-accent"/>
                <h3 className="text-2xl font-bold font-headline mb-2">1. Open & Click</h3>
                <p className="text-muted-foreground">Open the Thai keyboard page and click any character on the on-screen keyboard to add it to the text box.</p>
              </Card>
              <Card className="p-6 border-2 border-foreground bg-card shadow-[4px_4px_0px_hsl(var(--foreground))]">
                <ClipboardCopy className="w-12 h-12 mx-auto mb-4 text-accent"/>
                <h3 className="text-2xl font-bold font-headline mb-2">2. Copy Text</h3>
                <p className="text-muted-foreground">After typing, click the copy button to copy your Thai text to your clipboard.</p>
              </Card>
              <Card className="p-6 border-2 border-foreground bg-card shadow-[4px_4px_0px_hsl(var(--foreground))]">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4 text-accent"/>
                <h3 className="text-2xl font-bold font-headline mb-2">3. That's It!</h3>
                <p className="text-muted-foreground">No learning curve, no confusion. Your text is ready to be pasted anywhere.</p>
              </Card>
            </div>
          </section>
          
          <section className="space-y-12">
              <SectionTitle>Key Features</SectionTitle>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {features.map(feature => (
                    <FeatureCard key={feature.title} {...feature} />
                  ))}
              </div>
          </section>

          <section className="space-y-12">
              <SectionTitle>Who Is This Tool For?</SectionTitle>
              {languageLearningImage && (
                  <div className="border-4 border-foreground rounded-lg shadow-[8px_8px_0px_hsl(var(--accent))] mb-12">
                      <Image
                          src={languageLearningImage.imageUrl}
                          alt={languageLearningImage.description}
                          width={800}
                          height={500}
                          className="rounded-md w-full h-auto"
                          data-ai-hint={languageLearningImage.imageHint}
                      />
                  </div>
              )}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {userTypes.map(user => (
                    <FeatureCard key={user.title} {...user} />
                  ))}
              </div>
          </section>

          <section className="space-y-8 max-w-4xl mx-auto text-lg">
              <SectionTitle>Understanding the Thai Keyboard</SectionTitle>
              <div className="space-y-4 text-muted-foreground">
                  <p>If you're new to typing in Thai, it helps to understand how the Thai keyboard is structured. The standard layout used in Thailand — and in this tool — is called the <strong>Kedmanee layout</strong>, named after its designer, Sod Kedmanee. It was designed in 1942 and remains the official standard for Thai keyboards today.</p>
                  <p>Unlike English keyboards, which place letters based on typing frequency (QWERTY), the Kedmanee layout organizes Thai characters based on their type. Consonants that are used more frequently are placed on the home row for easier access. Vowels, tone marks, and less common characters are distributed across the other rows.</p>
                  <p>One important thing to note about Thai is that it's not written left-to-right in a simple linear sequence the way English is. Vowels can appear above, below, before, or after the consonant they belong to. Tone marks also appear above consonants. This means the visual position of characters on the screen may not match the order you typed them — and that's completely normal. The keyboard handles this correctly.</p>
              </div>
              <Card className="border-2 border-foreground bg-primary/10 p-6">
                  <CardContent className="p-0 space-y-4">
                      <h3 className="text-2xl font-bold font-headline">Keyboard Overview:</h3>
                      <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                          <li><strong>Consonants (พยัญชนะ):</strong> Thai has 44 consonant characters, though only 42 are currently in use.</li>
                          <li><strong>Vowels (สระ):</strong> Thai has 32 vowel forms. Some are written before the consonant, some after, some above, and some below.</li>
                          <li><strong>Tone marks (วรรณยุกต์):</strong> Thai has 5 tones and 4 tone mark symbols (the fifth tone is the default and requires no mark).</li>
                          <li><strong>Special characters:</strong> The keyboard also includes Thai numerals (๐–๙), punctuation, and symbols used in formal Thai writing.</li>
                      </ul>
                  </CardContent>
              </Card>
          </section>
          
          <section className="space-y-8 max-w-4xl mx-auto">
              <SectionTitle>Thai Typing Tips for Beginners</SectionTitle>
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
              <Card className="bg-primary/20 border-4 border-foreground shadow-[8px_8px_0px_hsl(var(--foreground))]">
                  <CardHeader>
                      <CardTitle className="text-3xl font-headline">Conclusion</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <p className="text-lg text-foreground/90">Typing in Thai doesn't have to be complicated. Whether you need to write a single word or a full paragraph, our Thai keyboard gives you instant access to the complete Thai character set — right in your browser, on any device, for free. No installation, no configuration, no hassle. Just open the page, type, and copy. Try it now and see how easy Thai typing can be.</p>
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
