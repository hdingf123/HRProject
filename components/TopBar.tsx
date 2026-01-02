import Link from 'next/link'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'

type TopBarProps = {
  title: string
  backHref?: string
  right?: React.ReactNode
}

export default function TopBar({ title, backHref, right }: TopBarProps) {
  return (
    <div className="sticky top-0 z-10 flex items-center bg-background-light dark:bg-background-dark p-4 pb-2 justify-between border-b border-gray-200 dark:border-gray-700">
      <div className="flex size-12 shrink-0 items-center">
        {backHref ? (
          <Link href={backHref} className="text-[#333333] dark:text-gray-200">
            <ArrowLeftIcon className="h-6 w-6" />
          </Link>
        ) : (
          <div className="w-6" />
        )}
      </div>
      <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] flex-1 text-center text-[#333333] dark:text-gray-200">{title}</h2>
      <div className="flex w-12 items-center justify-end">
        {right}
      </div>
    </div>
  )
}


