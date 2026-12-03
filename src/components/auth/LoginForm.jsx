import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../../context/AuthContext'
import { validateLoginForm } from '../../utils/validators'
import { ROUTES } from '../../utils/constants'
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Shirt, User } from 'lucide-react'

const INPUT_BASE = 'h-[52px] w-full rounded-[14px] border bg-white/80 py-3 pl-[52px] pr-4 text-sm text-slate-900 shadow-sm shadow-slate-900/[0.03] transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60'

const LoginForm = () => {
  const [formData, setFormData]         = useState({ identifier: '', password: '' })
  const [fieldErrors, setFieldErrors]   = useState({})
  const [showPassword, setShowPassword] = useState(false)

  const { login, isLoading, error, clearError } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const inputRef = useRef(null)

  useEffect(() => { inputRef.current?.focus() }, [])

  useEffect(() => {
    if (error) { toast.error(error); clearError() }
  }, [error, clearError])

  useEffect(() => {
    if (location.state?.from) {
      toast.info('Veuillez vous connecter pour accéder à cette page.')
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const from = location.state?.from?.pathname || ROUTES.DASHBOARD

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (fieldErrors[name]) setFieldErrors(prev => ({ ...prev, [name]: null }))
    if (error) clearError()
  }

  const handleBlur = (e) => {
    const { name } = e.target
    const allErrors = validateLoginForm(formData)
    if (allErrors[name]) setFieldErrors(prev => ({ ...prev, [name]: allErrors[name] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validateLoginForm(formData)
    if (Object.keys(errors).length > 0) { setFieldErrors(errors); return }
    const result = await login(formData)
    if (result.success) navigate(from, { replace: true })
  }

  const fieldClass = (name) =>
    `${INPUT_BASE} ${
      !formData[name]       ? 'border-white focus:border-blue-500 focus:ring-blue-100' :
      fieldErrors[name]     ? 'border-red-400 focus:border-red-400 focus:ring-red-100 bg-red-50/90' :
                              'border-green-400 focus:border-green-400 focus:ring-green-100'
    }`

  return (
    <div className="flex h-full flex-1 flex-col p-6 sm:p-9 lg:px-10 lg:py-9 animate-fade-in-up">
      <div className="hidden items-center gap-3 lg:flex">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-900/20">
          <Shirt size={20} />
        </span>
        <span>
          <span className="block text-base font-bold leading-tight text-slate-950">Vividela</span>
          <span className="block text-xs text-slate-500">Gestion de pressing</span>
        </span>
      </div>

      <div className="my-auto py-8 lg:py-10">
        <div className="mb-7">
          <div className="mb-3 inline-flex h-9 items-center rounded-full border border-blue-200/80 bg-blue-50/80 px-3 text-xs font-semibold tracking-wide text-blue-800 lg:hidden">
            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-blue-600" />
            CONNEXION À VOTRE COMPTE
          </div>
          <h2 className="text-[30px] font-bold leading-tight tracking-[-0.04em] text-slate-950 sm:text-[34px]">
            Bon retour parmi nous
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
            Connectez-vous pour suivre vos vêtements, du dépôt jusqu’au retrait.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">

          {/* Identifiant */}
          <div>
            <label htmlFor="identifier" className="mb-1.5 block text-[13px] font-semibold text-slate-700">
              Email ou nom d'utilisateur
            </label>
            <div className="relative">
              <span className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[10px] bg-slate-200/80 text-slate-500">
                <User size={17} />
              </span>
              <input
                id="identifier"
                ref={inputRef}
                type="text"
                name="identifier"
                className={fieldClass('identifier')}
                value={formData.identifier}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Votre adresse e-mail ou identifiant"
                autoComplete="username"
                disabled={isLoading}
              />
            </div>
            {fieldErrors.identifier && (
              <p className="mt-1 text-sm text-red-500">{fieldErrors.identifier}</p>
            )}
          </div>

          {/* Mot de passe */}
          <div>
            <label htmlFor="password" className="mb-1.5 block text-[13px] font-semibold text-slate-700">
              Mot de passe
            </label>
            <div className="relative">
              <span className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[10px] bg-slate-200/80 text-slate-500">
                <Lock size={17} />
              </span>
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                className={`${fieldClass('password')} pr-12`}
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="••••••••"
                autoComplete="current-password"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition-colors hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={showPassword ? 'Masquer' : 'Afficher'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {fieldErrors.password && (
              <p className="mt-1 text-sm text-red-500">{fieldErrors.password}</p>
            )}
          </div>

          {/* Bouton */}
          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 flex h-[54px] w-full items-center justify-between rounded-[15px] bg-slate-950 px-2.5 pl-5 text-sm font-semibold text-white shadow-lg shadow-slate-950/15 transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="flex items-center gap-2">
              {isLoading && <Loader2 size={17} className="animate-spin" />}
              {isLoading ? 'Connexion en cours...' : 'Se connecter'}
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-blue-600 transition-colors hover:bg-blue-500">
              <ArrowRight size={21} />
            </span>
          </button>
        </form>
      </div>

      <div className="pt-4 text-center text-sm text-slate-600 lg:pt-6">
        Pas encore de compte ?{' '}
        <Link to={ROUTES.REGISTER} className="font-semibold text-slate-950 underline decoration-blue-600 decoration-2 underline-offset-4 hover:text-blue-700">
          Créer un compte
        </Link>
      </div>
    </div>
  )
}

export default LoginForm
