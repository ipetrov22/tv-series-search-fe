import { useEffect, useState } from 'react';

const SLOW_AFTER_MS = 3000;

type LoadingMessageProps = {
  text?: string;
};

export function LoadingMessage({ text = 'Loading…' }: LoadingMessageProps) {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setIsSlow(true);
    }, SLOW_AFTER_MS);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <output className="flex items-center gap-3 text-muted">
      <span className="size-5 shrink-0 animate-spin rounded-full border-2 border-border border-t-accent" />
      {text} {isSlow && 'This is taking longer than usual.'}
    </output>
  );
}
