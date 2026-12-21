import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

const variants = {
  primary: "bg-ink text-white hover:bg-route-dark",
  payment: "bg-route text-white hover:bg-route-dark",
  sand: "bg-sand text-ink hover:bg-route-dark hover:text-white",
  light: "bg-white text-ink hover:bg-route-dark hover:text-white",
  outline: "border-[1.5px] border-ink bg-white text-ink",
};

const sizes = {
  compact: "px-5 py-2.5 text-small font-medium",
  medium: "min-h-12 px-5 font-semibold",
  default: "px-7 py-[15px] font-semibold",
  large: "px-[30px] py-4 font-semibold",
  field: "min-h-14 w-full px-5 font-semibold",
};

type SharedProps = {
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

type LinkButtonProps = SharedProps & { href: string };
type ActionButtonProps = SharedProps & { href?: undefined } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "className" | "children"
  >;

/** Looks like a button. Give it an `href` to go somewhere, or `onClick`/`type="submit"` to act. */
export function Button({
  children,
  variant = "primary",
  size = "default",
  ...rest
}: LinkButtonProps | ActionButtonProps) {
  const className = `inline-block rounded-control text-center no-underline transition-[background-color,color] duration-200 ${variants[variant]} ${sizes[size]}`;

  if (rest.href !== undefined) {
    return (
      <Link href={rest.href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" {...rest} className={className}>
      {children}
    </button>
  );
}
