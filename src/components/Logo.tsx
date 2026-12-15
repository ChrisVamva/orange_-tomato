export const Logo = ({ className = "h-8 aspect-square" }: { className?: string }) => {
  const alt =
    "Orange Tomato orbit mark: a tomato outline with calyx crossed by an orange orbital swoosh";
  return (
    <span className={`inline-block aspect-square shrink-0 ${className}`}>
      <img
        src="/Logo/orange-tomato-orbit-mark-light-256w.webp"
        alt={alt}
        className="h-full w-full dark:hidden"
        loading="lazy"
        width={256}
        height={256}
      />
      <img
        src="/Logo/orange-tomato-orbit-mark-dark-256w.webp"
        alt={alt}
        className="hidden h-full w-full dark:block"
        loading="lazy"
        width={256}
        height={256}
      />
    </span>
  );
};
