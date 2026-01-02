import Head from 'next/head'
import { useCallback, useEffect, useMemo, useState } from 'react'
import PageContainer from '@/components/PageContainer'
import BottomNav from '@/components/BottomNav'

type Employee = {
  id: number | string
  user_name: string
  cn_name: string
  sex?: string
  mobile?: string
  company_id?: string
  shop_role?: string
  email?: string
  image?: string
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000'

export default function StaffListPage() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [formLoading, setFormLoading] = useState(false)
  const [formError, setFormError] = useState('')
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [formData, setFormData] = useState({
    user_name: '',
    cn_name: '',
    sex: '男',
    mobile: '',
    company_id: '',
    shop_role: '',
    email: '',
  })

  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const res = await fetch(`${API_BASE}/api/employees`)
      if (!res.ok) throw new Error('无法获取员工列表')
      const data: Employee[] = await res.json()
      setEmployees(data)
    } catch (err: any) {
      setError(err.message || '请求失败')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchEmployees()
  }, [fetchEmployees])

  const filteredEmployees = useMemo(() => {
    const keyword = search.trim().toLowerCase()
    if (!keyword) return employees
    return employees.filter((emp) => {
      return (
        emp.cn_name?.toLowerCase().includes(keyword) ||
        emp.user_name?.toLowerCase().includes(keyword) ||
        emp.company_id?.toLowerCase().includes(keyword) ||
        emp.shop_role?.toLowerCase().includes(keyword) ||
        emp.mobile?.toLowerCase().includes(keyword)
      )
    })
  }, [employees, search])

  const renderContent = () => {
    if (loading) {
      return <p className="text-center text-slate-500 dark:text-slate-400">正在加载员工数据...</p>
    }
    if (error) {
      return (
        <div className="text-center text-red-500">
          <p>{error}</p>
          <button
            className="mt-2 text-primary underline"
            onClick={() => {
              setLoading(true)
              setError('')
              fetchEmployees()
            }}
          >
            重试
          </button>
        </div>
      )
    }
    if (filteredEmployees.length === 0) {
      return <p className="text-center text-slate-500 dark:text-slate-400">未找到匹配的员工</p>
    }
    return (
      <div className="flex flex-col gap-3">
        {filteredEmployees.map((emp) => (
          <div
            key={emp.id}
            className="flex cursor-pointer items-center gap-4 rounded-xl bg-white dark:bg-slate-800 p-3 shadow-sm transition-all hover:bg-slate-50 dark:hover:bg-slate-700"
          >
            <img
              className="h-14 w-14 rounded-full object-cover"
              data-alt="Employee portrait"
              src={
                emp.image ||
                'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=160&q=80'
              }
            />
            <div className="flex-1">
              <p className="text-base font-semibold text-slate-900 dark:text-white">{emp.cn_name || emp.user_name}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {emp.company_id || '未分配部门'}
                {emp.shop_role ? ` - ${emp.shop_role}` : ''}
              </p>
              <p className="text-xs text-slate-400">
                {emp.sex || '未填写性别'} · {emp.mobile || '未填写手机号'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="text-primary text-sm"
                onClick={() => openForm(emp)}
              >
                编辑
              </button>
              <button
                className="text-red-500 text-sm"
                onClick={() => handleDelete(emp.id)}
              >
                删除
              </button>
            </div>
          </div>
        ))}
      </div>
    )
  }

  const resetForm = () => {
    setFormData({
      user_name: '',
      cn_name: '',
      sex: '男',
      mobile: '',
      company_id: '',
      shop_role: '',
      email: '',
    })
    setFormError('')
  }

  const openForm = (employee?: Employee) => {
    if (employee) {
      setEditingEmployee(employee)
      setFormData({
        user_name: employee.user_name || '',
        cn_name: employee.cn_name || '',
        sex: employee.sex || '男',
        mobile: employee.mobile || '',
        company_id: employee.company_id || '',
        shop_role: employee.shop_role || '',
        email: employee.email || '',
      })
    } else {
      setEditingEmployee(null)
      resetForm()
    }
    setShowForm(true)
  }

  const handleDelete = async (id: Employee['id']) => {
    if (!window.confirm('确定删除该员工吗？')) return
    try {
      await fetch(`${API_BASE}/api/employees/${id}`, { method: 'DELETE' })
      await fetchEmployees()
    } catch (err: any) {
      alert(err.message || '删除失败')
    }
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.user_name || !formData.cn_name || !formData.sex || !formData.mobile) {
      setFormError('工号、姓名、性别、手机号为必填')
      return
    }
    try {
      setFormLoading(true)
      setFormError('')
      const method = editingEmployee ? 'PUT' : 'POST'
      const url = editingEmployee
        ? `${API_BASE}/api/employees/${editingEmployee.id}`
        : `${API_BASE}/api/employees`
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      if (!res.ok) {
        const message = (await res.json())?.message || '保存失败'
        throw new Error(message)
      }
      await fetchEmployees()
      setShowForm(false)
      setEditingEmployee(null)
      resetForm()
    } catch (err: any) {
      setFormError(err.message || '保存失败')
    } finally {
      setFormLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>员工列表</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <PageContainer>
          <div className="flex flex-col flex-1">
            <header className="sticky top-0 z-10 bg-background-light dark:bg-background-dark p-4 pb-2">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">员工列表</h1>
                <button className="flex items-center justify-center rounded-full h-10 w-10 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  <span className="material-symbols-outlined">more_vert</span>
                </button>
              </div>
              <div className="mt-4 flex items-center gap-2">
                <div className="relative flex-1">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                  <input
                    className="w-full rounded-full border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 py-2.5 pl-10 pr-4 text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-primary focus:ring-primary"
                    placeholder="搜索员工姓名、部门或职位"
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <button className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  <span className="material-symbols-outlined">filter_list</span>
                </button>
              </div>
              <button
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-white text-sm font-semibold"
                onClick={() => openForm()}
              >
                新增员工
              </button>
            </header>
            <main className="flex-1 px-4 py-4">{renderContent()}</main>
            
          </div>
          <BottomNav />
          {showForm && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
              <div className="w-full max-w-md rounded-xl bg-white dark:bg-slate-800 p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {editingEmployee ? '编辑员工' : '新增员工'}
                  </h3>
                  <button className="text-slate-500" onClick={() => setShowForm(false)}>
                    ✕
                  </button>
                </div>
                <form className="space-y-4" onSubmit={handleFormSubmit}>
                  <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      工号（user_name）*
                    </label>
                    <input
                      className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
                      value={formData.user_name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, user_name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      中文名（cn_name）*
                    </label>
                    <input
                      className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
                      value={formData.cn_name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, cn_name: e.target.value }))}
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">性别（sex）*</label>
                      <select
                        className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
                        value={formData.sex}
                        onChange={(e) => setFormData((prev) => ({ ...prev, sex: e.target.value }))}
                      >
                        <option value="">请选择</option>
                        <option value="男">男</option>
                        <option value="女">女</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">手机号（mobile）*</label>
                      <input
                        className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
                        value={formData.mobile}
                        onChange={(e) => setFormData((prev) => ({ ...prev, mobile: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">部门/公司（company_id）</label>
                      <input
                        className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
                        value={formData.company_id}
                        onChange={(e) => setFormData((prev) => ({ ...prev, company_id: e.target.value }))}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-slate-700 dark:text-slate-300">角色</label>
                      <input
                        className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
                        value={formData.shop_role}
                        onChange={(e) => setFormData((prev) => ({ ...prev, shop_role: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300">邮箱</label>
                    <input
                      className="mt-1 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                  {formError && <p className="text-sm text-red-500">{formError}</p>}
                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      className="rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-slate-600 dark:text-slate-300"
                      onClick={() => {
                        setShowForm(false)
                        setEditingEmployee(null)
                      }}
                    >
                      取消
                    </button>
                    <button
                      type="submit"
                      className="rounded-lg bg-primary px-4 py-2 text-white"
                      disabled={formLoading}
                    >
                      {formLoading ? '保存中...' : '保存'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
      </PageContainer>
    </>
  )
}

