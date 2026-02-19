import Link from 'next/link';
import { ThemeToggleButton } from '@/components/ThemeToggleButton';
import { Logo } from '@/components/Logo';

export function Header() {
  return (
    <header className="p-4 md:p-6 flex justify-between items-center border-b-4 border-foreground">
      <Link href="/" aria-label="Ultimate Keyboard homepage">
        <Logo />
      </Link>
      <ThemeToggleButton />
    </header>
  );
}
