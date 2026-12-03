import { useState } from 'react'
import { toast } from 'react-toastify'
import { X } from 'lucide-react'
import OrderForm from './OrderForm'
import { createOrder, updateOrder } from '../../api/orderApi'

const OrderFormModal = ({ order, onSave, onClose }) => {
  const isEdit = Boolean(order)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (formData) => {
    setIsSubmitting(true)
    try {
      const response = isEdit
        ? await updateOrder(order.id, formData)
        : await createOrder(formData)

      const savedOrder = response?.data?.data ?? response?.data
      toast.success(isEdit ? 'Commande mise à jour' : 'Commande créée avec succès')
      onSave(savedOrder)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Impossible d’enregistrer la commande')
      throw error
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl overflow-hidden rounded-[26px] border border-white/70 bg-slate-100/95 shadow-2xl shadow-slate-950/25 backdrop-blur-xl">
        <div className="relative overflow-hidden rounded-t-[26px] border-b border-violet-100 bg-gradient-to-br from-violet-50 to-indigo-100 px-6 pb-5 pt-6">
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-violet-200/30" />
          <div className="absolute bottom-0 right-8 h-12 w-12 rounded-full bg-white/50" />
          <div className="relative flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-bold leading-tight text-slate-900">
                {isEdit ? 'Modifier la commande' : 'Nouvelle commande'}
              </h2>
              <p className="mt-0.5 text-[11px] text-violet-800">
                {isEdit
                  ? `Édition · Commande #${order?.id}`
                  : 'Créez un lot de vêtements associé à une commande'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => !isSubmitting && onClose()}
              disabled={isSubmitting}
              className="mt-0.5 flex-shrink-0 rounded-lg p-1.5 text-violet-700 transition-colors hover:bg-white hover:text-violet-900"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="bg-slate-100/80 p-6">
          <OrderForm
            mode={isEdit ? 'edit' : 'create'}
            order={order}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
          />
        </div>
      </div>
    </div>
  )
}

export default OrderFormModal
