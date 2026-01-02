import Link from 'next/link'
import { useRouter } from 'next/router'
import {
  HomeIcon as HomeOutline,
  UsersIcon as UsersOutline,
  Squares2X2Icon as AppsOutline,
  ClipboardDocumentCheckIcon as ApprovalOutline,
  UserCircleIcon as AccountOutline,
} from '@heroicons/react/24/outline'
import {
  HomeIcon as HomeSolid,
  UsersIcon as UsersSolid,
  Squares2X2Icon as AppsSolid,
  ClipboardDocumentCheckIcon as ApprovalSolid,
  UserCircleIcon as AccountSolid,
} from '@heroicons/react/24/solid'

export default function BottomNav() {
  const router = useRouter()

  const items = [
    { href: '/homepage', label: '首页', outline: HomeOutline, solid: HomeSolid },
    { href: '/staff-list', label: '通讯录', outline: UsersOutline, solid: UsersSolid },
    { href: '/desktop', label: '工作台', outline: AppsOutline, solid: AppsSolid },
    { href: '/approvals', label: '审批', outline: ApprovalOutline, solid: ApprovalSolid },
    { href: '/setup', label: '我的', outline: AccountOutline, solid: AccountSolid },
  ]

  return (
    <>
      <div className="h-16" />
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t border-zinc-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-sm p-2">
        {items.map(({ href, label, outline: OutlineIcon, solid: SolidIcon }) => {
          const isActive = router.pathname === href
          return (
            <Link key={href} href={href} className={`flex flex-col items-center gap-1 p-2 rounded-lg ${isActive ? 'text-primary' : 'text-zinc-500 dark:text-zinc-400'}`}>
              {isActive ? (
                <SolidIcon className="h-6 w-6" />
              ) : (
                <OutlineIcon className="h-6 w-6" />
              )}
              <span className="text-xs font-semibold">{label}</span>
            </Link>
          )
        })}
      </div>
    </>
  )
}


