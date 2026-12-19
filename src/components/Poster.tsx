type PosterProps = {
  src: string | undefined;
  alt: string;
};

export function Poster({ src, alt }: PosterProps) {
  return (
    // Same shape as TVmaze posters, so the page doesn't jump while images load
    <div className="grid aspect-210/295 w-full place-items-center bg-border text-sm text-muted">
      {src ? (
        <img src={src} alt={alt} loading="lazy" className="size-full object-cover" />
      ) : (
        'No image'
      )}
    </div>
  );
}
