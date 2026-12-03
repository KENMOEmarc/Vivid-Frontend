import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../common/Navbar'
import { ROUTES } from '../../utils/constants'

const MainLayout = () => {
  const { pathname } = useLocation()
  const isLoginPage = pathname === ROUTES.LOGIN

  return (
    <div className="flex flex-col min-h-screen">
      {!isLoginPage && <Navbar />}

      <main className={`flex-1 ${isLoginPage ? '' : 'bg-slate-50'}`}>
        <Outlet />
      </main>

      {!isLoginPage && (
        <footer className="bg-slate-900 text-slate-400 py-4 text-center text-sm">
          <div className="max-w-7xl mx-auto px-4">
            © {new Date().getFullYear()} Vividela
          </div>
        </footer>
      )}
    </div>
  )
}

export default MainLayout
