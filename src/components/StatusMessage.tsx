import type { ReactNode } from 'react';

type StatusMessageProps = {
  title: string;
  children: ReactNode;
};

export function StatusMessage({ title, children }: StatusMessageProps) {
  return (
    <div className="flex flex-col items-center gap-4 py-12 text-center">
      <h1 className="text-3xl font-bold">{title}</h1>
      {children}
    </div>
  );
}
