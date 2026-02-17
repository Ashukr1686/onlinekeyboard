import { VirtualKeyboard } from "@/components/VirtualKeyboard";
import { SPANISH_KEY_LAYOUT } from "@/lib/constants";

export default function SpanishKeyboardPage() {
  return (
    <div className="flex flex-col items-center py-8">
      <h1 className="text-4xl md:text-6xl font-bold font-headline mb-8">Spanish Keyboard</h1>
      <VirtualKeyboard layout={SPANISH_KEY_LAYOUT} textAreaId="spanish-textarea" />
    </div>
  );
}
