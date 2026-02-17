"use client";

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Eraser } from 'lucide-react';

type VirtualKeyboardProps = {
  layout: string[][];
  textAreaId: string;
};

const Key = ({
  char,
  onClick,
  isSpacebar = false,
  isBackspace = false,
}: {
  char: string;
  onClick: (char: string) => void;
  isSpacebar?: boolean;
  isBackspace?: boolean;
}) => (
    <Button
      onClick={() => onClick(char)}
      className={cn(
        'font-headline text-xl md:text-2xl h-14 md:h-16 rounded-lg border-2 border-foreground bg-card text-card-foreground shadow-[4px_4px_0px_hsl(var(--foreground))] transition-all duration-150 ease-out hover:shadow-[6px_6px_0px_hsl(var(--foreground))] active:shadow-[2px_2px_0px_hsl(var(--foreground))] active:translate-x-[2px] active:translate-y-[2px] flex-1',
        isSpacebar ? 'w-full min-w-[200px] sm:min-w-[300px] md:min-w-[500px]' : 'w-14 md:w-16',
        isBackspace && 'px-3'
      )}
      aria-label={isBackspace ? 'Backspace' : `Key ${char}`}
    >
      {isBackspace ? <Eraser className="h-6 w-6" /> : char}
    </Button>
);

export function VirtualKeyboard({ layout, textAreaId }: VirtualKeyboardProps) {
  const [text, setText] = useState('');

  const handleKeyPress = (char: string) => {
    if (char === 'Backspace') {
      setText((prev) => prev.slice(0, -1));
    } else {
      setText((prev) => prev + char);
    }
  };

  const addBackspaceToLayout = (layout: string[][]) => {
    const newLayout = layout.map(row => [...row]);
    if (newLayout[0] && !newLayout[0].includes('Backspace')) {
      newLayout[0].push('Backspace');
    }
    return newLayout;
  };

  const fullLayout = addBackspaceToLayout(layout);

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center gap-8 p-4">
      <Textarea
        id={textAreaId}
        value={text}
        readOnly
        className="w-full h-48 text-2xl rounded-lg border-2 border-foreground p-4 bg-background focus-visible:ring-accent focus-visible:ring-offset-0 focus-visible:ring-2 shadow-[4px_4px_0px_hsl(var(--foreground))] dark:shadow-[4px_4px_0px_hsl(var(--foreground))]"
        placeholder="Type here..."
      />
      <div className="flex flex-col gap-2 md:gap-3 items-center">
        {fullLayout.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-2 md:gap-3 justify-center flex-wrap">
            {row.map((char) => (
              <Key
                key={char}
                char={char}
                onClick={handleKeyPress}
                isSpacebar={char === ' '}
                isBackspace={char === 'Backspace'}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
