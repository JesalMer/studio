import { Star, StarHalf } from "lucide-react"
import { cn } from "@/lib/utils"

interface RatingProps {
  value: number
  totalStars?: number
  className?: string
  starClassName?: string
}

export function Rating({
  value,
  totalStars = 5,
  className,
  starClassName,
}: RatingProps) {
  const fullStars = Math.floor(value)
  const halfStar = value % 1 >= 0.5 ? 1 : 0
  const emptyStars = totalStars - fullStars - halfStar

  return (
    <div className={cn("flex items-center", className)}>
      {[...Array(fullStars)].map((_, i) => (
        <Star
          key={`full-${i}`}
          className={cn("h-4 w-4 text-yellow-400 fill-yellow-400", starClassName)}
        />
      ))}
      {halfStar === 1 && (
        <StarHalf
          key="half"
          className={cn("h-4 w-4 text-yellow-400 fill-yellow-400", starClassName)}
        />
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star
          key={`empty-${i}`}
          className={cn("h-4 w-4 text-yellow-400", starClassName)}
        />
      ))}
    </div>
  )
}
