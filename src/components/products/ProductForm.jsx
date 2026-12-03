import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { ArrowRight, Tag, TriangleAlert, Ruler, Loader2, PackagePlus } from 'lucide-react'
import { MEASUREMENT_UNITS, MEASUREMENT_UNIT_LABELS, ROUTES } from '../../utils/constants'
import { validateProductForm } from '../../validations/productValidations'

// ─── Styles ──────────────────────────────────────────────────────────────────
const INPUT_BASE =
  'h-[52px] w-full rounded-[14px] border bg-white/80 py-3 pr-4 text-sm text-slate-900 shadow-sm shadow-slate-900/[0.03] transition focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-60'

const INITIAL_FORM = {
  name: '',
  thresholdValue: '',
  measurementUnit: '',
}

// ─── Composant ───────────────────────────────────────────────────────────────
const ProductForm = ({
  mode = 'create', // 'create' | 'edit'
  product = null,  // données existantes (mode édition)
  onSubmit,        // async (formData) => { ... }
  isSubmitting = false,
}) => {
  const [formData, setFormData] = useState(() => {
    if (mode === 'edit' && product) {
      return {
        name: product.name || '',
        thresholdValue: product.thresholdValue != null ? String(product.thresholdValue) : '',
        measurementUnit: product.measurementUnit || '',
      }
    }
    return INITIAL_FORM
  })
  const [fieldErrors, setFieldErrors] = useState({})

  // Synchroniser le formulaire si le produit change en mode édition
  useEffect(() => {
    if (mode === 'edit' && product) {
      setFormData({
        name: product.name || '',
        thresholdValue: product.thresholdValue != null ? String(product.thresholdValue) : '',
        measurementUnit: product.measurementUnit || '',
      })
      setFieldErrors({})
    }
  }, [product, mode])

  // ── Handlers ───────────────────────────────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Efface l'erreur du champ modifié
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    const errors = validateProductForm(formData)
    if (errors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: errors[name] }))
    } else if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: null }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errors = validateProductForm(formData)

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      // focus premier champ en erreur
      const firstError = Object.keys(errors)[0]
      document.getElementById(firstError)?.focus()
      return
    }

    // Préparation des données
    const payload = {
      ...formData,
      thresholdValue: parseFloat(formData.thresholdValue),
    }

    try {
      await onSubmit?.(payload)
    } catch (err) {
      toast.error(err?.response?.data?.message || err?.message || 'Une erreur est survenue.')
    }
  }

  // ── Classes dynamiques ─────────────────────────────────────────────────
  const fieldClass = (name) =>
    `${INPUT_BASE} pl-10 ${
      !formData[name]
        ? 'border-white focus:border-cyan-500 focus:ring-cyan-100'
        : fieldErrors[name]
          ? 'border-red-400 bg-red-50/90 focus:border-red-400 focus:ring-red-100'
          : 'border-emerald-400 focus:border-emerald-400 focus:ring-emerald-100'
    }`

  // ── Sous-composants internes ───────────────────────────────────────────
  const Label = ({ htmlFor, children, required = true }) => (
    <label htmlFor={htmlFor} className="block text-sm font-semibold text-slate-700 mb-1.5">
      {children} {required && <span className="text-red-500">*</span>}
    </label>
  )

  const Error = ({ name }) =>
    fieldErrors[name] ? (
      <p className="mt-1 text-sm text-red-500">{fieldErrors[name]}</p>
    ) : null

  // ── Rendu ──────────────────────────────────────────────────────────────
  return (
    <div className="rounded-[26px] border border-white/60 bg-slate-100/90 shadow-2xl shadow-slate-950/15 backdrop-blur-xl animate-fade-in-up">
      <div className="p-6 sm:p-8">
        {/* En-tête */}
        <div className="text-center mb-7">
          <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100">
            <PackagePlus className="text-cyan-700" size={26} />
          </div>
          <h2 className="text-[30px] font-bold tracking-[-0.04em] text-slate-950">
            {mode === 'create' ? 'Nouveau produit' : 'Modifier le produit'}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            {mode === 'create'
              ? 'Ajoutez un produit à votre catalogue'
              : 'Modifiez les informations du produit'}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Nom */}
          <div>
            <Label htmlFor="name">Nom du produit</Label>
            <div className="relative">
              <span className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[10px] bg-slate-200/80 text-slate-500"><Tag size={16} /></span>
              <input
                id="name"
                type="text"
                name="name"
                className={fieldClass('name')}
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Ex: Riz basmati"
                autoComplete="off"
                disabled={isSubmitting}
              />
            </div>
            <Error name="name" />
          </div>

          {/* Valeur seuil */}
          <div>
            <Label htmlFor="thresholdValue">Valeur seuil</Label>
            <div className="relative">
              <span className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[10px] bg-slate-200/80 text-slate-500"><TriangleAlert size={16} /></span>
              <input
                id="thresholdValue"
                type="number"
                name="thresholdValue"
                className={fieldClass('thresholdValue')}
                value={formData.thresholdValue}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="0.00"
                step="0.01"
                min="0"
                disabled={isSubmitting}
              />
            </div>
            <p className="mt-1 text-xs text-slate-400">Quantité minimale avant alerte de stock</p>
            <Error name="thresholdValue" />
          </div>

          {/* Unité de mesure */}
          <div>
            <Label htmlFor="measurementUnit">Unité de mesure</Label>
            <div className="relative">
              <span className="absolute left-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[10px] bg-slate-200/80 text-slate-500"><Ruler size={16} /></span>
              <select
                id="measurementUnit"
                name="measurementUnit"
                className={`${fieldClass('measurementUnit')} appearance-none pl-12`}
                value={formData.measurementUnit}
                onChange={handleChange}
                onBlur={handleBlur}
                disabled={isSubmitting}
              >
                <option value="" disabled>
                  -- Choisissez une unité --
                </option>
                {Object.entries(MEASUREMENT_UNITS).map(([key, value]) => (
                  <option key={key} value={value}>
                    {MEASUREMENT_UNIT_LABELS[value] ?? value}
                  </option>
                ))}
              </select>
            </div>
            <Error name="measurementUnit" />
          </div>

          {/* Bouton de soumission */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-2 flex h-[54px] w-full items-center justify-between rounded-[15px] bg-slate-950 px-2.5 pl-5 text-sm font-semibold text-white shadow-lg shadow-slate-950/15 transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span className="flex items-center gap-2">
              {isSubmitting && <Loader2 size={17} className="animate-spin" />}
              {isSubmitting ? (mode === 'create' ? 'Création en cours...' : 'Enregistrement...') : (mode === 'create' ? 'Créer le produit' : 'Enregistrer les modifications')}
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-cyan-600">
              {isSubmitting ? <Loader2 size={17} className="animate-spin" /> : <ArrowRight size={20} />}
            </span>
          </button>
        </form>

        {/* Lien retour */}
        <div className="mt-5 text-center text-sm">
          <Link to={ROUTES.PRODUCTS} className="font-semibold text-slate-950 underline decoration-cyan-600 decoration-2 underline-offset-4 hover:text-cyan-700">
            Retour à la liste des produits
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ProductForm