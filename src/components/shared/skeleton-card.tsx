import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

export function SkeletonCard({ className, chart = false }: { className?: string; chart?: boolean }) {
  return (
    <Card className={cn(className)}>
      <CardHeader>
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className="h-3 w-16" />
      </CardHeader>
      <CardContent>
        {chart ? (
          <Skeleton className="h-48 w-full" />
        ) : (
          <Skeleton className="h-7 w-20" />
        )}
      </CardContent>
    </Card>
  )
}
