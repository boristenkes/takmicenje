import { GuideAvatar } from "@/components/guides/guide-details"
import { StarRating } from "@/components/reviews/star-rating"
import type { GuideReview } from "@/lib/queries/reviews"
import { formatDate } from "@/lib/utils"

// Javne recenzije vodiča (profil vodiča).
export function ReviewList({ reviews }: { reviews: GuideReview[] }) {
  return (
    <ul className="grid gap-5">
      {reviews.map((r) => (
        <li key={r.id} className="grid gap-2 border-t pt-5 first:border-t-0 first:pt-0">
          <div className="flex items-center gap-3">
            <GuideAvatar name={r.authorName} image={r.authorImage} />
            <div className="grid gap-0.5">
              <p className="text-sm font-medium">{r.authorName}</p>
              <div className="flex items-center gap-2">
                <StarRating value={r.rating} />
                <span className="text-xs text-muted-foreground">{formatDate(r.createdAt)}</span>
              </div>
            </div>
          </div>
          <p className="text-sm leading-relaxed whitespace-pre-line text-muted-foreground">{r.comment}</p>
        </li>
      ))}
    </ul>
  )
}
