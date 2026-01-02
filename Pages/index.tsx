import Head from 'next/head'
import { useState } from 'react'
import { useRouter } from 'next/router'

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 简易本地校验：admin / 123456
    if (username === 'admin' && password === '123456') {
      setError('')
      router.push('/desktop')
      return
    }
    setError('账号或密码错误（示例账号：admin / 123456）')
  }

  return (
    <>
      <Head>
        <title>HRM Login</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <div className="bg-background-light dark:bg-background-dark font-display">
        <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden p-4">
          <div className="flex flex-col items-center justify-center flex-grow">
            <div className="w-full max-w-md">
              <div className="text-center mb-8">
                <span className="material-symbols-outlined text-primary text-6xl">
                  diversity_3
                </span>
              </div>
              <h1 className="text-[#0d141b] dark:text-white tracking-light text-[32px] font-bold leading-tight px-4 text-center pb-8 pt-6">
                欢迎登录人力资源管理系统
              </h1>
              <form onSubmit={handleSubmit}>
                <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-[#0d141b] dark:text-gray-300 text-base font-medium leading-normal pb-2">
                      用户名/手机号
                    </p>
                    <input
                      className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#0d141b] dark:text-white focus:outline-0 focus:ring-0 border-none bg-background-light dark:bg-background-dark ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus:ring-2 focus:ring-inset focus:ring-primary h-14 placeholder:text-[#4c739a] dark:placeholder:text-gray-500 p-4 text-base font-normal leading-normal"
                      placeholder="请输入用户名/手机号"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                    />
                  </label>
                </div>
                <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
                  <label className="flex flex-col min-w-40 flex-1">
                    <p className="text-[#0d141b] dark:text-gray-300 text-base font-medium leading-normal pb-2">
                      密码
                    </p>
                    <div className="flex w-full flex-1 items-stretch rounded-lg ring-1 ring-inset ring-gray-300 dark:ring-gray-700 focus-within:ring-2 focus-within:ring-inset focus-within:ring-primary">
                      <input
                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-l-lg text-[#0d141b] dark:text-white focus:outline-0 focus:ring-0 border-none bg-background-light dark:bg-background-dark h-14 placeholder:text-[#4c739a] dark:placeholder:text-gray-500 p-4 pr-2 text-base font-normal leading-normal"
                        placeholder="请输入密码"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      <div className="text-[#4c739a] dark:text-gray-500 flex bg-background-light dark:bg-background-dark items-center justify-center pr-4 rounded-r-lg border-l-0">
                        <span
                          className="material-symbols-outlined cursor-pointer"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? 'visibility_off' : 'visibility'}
                        </span>
                      </div>
                    </div>
                  </label>
                </div>
                <div className="flex px-4 py-3 mt-4">
                  <button
                    type="submit"
                    className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 flex-1 bg-primary text-slate-50 text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-background-dark"
                  >
                    <span className="truncate">登 录</span>
                  </button>
                </div>
              </form>
              {error && (
                <div className="px-4">
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}
              <div className="flex justify-between items-center px-4 pt-2">
                <p className="text-[#4c739a] dark:text-gray-500 text-sm font-normal leading-normal pb-3 pt-1 text-center underline cursor-pointer hover:text-primary">
                  忘记密码?
                </p>
                <p className="text-[#4c739a] dark:text-gray-500 text-sm font-normal leading-normal pb-3 pt-1 text-center underline cursor-pointer hover:text-primary">
                  注册账号
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

