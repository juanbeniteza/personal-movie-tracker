import type { MovieRating } from "@/types"

export const RATINGS: { value: MovieRating; label: string }[] = [
  { value: "LOVE", label: "Love this" },
  { value: "LIKE", label: "Like this" },
  { value: "MEH", label: "Meh" },
  { value: "HATE", label: "Hate this" },
]

export function isMovieRating(value: unknown): value is MovieRating {
  return typeof value === "string" && RATINGS.some(rating => rating.value === value)
}
