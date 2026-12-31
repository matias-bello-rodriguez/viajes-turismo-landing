// ponytail: plain join; swap for clsx + tailwind-merge if conflicting classes become a problem.
export const cn = (...classes: (string | false | null | undefined)[]) =>
  classes.filter(Boolean).join(" ");
