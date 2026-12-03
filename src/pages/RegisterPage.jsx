import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import RegisterForm from '../components/auth/RegisterForm'
import { ROUTES } from '../utils/constants'
import { Check, Shirt } from 'lucide-react'

const RegisterPage = () => {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (isAuthenticated) navigate(ROUTES.DASHBOARD, { replace: true })
  }, [isAuthenticated, navigate])

  return (
    <div className="relative min-h-[100svh] overflow-hidden bg-[#07112f] bg-[url('/images/vividela-login-background.svg')] bg-cover bg-center">
      <div className="absolute inset-0 bg-gradient-to-br from-[#08143b]/40 via-[#07112f]/10 to-[#030817]/45" />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-[1600px] grid-cols-1 items-stretch gap-0 px-3 pb-0 pt-44 sm:px-6 sm:pb-6 sm:pt-48 lg:grid-cols-[minmax(400px,480px)_minmax(0,620px)] lg:justify-center lg:gap-12 lg:px-6 lg:py-6">
        <div className="flex max-h-[calc(100svh-11rem)] min-h-[calc(100svh-11rem)] flex-col overflow-y-auto rounded-t-[26px] border border-white/50 bg-slate-100/90 shadow-2xl shadow-slate-950/30 backdrop-blur-xl sm:max-h-[calc(100svh-15rem)] sm:min-h-[calc(100svh-15rem)] sm:rounded-[26px] lg:max-h-[calc(100svh-3rem)] lg:min-h-[calc(100svh-3rem)] lg:rounded-[30px]">
          <RegisterForm />
        </div>

        <aside className="hidden flex-col justify-center text-white lg:flex" aria-hidden="true">
          <div className="mb-14 flex items-center gap-4 self-end rounded-2xl border border-white/25 bg-white/10 px-5 py-4 shadow-xl backdrop-blur-lg">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-950/30">
              <Check size={25} strokeWidth={2.5} />
            </span>
            <span>
              <span className="block text-xs font-medium uppercase tracking-[0.18em] text-blue-100/80">Votre compte Vividela</span>
              <span className="mt-1 block text-base font-semibold">Le soin du linge, simplement.</span>
            </span>
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-blue-100/80">
            Prenez soin de vos vêtements
          </p>
          <h1 className="mt-3 text-6xl font-black tracking-[-0.06em] text-white xl:text-8xl">
            PRESS<span className="font-light text-white/60">ING</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-blue-50/85">
            Créez votre compte pour suivre vos vêtements, du dépôt jusqu’au retrait.
          </p>

          <div className="mt-16 flex items-center gap-3 text-sm text-blue-100/75">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-white/10">
              <Shirt size={18} />
            </span>
            <span>Le soin du linge, avec Vividela.</span>
          </div>
        </aside>

        <div className="absolute left-6 top-6 flex items-center gap-2 text-white sm:left-9 sm:top-7 lg:hidden">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600">
            <Shirt size={19} />
          </span>
          <span className="text-lg font-bold tracking-tight">Vividela</span>
        </div>
        <div className="absolute left-6 top-[5.25rem] text-[clamp(2rem,10vw,3rem)] font-black tracking-[-0.06em] text-white/90 sm:left-9 sm:top-[5.5rem] lg:hidden" aria-hidden="true">
          PRESS<span className="font-light text-white/60">ING</span>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
