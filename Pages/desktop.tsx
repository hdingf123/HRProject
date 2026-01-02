import Head from 'next/head'
import Link from 'next/link'
import PageContainer from '@/components/PageContainer'
import TopBar from '@/components/TopBar'
import BottomNav from '@/components/BottomNav'

export default function DesktopPage() {
  const tiles = [
    { href: '/staff-list', icon: 'groups', title: '员工', desc: '员工管理与查询' },
    { href: '/leave', icon: 'calendar_month', title: '请假', desc: '请假申请与记录' },
    { href: '/salary', icon: 'payments', title: '薪资', desc: '薪资概览与明细' },
    { href: '/approvals', icon: 'approval', title: '审批', desc: '待办与审批流' },
    { href: '/setup', icon: 'settings', title: '设置', desc: '偏好与账户安全' },
    { href: '/homepage', icon: 'home', title: '首页', desc: '个性化首页' },
  ]

  return (
    <>
      <Head>
        <title>工作台</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <PageContainer>
        <TopBar title="工作台" />
        <div className="p-4">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
            {tiles.map(({ href, icon, title, desc }) => (
              <Link key={href} href={href} className="flex flex-col gap-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-4 hover:border-primary/50 transition-colors">
                <span className="material-symbols-outlined text-primary">{icon}</span>
                <div className="flex flex-col gap-1">
                  <h2 className="text-zinc-900 dark:text-white text-base font-bold leading-tight">{title}</h2>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-normal">{desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <BottomNav />
      </PageContainer>
    </>
  )
}



