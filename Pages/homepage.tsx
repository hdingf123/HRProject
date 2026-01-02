import Head from 'next/head'
import Link from 'next/link'
import PageContainer from '@/components/PageContainer'
import BottomNav from '@/components/BottomNav'
import { Bars3Icon, MagnifyingGlassIcon, CalendarDaysIcon, BanknotesIcon, PencilSquareIcon, ClipboardDocumentCheckIcon, ClockIcon, BriefcaseIcon, ChevronRightIcon } from '@heroicons/react/24/outline'

export default function HomePage() {
  return (
    <>
      <Head>
        <title>HRM App Home</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <PageContainer>
          <div className="max-w-sm mx-auto bg-background-light dark:bg-background-dark rounded-lg overflow-hidden h-screen flex flex-col shadow-none">
            <div className="p-4 flex-shrink-0">
              <header className="flex justify-between items-center mb-4">
                <button className="text-zinc-500 dark:text-zinc-400">
                  <Bars3Icon className="h-6 w-6" />
                </button>
                <div className="flex-grow mx-4">
                  <div className="relative">
                    <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400" />
                    <input type="text" placeholder="搜索..." className="w-full bg-gray-200 dark:bg-gray-700 border-none rounded-full pl-10 pr-4 py-2 text-zinc-900 dark:text-white placeholder-zinc-500 dark:placeholder-zinc-400 focus:ring-primary focus:border-primary" />
                  </div>
                </div>
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB01S-eF8B5JTv0R8AiT3pvRGaSUL7yIdlp74zv0lmRejjlWZnK1qqbbtYZu84iidiIQJLZTQFaal7Pp-5PIMCnppBjspaiquintw9eLVpBCkCCcJXi-7NRN6EBKqSEI3ftlb8H4bpzM8lUYv7SrJsktNVr6P1l9iiNx0K2TwASVBhNLT6HO8om80RcwQCeRvaURygoUvhUsMhGw8m0IdUIDGNQDbRhlPMIxqOyBePvpzFK9ftDURh7LyAtnY-W-ewcfFigobUS9wg" alt="User avatar" className="w-10 h-10 rounded-full" />
              </header>
            </div>
            <div className="flex-grow overflow-y-auto px-4" style={{ paddingBottom: '72px' }}>
              <div className="bg-primary rounded-lg p-6 mb-4 relative overflow-hidden">
                <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-white/20 rounded-full" />
                <div className="absolute -left-5 top-5 w-16 h-16 bg-white/20 rounded-full" />
                <h2 className="text-white text-xl font-bold mb-2">通知公告</h2>
                <p className="text-white/80 text-sm">您有 3 条未读通知。</p>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white dark:bg-zinc-800 rounded-lg p-4 flex flex-col items-center justify-center text-center shadow">
                  <CalendarDaysIcon className="h-8 w-8 text-primary mb-2" />
                  <h3 className="font-semibold text-zinc-900 dark:text-white">考勤管理</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">打卡与记录</p>
                </div>
                <div className="bg-white dark:bg-zinc-800 rounded-lg p-4 flex flex-col items-center justify-center text-center shadow">
                  <BanknotesIcon className="h-8 w-8 text-primary mb-2" />
                  <h3 className="font-semibold text-zinc-900 dark:text-white">工资查询</h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">查看工资条</p>
                </div>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white px-1">常用功能</h3>
                <Link href="/leave" className="flex items-center p-3 bg-white dark:bg-zinc-800 rounded-lg shadow transition-transform hover:scale-105">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                    <PencilSquareIcon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-grow">
                    <p className="font-semibold text-zinc-900 dark:text-white">请假申请</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">发起新的请假流程</p>
                  </div>
                  <ChevronRightIcon className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
                </Link>
                <Link href="/approvals" className="flex items-center p-3 bg-white dark:bg-zinc-800 rounded-lg shadow transition-transform hover:scale-105">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                    <ClipboardDocumentCheckIcon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-grow">
                    <p className="font-semibold text-zinc-900 dark:text-white">审批中心</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">处理待办审批</p>
                  </div>
                  <ChevronRightIcon className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
                </Link>
                <a href="#" className="flex items-center p-3 bg-white dark:bg-zinc-800 rounded-lg shadow transition-transform hover:scale-105">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                    <ClockIcon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-grow">
                    <p className="font-semibold text-zinc-900 dark:text-white">加班申请</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">申请加班或查看记录</p>
                  </div>
                  <ChevronRightIcon className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
                </a>
                <a href="#" className="flex items-center p-3 bg-white dark:bg-zinc-800 rounded-lg shadow transition-transform hover:scale-105">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mr-4">
                    <BriefcaseIcon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-grow">
                    <p className="font-semibold text-zinc-900 dark:text-white">出差申请</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">出差报备与审批</p>
                  </div>
                  <ChevronRightIcon className="h-5 w-5 text-zinc-500 dark:text-zinc-400" />
                </a>
              </div>
            </div>
            <BottomNav />
          </div>
      </PageContainer>
    </>
  )
}


