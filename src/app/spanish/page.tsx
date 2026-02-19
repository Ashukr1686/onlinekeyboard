import type { Metadata } from 'next';
import { VirtualKeyboard } from "@/components/VirtualKeyboard";
import { SPANISH_KEY_LAYOUT } from "@/lib/constants";

export const metadata: Metadata = {
  title: 'Spanish Virtual Keyboard',
  description: 'Type in Spanish with our online virtual keyboard. Includes all special characters like ñ, á, é, í, ó, ú, and ü. Easy to use and perfect for practice or when you don\'t have a Spanish keyboard layout.',
};

export default function SpanishKeyboardPage() {
  return (
    <div className="flex flex-col items-center py-8">
      <h1 className="text-4xl md:text-6xl font-bold font-headline mb-2">Spanish Keyboard</h1>
      <p className="text-lg md:text-xl text-muted-foreground mb-8">Type Spanish Instantly, No Installation Needed</p>
      <VirtualKeyboard layout={SPANISH_KEY_LAYOUT} textAreaId="spanish-textarea" />
    </div>
  );
}
