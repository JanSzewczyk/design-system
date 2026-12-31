import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const typography = ["typography-blockquote", "typography-body", "typography-colored", "typography-heading"] as const;

// The utilities of `src/tailwind/typography.css`, which tailwind-merge would otherwise read as text colors.
// A typography utility replaces earlier classes setting the same properties. A later single utility such as
// `text-sm` or `font-normal` does not replace it: Tailwind orders that one after it in CSS, so both are kept.
const twMerge = extendTailwindMerge<(typeof typography)[number]>({
  extend: {
    classGroups: {
      "typography-blockquote": [{ text: ["blockquote"] }],
      "typography-body": [{ "text-body": ["xl", "lg", "default", "sm", "xs"] }],
      "typography-colored": [{ text: ["lead", "mute", "small", "code"] }],
      "typography-heading": [{ "text-display": ["xl", "lg", "md", "sm"] }, { "text-heading": ["h1", "h2", "h3", "h4"] }]
    },
    conflictingClassGroups: {
      "typography-blockquote": [...typography, "font-size", "leading", "text-color"],
      "typography-body": [...typography, "font-size", "leading", "font-weight"],
      "typography-colored": [...typography, "font-size", "leading", "font-weight", "text-color"],
      "typography-heading": [...typography, "font-size", "leading", "font-weight", "tracking"]
    }
  }
});

export function cn(...inputs: Array<ClassValue>) {
  return twMerge(clsx(inputs));
}
