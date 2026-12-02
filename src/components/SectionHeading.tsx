import type { ReactNode } from "react";
import { ArcaneMark } from "./ArcaneMark";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  as?: "h1" | "h2";
};

export function SectionHeading({
  eyebrow,
  title,
  children,
  as = "h2",
}: SectionHeadingProps) {
  const Title = as;

  return (
    <header className="max-w-3xl">
      <ArcaneMark className="mb-5 size-8 text-gold" />
      <p className="text-[0.72rem] font-medium tracking-[0.28em] text-gold uppercase">
        {eyebrow}
      </p>
      <Title className="font-display mt-4 text-4xl leading-[1.15] text-parchment sm:text-5xl">
        {title}
      </Title>
      {children ? (
        <div className="mt-6 max-w-2xl text-lg leading-relaxed text-parchment/78">
          {children}
        </div>
      ) : null}
    </header>
  );
}
