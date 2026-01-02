import Head from 'next/head'
import PageContainer from '@/components/PageContainer'
import BottomNav from '@/components/BottomNav'
import TopBar from '@/components/TopBar'

export default function SalaryPage() {
  return (
    <>
      <Head>
        <title>Salary Overview</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <PageContainer>
          <TopBar title="薪资概览" backHref="/homepage" />
          <div className="flex gap-3 p-3 overflow-x-hidden bg-background-light dark:bg-background-dark">
            <button className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-primary/20 pl-4 pr-2">
              <p className="text-primary text-sm font-medium leading-normal">2023年10月</p>
              <div className="text-primary">
                <span className="material-symbols-outlined">expand_more</span>
              </div>
            </button>
          </div>
          <div className="p-4 @container">
            <div className="flex flex-col items-stretch justify-start rounded-xl shadow-lg bg-white dark:bg-slate-800">
              <div className="flex w-full flex-col items-stretch justify-center gap-2 p-6">
                <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal">本月实发</p>
                <p className="text-[#333333] dark:text-white text-4xl font-bold leading-tight tracking-[-0.015em]">¥15,000.00</p>
                <div className="mt-4 flex w-full items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-green-500" />
                    <div>
                      <p className="text-slate-500 dark:text-slate-400 text-sm">总收入</p>
                      <p className="text-[#333333] dark:text-white font-medium">¥20,000.00</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-red-500" />
                    <div>
                      <p className="text-slate-500 dark:text-slate-400 text-sm">总扣除</p>
                      <p className="text-[#333333] dark:text-white font-medium">¥5,000.00</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="px-4 py-2">
            <h3 className="text-[#333333] dark:text-white text-lg font-semibold">明细</h3>
          </div>
          <div className="flex flex-col gap-1 px-2">
            <div className="flex items-center gap-4 bg-white dark:bg-slate-800 px-4 min-h-[72px] py-2 justify-between rounded-lg">
              <div className="flex items-center gap-4">
                <div className="text-green-600 dark:text-green-400 flex items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/50 shrink-0 size-12">
                  <span className="material-symbols-outlined">add</span>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-[#333333] dark:text-white text-base font-medium leading-normal line-clamp-1">收入明细</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal line-clamp-2">基本工资、绩效奖金、各类补贴</p>
                </div>
              </div>
              <div className="shrink-0"><p className="text-green-600 dark:text-green-400 text-base font-medium leading-normal">¥20,000.00</p></div>
            </div>
            <div className="flex items-center gap-4 bg-white dark:bg-slate-800 px-4 min-h-[72px] py-2 justify-between rounded-lg">
              <div className="flex items-center gap-4">
                <div className="text-red-600 dark:text-red-400 flex items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/50 shrink-0 size-12">
                  <span className="material-symbols-outlined">remove</span>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-[#333333] dark:text-white text-base font-medium leading-normal line-clamp-1">扣除明细</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal line-clamp-2">个人所得税、社保、公积金</p>
                </div>
              </div>
              <div className="shrink-0"><p className="text-red-600 dark:text-red-400 text-base font-medium leading-normal">- ¥5,000.00</p></div>
            </div>
          </div>
          <div className="p-4 mt-auto">
            <button className="w-full h-12 flex items-center justify-center rounded-lg bg-primary text-white font-semibold text-base shadow-lg">
              生成薪资报告
            </button>
          </div>
          <BottomNav />
      </PageContainer>
    </>
  )
}


