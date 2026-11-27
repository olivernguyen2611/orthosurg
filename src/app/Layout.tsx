import { Outlet } from 'react-router'
import { TabNav } from './TabNav'
import { TopBar } from './TopBar'

export function Layout() {
  return (
    <div className="flex min-h-dvh bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <TabNav />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar />
        {/* pb chừa chỗ cho thanh tab dưới đáy trên điện thoại */}
        <main className="flex-1 px-4 pt-4 pb-[calc(5rem+env(safe-area-inset-bottom))] md:px-8 md:pt-6 md:pb-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
