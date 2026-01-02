import Head from 'next/head'
import PageContainer from '@/components/PageContainer'
import BottomNav from '@/components/BottomNav'
import TopBar from '@/components/TopBar'
import { LanguageIcon, SunIcon, ArrowsRightLeftIcon, TrashIcon, ChevronRightIcon, BellIcon, MegaphoneIcon, PauseCircleIcon, LockClosedIcon, PhoneIcon, DevicePhoneMobileIcon, FingerPrintIcon, ClipboardDocumentCheckIcon } from '@heroicons/react/24/outline'

export default function SetupPage() {
  return (
    <>
      <Head>
        <title>设置</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <PageContainer>
          <TopBar title="设置" backHref="/homepage" />

          <div className="p-4 space-y-6">
            <div>
              <h3 className="px-4 pb-2 text-sm font-semibold text-[#888888] dark:text-[#a0aec0]">应用偏好</h3>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <LanguageIcon className="h-6 w-6 text-primary" />
                    <p className="text-base font-normal leading-normal">语言选择</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#888888] dark:text-[#a0aec0]">简体中文</span>
                    <ChevronRightIcon className="h-5 w-5 text-[#888888] dark:text-[#a0aec0]" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <SunIcon className="h-6 w-6 text-primary" />
                    <p className="text-base font-normal leading-normal">主题模式</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#888888] dark:text-[#a0aec0]">跟随系统</span>
                    <ChevronRightIcon className="h-5 w-5 text-[#888888] dark:text-[#a0aec0]" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <ArrowsRightLeftIcon className="h-6 w-6 text-primary" />
                    <p className="text-base font-normal leading-normal">字体大小</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#888888] dark:text-[#a0aec0]">中</span>
                    <ChevronRightIcon className="h-5 w-5 text-[#888888] dark:text-[#a0aec0]" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-4">
                    <TrashIcon className="h-6 w-6 text-primary" />
                    <p className="text-base font-normal leading-normal">清理缓存</p>
                  </div>
                  <ChevronRightIcon className="h-5 w-5 text-[#888888] dark:text-[#a0aec0]" />
                </div>
              </div>
            </div>

            <div>
              <h3 className="px-4 pb-2 text-sm font-semibold text-[#888888] dark:text-[#a0aec0]">通知设置</h3>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <BellIcon className="h-6 w-6 text-primary" />
                    <p className="text-base font-normal leading-normal">接收新消息通知</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input defaultChecked className="sr-only peer" type="checkbox" />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-primary peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary" />
                  </label>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <ClipboardDocumentCheckIcon className="h-6 w-6 text-primary" />
                    <p className="text-base font-normal leading-normal">审批提醒</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input defaultChecked className="sr-only peer" type="checkbox" />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-primary peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary" />
                  </label>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <MegaphoneIcon className="h-6 w-6 text-primary" />
                    <p className="text-base font-normal leading-normal">公告通知</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input defaultChecked className="sr-only peer" type="checkbox" />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-primary peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary" />
                  </label>
                </div>
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-4">
                    <PauseCircleIcon className="h-6 w-6 text-primary" />
                    <p className="text-base font-normal leading-normal">免打扰时段</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#888888] dark:text-[#a0aec0]">未设置</span>
                    <ChevronRightIcon className="h-5 w-5 text-[#888888] dark:text-[#a0aec0]" />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="px-4 pb-2 text-sm font-semibold text-[#888888] dark:text-[#a0aec0]">账户与安全</h3>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <LockClosedIcon className="h-6 w-6 text-primary" />
                    <p className="text-base font-normal leading-normal">修改登录密码</p>
                  </div>
                  <ChevronRightIcon className="h-5 w-5 text-[#888888] dark:text-[#a0aec0]" />
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <PhoneIcon className="h-6 w-6 text-primary" />
                    <p className="text-base font-normal leading-normal">绑定手机号</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[#888888] dark:text-[#a0aec0]">188****8888</span>
                    <ChevronRightIcon className="h-5 w-5 text-[#888888] dark:text-[#a0aec0]" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <DevicePhoneMobileIcon className="h-6 w-6 text-primary" />
                    <p className="text-base font-normal leading-normal">登录设备管理</p>
                  </div>
                  <ChevronRightIcon className="h-5 w-5 text-[#888888] dark:text-[#a0aec0]" />
                </div>
                <div className="flex items-center justify-between p-4">
                  <div className="flex items-center gap-4">
                    <FingerPrintIcon className="h-6 w-6 text-primary" />
                    <p className="text-base font-normal leading-normal">生物识别登录</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input className="sr-only peer" type="checkbox" />
                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-primary peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary" />
                  </label>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-lg transition-colors">退出登录</button>
            </div>
          </div>
          <BottomNav />
      </PageContainer>
    </>
  )
}


