/** Static SVG illustration. next/image adds nothing for SVGs in a static export. */
export function Picture({
  src,
  alt = "",
  className = "size-20",
}: {
  src: string;
  alt?: string;
  className?: string;
}) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} width={96} height={96} className={className} />;
}
