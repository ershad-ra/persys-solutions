import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Fusionne intelligemment les classes Tailwind en gérant les conflits et les conditions.
 * Utilise clsx pour la syntaxe conditionnelle et tailwind-merge pour la résolution des conflits.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}