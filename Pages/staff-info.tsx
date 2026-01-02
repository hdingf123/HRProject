import Head from 'next/head'
import PageContainer from '@/components/PageContainer'
import BottomNav from '@/components/BottomNav'
import TopBar from '@/components/TopBar'

export default function StaffInfoPage() {
  return (
    <>
      <Head>
        <title>Employee Details</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <PageContainer>
          <TopBar title="Employee Details" backHref="/staff-list" right={<button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 bg-transparent text-slate-900 dark:text-slate-50 gap-2 text-base font-bold leading-normal tracking-[0.015em] min-w-0 p-0"><span className="material-symbols-outlined !text-2xl">more_vert</span></button>} />
          <div className="flex p-4 @container">
            <div className="flex w-full flex-col gap-4 items-center">
              <div className="flex gap-4 flex-col items-center">
                <div
                  className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32"
                  data-alt="A portrait of Jane Doe, a smiling woman with brown hair."
                  style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDqqIHqWxvG2jjEqA_n6o99S96et-DgbGy_d70z07RZI7CQ6GYsBfTs9dIY-Ki7uTyapyPpR784ZUcZYUluTtYcb-FfCyCBFUM59JQFhr8FLzwkooGHC9qoOiw95CXH0KWye0iG4qOMh0aqgptqoPKrO5_xEKXLnLmG3dTQJID-vftT_qVFljWanPb1CSBxmZdu7sT4E5EjvkXpv-hYfyQwk8-R3K3VDMuBOdc_6rk2M2EoP8lhJGZH9UpyIEkRqg6d9-Zkz-x5")' }}
                />
                <div className="flex flex-col items-center justify-center">
                  <p className="text-slate-900 dark:text-slate-50 text-[22px] font-bold leading-tight tracking-[-0.015em] text-center">Jane Doe</p>
                  <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal text-center">Software Engineer</p>
                  <p className="text-slate-500 dark:text-slate-400 text-base font-normal leading-normal text-center">Engineering Department</p>
                </div>
              </div>
              <div className="flex w-full max-w-[480px] gap-3 @[480px]:w-auto">
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-slate-50 text-sm font-bold leading-normal tracking-[0.015em] flex-1 @[480px]:flex-auto">
                  <span className="truncate">Call</span>
                </button>
                <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] flex-1 @[480px]:flex-auto">
                  <span className="truncate">Email</span>
                </button>
              </div>
            </div>
          </div>
          <div className="pb-3 sticky top-[72px] bg-background-light dark:bg-background-dark z-10">
            <div className="flex border-b border-slate-200 dark:border-slate-700 px-4 justify-between">
              <a className="flex flex-col items-center justify-center border-b-[3px] border-b-primary text-slate-900 dark:text-slate-50 pb-[13px] pt-4 flex-1" href="#">
                <p className="text-slate-900 dark:text-slate-50 text-sm font-bold leading-normal tracking-[0.015em]">Personal Info</p>
              </a>
              <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-slate-500 dark:text-slate-400 pb-[13px] pt-4 flex-1" href="#">
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold leading-normal tracking-[0.015em]">Work History</p>
              </a>
              <a className="flex flex-col items-center justify-center border-b-[3px] border-b-transparent text-slate-500 dark:text-slate-400 pb-[13px] pt-4 flex-1" href="#">
                <p className="text-slate-500 dark:text-slate-400 text-sm font-bold leading-normal tracking-[0.015em]">Performance</p>
              </a>
            </div>
          </div>
          <div className="flex flex-col px-4 pt-4 pb-8 gap-4">
            <div className="flex items-center gap-4 bg-background-light dark:bg-background-dark min-h-[72px] py-2 justify-between">
              <div className="flex items-center gap-4">
                <div className="text-slate-900 dark:text-slate-50 flex items-center justify-center rounded-lg bg-slate-200 dark:bg-slate-700 shrink-0 size-12">
                  <span className="material-symbols-outlined">call</span>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-slate-900 dark:text-slate-50 text-base font-medium leading-normal line-clamp-1">Phone</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal line-clamp-2">+1 123-456-7890</p>
                </div>
              </div>
              <div className="shrink-0"><p className="text-primary text-base font-medium leading-normal cursor-pointer">Call</p></div>
            </div>
            <div className="flex items-center gap-4 bg-background-light dark:bg-background-dark min-h-[72px] py-2 justify-between">
              <div className="flex items-center gap-4">
                <div className="text-slate-900 dark:text-slate-50 flex items-center justify-center rounded-lg bg-slate-200 dark:bg-slate-700 shrink-0 size-12">
                  <span className="material-symbols-outlined">mail</span>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-slate-900 dark:text-slate-50 text-base font-medium leading-normal line-clamp-1">Email</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal line-clamp-2">jane.doe@example.com</p>
                </div>
              </div>
              <div className="shrink-0">
                <div className="text-slate-400 dark:text-slate-500 flex size-7 items-center justify-center">
                  <span className="material-symbols-outlined">arrow_forward_ios</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-background-light dark:bg-background-dark min-h-[72px] py-2 justify-between">
              <div className="flex items-center gap-4">
                <div className="text-slate-900 dark:text-slate-50 flex items-center justify-center rounded-lg bg-slate-200 dark:bg-slate-700 shrink-0 size-12">
                  <span className="material-symbols-outlined">location_on</span>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-slate-900 dark:text-slate-50 text-base font-medium leading-normal line-clamp-1">Address</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal line-clamp-2">123 Main Street, Anytown, USA</p>
                </div>
              </div>
              <div className="shrink-0">
                <div className="text-slate-400 dark:text-slate-500 flex size-7 items-center justify-center">
                  <span className="material-symbols-outlined">arrow_forward_ios</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-background-light dark:bg-background-dark min-h-[72px] py-2 justify-between">
              <div className="flex items-center gap-4">
                <div className="text-slate-900 dark:text-slate-50 flex items-center justify-center rounded-lg bg-slate-200 dark:bg-slate-700 shrink-0 size-12">
                  <span className="material-symbols-outlined">cake</span>
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-slate-900 dark:text-slate-50 text-base font-medium leading-normal line-clamp-1">Birthday</p>
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal line-clamp-2">October 26</p>
                </div>
              </div>
            </div>
          </div>
          <BottomNav />
      </PageContainer>
    </>
  )
}


