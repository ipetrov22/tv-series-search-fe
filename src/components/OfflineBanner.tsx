import { useIsOnline } from '@/hooks/useIsOnline';

export function OfflineBanner() {
  const isOnline = useIsOnline();

  if (isOnline) {
    return null;
  }

  return (
    <output className="sticky top-0 z-10 block bg-amber-300 px-4 py-2 text-center font-semibold text-background">
      You're offline. Loading will continue once you're back online.
    </output>
  );
}
