import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../../context/AuthContext'
import { validateRegisterForm } from '../../utils/validators'
import { ROUTES } from '../../utils/constants'
import {
  ArrowRight, AtSign, Eye, EyeOff, Loader2, Lock, Mail, Phone, UserPlus,
} from 'lucide-react'

const INPUT_BASE = 'h-[48px] w-full rounded-[14px] border bg-white/80 py-3 pl-[48px] pr-4 text-sm text-slate-900 shadow-sm shadow-slate-900/[0.03] transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60'

const INITIAL_FORM = {
  userName: '', email: '', phone: '', firstName: '', lastName: '',
  password: '', confirmPassword: ''
}

const RegisterForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [fieldErrors, setFieldErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const { register, isLoading, error, clearError } = useAuth()
  const navigate = useNavigate()
  const inputRef = useRef(null)

  useEffect(() => { inputRef.current?.focus() }, [])

  useEffect(() => {
    if (error) { toast.error(error); clearError() }
  }, [error, clearError])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (fieldErrors[name]) setFieldErrors(prev => ({ ...prev, [name]: null }))
    if (error) clearError()
  }

  const handleBlur = (e) => {
    const { name } = e.target
    const allErrors = validateRegisterForm(formData)
    const confirmPasswordError =
      name === 'confirmPassword' &&
      formData.confirmPassword &&
      formData.password !== formData.confirmPassword
        ? 'Les mots de passe ne correspondent pas'
        : null
    const fieldError = allErrors[name] || confirmPasswordError

    if (fieldError) setFieldErrors(prev => ({ ...prev, [name]: fieldError }))
    else if (fieldErrors[name]) setFieldErrors(prev => ({ ...prev, [name]: null }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validateRegisterForm(formData)
    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Les mots de passe ne correspondent pas'
    }
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    const result = await register(formData)
    if (result.success) navigate(ROUTES.DASHBOARD, { replace: true })
  }

  const fieldClass = (name, withIcon = true) =>
    `${INPUT_BASE} ${withIcon ? 'pl-[48px]' : 'px-4'} ${
      !formData[name] ? 'border-white focus:border-blue-500 focus:ring-blue-100' :
      fieldErrors[name] ? 'border-red-400 bg-red-50/90 focus:border-red-400 focus:ring-red-100' :
      'border-green-400 focus:border-green-400 focus:ring-green-100'
    }`

  const Label = ({ htmlFor, children }) => (
    <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-semibold text-slate-700">
      {children} <span className="text-red-500">*</span>
    </label>
  )

  const Error = ({ name }) => fieldErrors[name]
    ? <p className="mt-1 text-xs text-red-500">{fieldErrors[name]}</p>
    : null

  const IconField = ({ icon: Icon, children }) => (
    <div className="relative">
      <span className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[10px] bg-slate-200/80 text-slate-500">
        <Icon size={16} />
      </span>
      {children}
    </div>
  )

  return (
    <div className="flex flex-1 flex-col p-6 sm:p-8 lg:px-10 lg:py-7 animate-fade-in-up">
      <div className="hidden items-center gap-3 lg:flex">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-900/20">
          <UserPlus size={20} />
        </span>
        <span>
          <span className="block text-base font-bold leading-tight text-slate-950">Vividela</span>
          <span className="block text-xs text-slate-500">Gestion de pressing</span>
        </span>
      </div>

      <div className="my-auto py-5">
        <div className="mb-5">
          <div className="mb-3 inline-flex h-9 items-center rounded-full border border-blue-200/80 bg-blue-50/80 px-3 text-xs font-semibold tracking-wide text-blue-800 lg:hidden">
            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-blue-600" />
            CRÉATION DE VOTRE COMPTE
          </div>
          <h2 className="text-[30px] font-bold leading-tight tracking-[-0.04em] text-slate-950 sm:text-[34px]">
            Rejoignez Vividela
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Créez votre compte et suivez vos vêtements en toute simplicité.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="firstName">Prénom</Label>
              <input
                id="firstName" type="text" name="firstName"
                className={fieldClass('firstName', false)}
                value={formData.firstName}
                onChange={handleChange} onBlur={handleBlur}
                placeholder="Jean" autoComplete="given-name" disabled={isLoading}
              />
              <Error name="firstName" />
            </div>
            <div>
              <Label htmlFor="lastName">Nom</Label>
              <input
                id="lastName" type="text" name="lastName"
                className={fieldClass('lastName', false)}
                value={formData.lastName}
                onChange={handleChange} onBlur={handleBlur}
                placeholder="Dupont" autoComplete="family-name" disabled={isLoading}
              />
              <Error name="lastName" />
            </div>
          </div>

          <div>
            <Label htmlFor="userName">Nom d'utilisateur</Label>
            <IconField icon={AtSign}>
              <input
                id="userName" ref={inputRef} type="text" name="userName"
                className={fieldClass('userName')}
                value={formData.userName}
                onChange={handleChange} onBlur={handleBlur}
                placeholder="jean_dupont" autoComplete="username" disabled={isLoading}
              />
            </IconField>
            <p className="mt-1 text-[11px] text-slate-400">Lettres, chiffres et underscores (3-50 car.)</p>
            <Error name="userName" />
          </div>

          <div>
            <Label htmlFor="email">Adresse email</Label>
            <IconField icon={Mail}>
              <input
                id="email" type="email" name="email"
                className={fieldClass('email')}
                value={formData.email}
                onChange={handleChange} onBlur={handleBlur}
                placeholder="jean@exemple.com" autoComplete="email" disabled={isLoading}
              />
            </IconField>
            <Error name="email" />
          </div>

          <div>
            <Label htmlFor="phone">Numéro de téléphone</Label>
            <IconField icon={Phone}>
              <input
                id="phone" type="tel" name="phone"
                className={fieldClass('phone')}
                value={formData.phone}
                onChange={handleChange} onBlur={handleBlur}
                placeholder="6 12 34 57 89" autoComplete="tel" disabled={isLoading}
              />
            </IconField>
            <Error name="phone" />
          </div>

          <div>
            <Label htmlFor="password">Mot de passe</Label>
            <IconField icon={Lock}>
              <input
                id="password" type={showPassword ? 'text' : 'password'} name="password"
                className={`${fieldClass('password')} pr-12`}
                value={formData.password}
                onChange={handleChange} onBlur={handleBlur}
                placeholder="••••••••" autoComplete="new-password" disabled={isLoading}
              />
              <button
                type="button" onClick={() => setShowPassword(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition-colors hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </IconField>
            <p className="mt-1 text-[11px] text-slate-400">Min. 8 car. avec majuscule, chiffre et caractère spécial</p>
            <Error name="password" />
          </div>

          <div>
            <Label htmlFor="confirmPassword">Confirmer le mot de passe</Label>
            <IconField icon={Lock}>
              <input
                id="confirmPassword" type={showConfirm ? 'text' : 'password'} name="confirmPassword"
                className={`${fieldClass('confirmPassword')} pr-12`}
                value={formData.confirmPassword}
                onChange={handleChange} onBlur={handleBlur}
                placeholder="••••••••" autoComplete="new-password" disabled={isLoading}
              />
              <button
                type="button" onClick={() => setShowConfirm(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-500 transition-colors hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={showConfirm ? 'Masquer la confirmation' : 'Afficher la confirmation'}
              >
                {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </IconField>
            <Error name="confirmPassword" />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 flex h-[54px] w-full items-center justify-between rounded-[15px] bg-slate-950 px-2.5 pl-5 text-sm font-semibold text-white shadow-lg shadow-slate-950/15 transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="flex items-center gap-2">
              {isLoading && <Loader2 size={17} className="animate-spin" />}
              {isLoading ? 'Création du compte...' : 'Créer mon compte'}
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-blue-600">
              {isLoading ? <Loader2 size={18} className="animate-spin" /> : <ArrowRight size={21} />}
            </span>
          </button>
        </form>
      </div>

      <div className="pt-3 text-center text-sm text-slate-600">
        Déjà un compte ?{' '}
        <Link to={ROUTES.LOGIN} className="font-semibold text-slate-950 underline decoration-blue-600 decoration-2 underline-offset-4 hover:text-blue-700">
          Se connecter
        </Link>
      </div>
    </div>
  )
}

export default RegisterForm
