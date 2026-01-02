import Head from 'next/head'
import PageContainer from '@/components/PageContainer'
import TopBar from '@/components/TopBar'
import BottomNav from '@/components/BottomNav'

export default function ApprovalsPage() {
  return (
    <>
      <Head>
        <title>审批</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <PageContainer>
        <TopBar title="审批" backHref="/homepage" />
        <div className="px-4 py-4 flex flex-col gap-3">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-zinc-900 dark:text-white">张三 - 请假申请</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">2023-10-05 ~ 2023-10-08 年假</p>
            </div>
            <span className="material-symbols-outlined text-zinc-400 dark:text-zinc-500">chevron_right</span>
          </div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-4 flex items-center justify-between">
            <div>
              <p className="font-semibold text-zinc-900 dark:text-white">李四 - 加班申请</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">2023-10-12 18:00-21:00</p>
            </div>
            <span className="material-symbols-outlined text-zinc-400 dark:text-zinc-500">chevron_right</span>
          </div>
        </div>
        <BottomNav />
      </PageContainer>
    </>
  )
}



