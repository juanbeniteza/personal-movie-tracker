"use client"

import { ThumbsDownIcon, ThumbsUpIcon } from "lucide-react"
import { RATINGS } from "@/lib/ratings"
import type { MovieRating } from "@/types"

interface Props {
  value: MovieRating | null
  onChange: (rating: MovieRating | null) => void
}

function RatingIcon({ rating }: { rating: MovieRating }) {
  if (rating === "LOVE") {
    return (
      <span className="flex items-center -space-x-1" aria-hidden="true">
        <ThumbsUpIcon className="size-4" />
        <ThumbsUpIcon className="size-4" />
      </span>
    )
  }
  if (rating === "LIKE") return <ThumbsUpIcon className="size-4" />
  if (rating === "MEH") return <ThumbsDownIcon className="size-4" />
  return (
    <span className="flex items-center -space-x-1" aria-hidden="true">
      <ThumbsDownIcon className="size-4" />
      <ThumbsDownIcon className="size-4" />
    </span>
  )
}

export function RatingGlyph({ rating }: { rating: MovieRating }) {
  return <RatingIcon rating={rating} />
}

export default function RatingPicker({ value, onChange }: Props) {
  return (
    <div>
      <label className="block text-[11px] font-medium uppercase tracking-widest text-zinc-400 mb-1.5">
        Rating
      </label>
      <div className="grid grid-cols-4 gap-2">
        {RATINGS.map(rating => {
          const isSelected = value === rating.value
          return (
            <button
              key={rating.value}
              type="button"
              onClick={() => onChange(isSelected ? null : rating.value)}
              className={[
                "flex h-10 items-center justify-center border text-zinc-500 transition-colors",
                isSelected
                  ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                  : "border-zinc-200 bg-zinc-50 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-600",
              ].join(" ")}
              aria-label={rating.label}
              title={rating.label}
            >
              <RatingIcon rating={rating.value} />
            </button>
          )
        })}
      </div>
    </div>
  )
}
