import type { Metadata } from 'next';
import { VirtualKeyboard } from "@/components/VirtualKeyboard";
import { THAI_KEY_LAYOUT } from "@/lib/constants";

export const metadata: Metadata = {
  title: 'Thai Virtual Keyboard (Kedmanee Layout)',
  description: 'Practice typing in Thai with our online virtual keyboard using the Kedmanee layout. สวัสดี! Perfect for learners and anyone needing to type Thai characters.',
};

export default function ThaiKeyboardPage() {
  return (
    <div className="flex flex-col items-center py-8">
      <h1 className="text-4xl md:text-6xl font-bold font-headline mb-2">Thai Keyboard</h1>
      <p className="text-lg md:text-xl text-muted-foreground mb-8">Type Thai Instantly, No Installation Needed</p>
      <VirtualKeyboard layout={THAI_KEY_LAYOUT} textAreaId="thai-textarea" />
    </div>
  );
}
