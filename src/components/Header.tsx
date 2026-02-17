import Link from 'next/link';
import { ThemeToggleButton } from '@/components/ThemeToggleButton';

export function Header() {
  return (
    <header className="p-4 md:p-6 flex justify-between items-center border-b-4 border-foreground">
      <Link href="/" className="text-2xl md:text-3xl font-headline font-bold">
        Ultimate Keyboard
      </Link>
      <ThemeToggleButton />
    </header>
  );
}
