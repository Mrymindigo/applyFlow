"use client"

import Link from 'next/link'
import { FiChevronRight } from 'react-icons/fi'
import Title from '@/components/layout/Title'
import StatusBadge from '@/components/application/StatusBadge'
import { useApplications } from '@/context/ApplicationsContext'
import { useI18n } from '@/context/LocaleContext'
import { useNow } from '@/hooks/useNow'
import { formatDateTime } from '@/utils/date'
import { getNextSteps } from '@/utils/nextSteps'
import type { InterviewSituationProps } from '@/types/interviews'

/** "Next steps" card: scheduled interviews first, then applications waiting for an interview date. */
export default function UpcomingInterview({ href }: InterviewSituationProps) {
  const { applications } = useApplications()
  const { dict, locale } = useI18n()
  const now = useNow()
  const n = dict.dashboard.next

  const steps = now ? getNextSteps(applications, now, 3) : []

  return (
    <div className='flex flex-col gap-3 w-full h-full bg-background shadow-[0_8px_30px_rgba(139,92,246,0.18)] px-4 py-2 rounded-3xl'>
      <Title title={n.title} />

      <div className="flex min-h-0 flex-1 flex-col justify-between gap-2 px-4 pb-2">
        {steps.length === 0 ? (
          <p className="py-6 text-center text-sm text-text-secondary">{n.empty}</p>
        ) : (
          <ul className="divide-y divide-black/5 overflow-y-auto">
            {steps.map((step) => {
              const { application } = step
              return (
                <li key={application.id} className="flex items-center gap-3 py-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-text-primary">
                      {application.title || application.company}
                    </p>
                    <p className="truncate text-xs text-text-secondary">
                      {application.company} ·{' '}
                      {step.kind === 'scheduled'
                        ? formatDateTime(step.interview.at, locale)
                        : n.noDate}
                    </p>
                  </div>
                  <StatusBadge status={application.status} />
                </li>
              )
            })}
          </ul>
        )}

        <Link href={href} className="inline-flex items-center gap-1 text-sm font-medium text-[#8B5CF6] hover:underline">
          {n.viewAll} <FiChevronRight size={14} className="rtl:rotate-180" />
        </Link>
      </div>
    </div>
  )
}
