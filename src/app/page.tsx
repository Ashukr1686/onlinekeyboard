import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  description: 'Easy-to-use online virtual keyboards for Spanish and Thai languages. Practice your typing with our neobrutalist-designed keyboards. No installation required.',
};

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-full py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-muted-foreground">
          Welcome to the
          <span className="block text-6xl md:text-8xl text-primary mt-2">Online Keyboards</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Link href="/spanish" className="group">
          <Card className="h-full border-4 border-foreground bg-accent/20 hover:bg-accent/40 transition-colors duration-300 shadow-[8px_8px_0px_hsl(var(--foreground))] hover:shadow-[10px_10px_0px_hsl(var(--primary))] hover:-translate-x-1 hover:-translate-y-1">
            <CardHeader className="p-8">
              <CardTitle className="text-4xl font-headline font-bold flex items-center justify-between">
                Spanish Keyboard
                <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity" />
              </CardTitle>
              <CardDescription className="text-lg text-foreground/80 pt-2">
                Type with all the special characters of the Spanish language. ¡Hola!
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Link href="/thai" className="group">
          <Card className="h-full border-4 border-foreground bg-primary/20 hover:bg-primary/40 transition-colors duration-300 shadow-[8px_8px_0px_hsl(var(--foreground))] hover:shadow-[10px_10px_0px_hsl(var(--accent))] hover:-translate-x-1 hover:-translate-y-1">
            <CardHeader className="p-8">
              <CardTitle className="text-4xl font-headline font-bold flex items-center justify-between">
                Thai Keyboard
                <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 transition-opacity" />
              </CardTitle>
              <CardDescription className="text-lg text-foreground/80 pt-2">
                Practice your Thai typing with the Kedmanee layout. สวัสดี!
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  );
}
