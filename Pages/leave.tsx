import Head from 'next/head'
import PageContainer from '@/components/PageContainer'
import BottomNav from '@/components/BottomNav'
import TopBar from '@/components/TopBar'

export default function LeavePage() {
  return (
    <>
      <Head>
        <title>Leave Application</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <PageContainer>
          <TopBar title="请假申请" backHref="/homepage" right={<p className="text-primary text-base font-bold leading-normal tracking-[0.015em] shrink-0">提交</p>} />
          <div className="p-4">
            <h3 className="text-[#333333] dark:text-gray-200 text-lg font-bold leading-tight tracking-[-0.015em] pb-2 pt-4">提交新申请</h3>
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-[#888888] dark:text-gray-400 text-base font-medium leading-normal pb-2">请假类型</p>
                <select className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#333333] dark:text-gray-200 focus:outline-0 focus:ring-0 border border-[#cfdbe7] dark:border-gray-600 bg-background-light dark:bg-background-dark focus:border-primary h-14 placeholder:text-[#888888] p-[15px] text-base font-normal leading-normal">
                  <option value="one">选择请假类型</option>
                  <option value="annual">年假</option>
                  <option value="sick">病假</option>
                  <option value="personal">事假</option>
                </select>
              </label>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 p-4">
              <div className="flex min-w-72 max-w-[336px] flex-1 flex-col gap-0.5">
                <div className="flex items-center p-1 justify-between">
                  <button>
                    <span className="material-symbols-outlined text-[#333333] dark:text-gray-200 flex size-10 items-center justify-center">chevron_left</span>
                  </button>
                  <p className="text-[#333333] dark:text-gray-200 text-base font-bold leading-tight flex-1 text-center">2023年10月</p>
                  <button>
                    <span className="material-symbols-outlined text-[#333333] dark:text-gray-200 flex size-10 items-center justify-center">chevron_right</span>
                  </button>
                </div>
                <div className="grid grid-cols-7">
                  <p className="text-[#888888] dark:text-gray-400 text-[13px] font-bold leading-normal tracking-[0.015em] flex h-12 w-full items-center justify-center pb-0.5">S</p>
                  <p className="text-[#888888] dark:text-gray-400 text-[13px] font-bold leading-normal tracking-[0.015em] flex h-12 w-full items-center justify-center pb-0.5">M</p>
                  <p className="text-[#888888] dark:text-gray-400 text-[13px] font-bold leading-normal tracking-[0.015em] flex h-12 w-full items-center justify-center pb-0.5">T</p>
                  <p className="text-[#888888] dark:text-gray-400 text-[13px] font-bold leading-normal tracking-[0.015em] flex h-12 w-full items-center justify-center pb-0.5">W</p>
                  <p className="text-[#888888] dark:text-gray-400 text-[13px] font-bold leading-normal tracking-[0.015em] flex h-12 w-full items-center justify-center pb-0.5">T</p>
                  <p className="text-[#888888] dark:text-gray-400 text-[13px] font-bold leading-normal tracking-[0.015em] flex h-12 w-full items-center justify-center pb-0.5">F</p>
                  <p className="text-[#888888] dark:text-gray-400 text-[13px] font-bold leading-normal tracking-[0.015em] flex h-12 w-full items-center justify-center pb-0.5">S</p>
                  {[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30].map((d, idx) => (
                    <button key={idx} className={`h-12 w-full text-[#333333] dark:text-gray-200 text-sm font-medium leading-normal ${d>=5 && d<=8 ? 'bg-primary/20' : ''}`}>
                      <div className={`flex size-full items-center justify-center ${d===5 || d===8 ? 'text-white rounded-full bg-primary' : 'rounded-full'}`}>{d}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex max-w-[480px] flex-wrap items-end gap-4 py-3">
              <label className="flex flex-col min-w-40 flex-1">
                <p className="text-[#888888] dark:text-gray-400 text-base font-medium leading-normal pb-2">请假事由</p>
                <textarea className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#333333] dark:text-gray-200 focus:outline-0 focus:ring-0 border border-[#cfdbe7] dark:border-gray-600 bg-background-light dark:bg-background-dark focus:border-primary min-h-36 placeholder:text-[#888888] p-[15px] text-base font-normal leading-normal" placeholder="请输入请假事由" />
              </label>
            </div>
            <div className="flex max-w-[480px] flex-col items-start gap-4 py-3">
              <p className="text-[#888888] dark:text-gray-400 text-base font-medium leading-normal">上传附件 (可选)</p>
              <button className="flex items-center justify-center w-24 h-24 rounded-lg border-2 border-dashed border-[#cfdbe7] dark:border-gray-600 hover:border-primary">
                <span className="material-symbols-outlined text-4xl text-[#888888] dark:text-gray-400">add_photo_alternate</span>
              </button>
            </div>
          </div>
          <div className="px-4 pt-8 pb-4">
            <h3 className="text-[#333333] dark:text-gray-200 text-lg font-bold leading-tight tracking-[-0.015em]">历史记录</h3>
            <div className="border-b border-gray-200 dark:border-gray-700 mt-4">
              <nav aria-label="Tabs" className="-mb-px flex space-x-8">
                <a className="border-primary text-primary whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm" href="#">全部</a>
                <a className="border-transparent text-[#888888] dark:text-gray-400 hover:text-primary hover:border-primary whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm" href="#">待审批</a>
                <a className="border-transparent text-[#888888] dark:text-gray-400 hover:text-primary hover:border-primary whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm" href="#">已批准</a>
                <a className="border-transparent text-[#888888] dark:text-gray-400 hover:text-primary hover:border-primary whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm" href="#">已拒绝</a>
              </nav>
            </div>
            <div className="space-y-4 mt-4">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#333333] dark:text-gray-200">年假</p>
                  <p className="text-sm text-[#888888] dark:text-gray-400">2023-10-05 ~ 2023-10-08</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#28a745]/20 text-[#28a745]">已批准</span>
                  <span className="material-symbols-outlined text-[#888888] dark:text-gray-400">chevron_right</span>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#333333] dark:text-gray-200">病假</p>
                  <p className="text-sm text-[#888888] dark:text-gray-400">2023-09-12 ~ 2023-09-12</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#ffc107]/20 text-[#ffc107]">待审批</span>
                  <span className="material-symbols-outlined text-[#888888] dark:text-gray-400">chevron_right</span>
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm flex items-center justify-between">
                <div>
                  <p className="font-semibold text-[#333333] dark:text-gray-200">事假</p>
                  <p className="text-sm text-[#888888] dark:text-gray-400">2023-08-21 ~ 2023-08-22</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#dc3545]/20 text-[#dc3545]">已拒绝</span>
                  <span className="material-symbols-outlined text-[#888888] dark:text-gray-400">chevron_right</span>
                </div>
              </div>
            </div>
            <div className="h-20" />
          </div>
          <BottomNav />
      </PageContainer>
    </>
  )
}


