"use client";

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Eraser, Copy, Delete } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

type KeyData = string | { char: string; reading: string };

type VirtualKeyboardProps = {
  layout: KeyData[][];
  textAreaId: string;
};

const Key = ({
  keyData,
  onClick,
  isSpacebar = false,
  isBackspace = false,
}: {
  keyData: KeyData;
  onClick: (char: string) => void;
  isSpacebar?: boolean;
  isBackspace?: boolean;
}) => {
  const char = typeof keyData === 'string' ? keyData : keyData.char;
  const reading = typeof keyData === 'object' ? keyData.reading : null;

  return (
    <Button
      onClick={() => onClick(char)}
      className={cn(
        'font-headline h-16 rounded-lg border-2 border-foreground bg-card text-card-foreground shadow-[4px_4px_0px_hsl(var(--foreground))] transition-all duration-150 ease-out hover:shadow-[6px_6px_0px_hsl(var(--foreground))] active:shadow-[2px_2px_0px_hsl(var(--foreground))] active:translate-x-[2px] active:translate-y-[2px] flex-1 flex items-center justify-center',
        isSpacebar ? 'w-full min-w-[200px] sm:min-w-[300px] md:min-w-[500px]' : 'w-16',
        isBackspace && 'px-3',
        reading ? 'text-lg' : 'text-xl md:text-2xl'
      )}
      aria-label={isBackspace ? 'Backspace' : `Key ${char}`}
    >
      {isBackspace ? (
        <Delete className="h-6 w-6" />
      ) : reading ? (
        <div className="flex flex-col items-center justify-center leading-tight">
          <span className="text-xs font-sans font-medium opacity-80">{reading}</span>
          <span className="text-xl">{char}</span>
        </div>
      ) : (
        char
      )}
    </Button>
  );
};

export function VirtualKeyboard({ layout, textAreaId }: VirtualKeyboardProps) {
  const [text, setText] = useState('');
  const { toast } = useToast();

  const handleKeyPress = (char: string) => {
    if (char === 'Backspace') {
      setText((prev) => prev.slice(0, -1));
    } else {
      setText((prev) => prev + char);
    }
  };

  const handleCopy = () => {
    if (!text) {
        toast({
            variant: "destructive",
            title: "Nothing to copy",
            description: "The text area is empty.",
        });
        return;
    }
    navigator.clipboard.writeText(text).then(() => {
        toast({
            title: "Copied to clipboard!",
        });
    }).catch(err => {
        console.error('Failed to copy text: ', err);
        toast({
            variant: "destructive",
            title: "Failed to copy",
            description: "Could not copy text to clipboard.",
        });
    });
  };

  const handleClear = () => {
    setText('');
    if (text) {
      toast({
          title: "Text cleared",
      });
    }
  };

  const addBackspaceToLayout = (layout: KeyData[][]) => {
    const newLayout = layout.map(row => [...row]);
    const firstRowHasBackspace = newLayout[0]?.some(key => (typeof key === 'string' ? key : key.char) === 'Backspace');
    
    if (newLayout[0] && !firstRowHasBackspace) {
      newLayout[0].push('Backspace');
    }
    return newLayout;
  };

  const fullLayout = addBackspaceToLayout(layout);

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col items-center gap-8 p-4">
      <div className="relative w-full">
        <Textarea
          id={textAreaId}
          value={text}
          readOnly
          className="w-full h-48 text-2xl rounded-lg border-2 border-foreground p-4 pr-16 bg-background focus-visible:ring-accent focus-visible:ring-offset-0 focus-visible:ring-2 shadow-[4px_4px_0px_hsl(var(--foreground))] dark:shadow-[4px_4px_0px_hsl(var(--foreground))]"
          placeholder="Type here..."
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2">
            <Button
                onClick={handleCopy}
                variant="ghost"
                size="icon"
                className="h-10 w-10 border-2 border-foreground bg-card text-card-foreground shadow-[2px_2px_0px_hsl(var(--foreground))] transition-all duration-150 ease-out hover:shadow-[4px_4px_0px_hsl(var(--foreground))] active:shadow-[1px_1px_0px_hsl(var(--foreground))] active:translate-x-px active:translate-y-px"
                aria-label="Copy text"
            >
                <Copy className="h-5 w-5" />
            </Button>
            <Button
                onClick={handleClear}
                variant="ghost"
                size="icon"
                className="h-10 w-10 border-2 border-foreground bg-card text-card-foreground shadow-[2px_2px_0px_hsl(var(--foreground))] transition-all duration-150 ease-out hover:shadow-[4px_4px_0px_hsl(var(--foreground))] active:shadow-[1px_1px_0px_hsl(var(--foreground))] active:translate-x-px active:translate-y-px"
                aria-label="Clear text"
            >
                <Eraser className="h-5 w-5" />
            </Button>
        </div>
      </div>
      <div className="flex flex-col gap-2 md:gap-3 items-center">
        {fullLayout.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-2 md:gap-3 justify-center flex-wrap">
            {row.map((keyData) => {
              const char = typeof keyData === 'string' ? keyData : keyData.char;
              return (
                <Key
                  key={char}
                  keyData={keyData}
                  onClick={handleKeyPress}
                  isSpacebar={char === ' '}
                  isBackspace={char === 'Backspace'}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
