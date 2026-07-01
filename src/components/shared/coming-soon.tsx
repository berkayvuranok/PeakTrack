import { Sparkles } from 'lucide-react'

import { EmptyState } from '@/components/shared/empty-state'
import { PageHeader } from '@/components/shared/page-header'

interface ComingSoonProps {
  title: string
  description: string
}

export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <div>
      <PageHeader title={title} description={description} />
      <EmptyState
        icon={Sparkles}
        title="Shipping in the next phase"
        description="This part of StrengthOS is on the roadmap and will land in an upcoming build."
      />
    </div>
  )
}
