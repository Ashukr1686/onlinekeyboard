import { VirtualKeyboard } from "@/components/VirtualKeyboard";
import { THAI_KEY_LAYOUT } from "@/lib/constants";

export default function ThaiKeyboardPage() {
  return (
    <div className="flex flex-col items-center py-8">
      <h1 className="text-4xl md:text-6xl font-bold font-headline mb-8">Thai Keyboard</h1>
      <VirtualKeyboard layout={THAI_KEY_LAYOUT} textAreaId="thai-textarea" />
    </div>
  );
}
