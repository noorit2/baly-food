import {  clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';
const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': ['text-xxs'], // Add your custom text sizes
    },
  }
});
export function cn(...inputs) {
  return customTwMerge(clsx(inputs));
}