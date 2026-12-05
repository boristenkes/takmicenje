import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Inicijali za avatar: "Ana Marić" -> "AM".
export function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" })

// Datum za prikaz, npr. "5 Dec 2026".
export function formatDate(date: Date) {
  return dateFormatter.format(date)
}
