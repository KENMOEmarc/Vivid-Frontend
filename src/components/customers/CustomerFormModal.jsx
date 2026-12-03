import { toast } from 'react-toastify'
import { X } from 'lucide-react'
import FormModal from '../common/FormModal'
import { createCustomer, updateCustomer } from '../../api/customerApi'
import { getCustomerFormFields } from '../../types/CustomerType'
import { validateCustomerForm } from '../../validations/customerValidations'

const CustomerFormModal = ({ customer, onSave, onClose }) => {
  const isEdit = Boolean(customer)
  const mode = isEdit ? 'edit' : 'create'

  const fields = getCustomerFormFields()
  const initialData = {
    firstName: customer?.firstName ?? '',
    lastName: customer?.lastName ?? '',
    email: customer?.email ?? '',
    phone: customer?.phone ?? '',
  }

  const handleSubmit = async (formData) => {
    try {
      if (isEdit) {
        await updateCustomer(customer.id, formData)
        toast.success('Client mis à jour')
      } else {
        await createCustomer(formData)
        toast.success('Client créé avec succès')
      }
      onSave()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Une erreur est survenue')
      throw error
    }
  }

  return (
    <FormModal
      isOpen
      title={isEdit ? 'Modifier le client' : 'Nouveau client'}
      subtitle={isEdit ? `Édition · ${customer?.firstName} ${customer?.lastName}` : 'Remplissez les informations du client'}
      fields={fields}
      initialData={initialData}
      mode={mode}
      onSubmit={handleSubmit}
      onClose={onClose}
      validate={validateCustomerForm}
      renderHeader={(formData, close, loading) => (
        <div className="relative overflow-hidden rounded-t-[26px] border-b border-emerald-100 bg-gradient-to-br from-emerald-50 to-teal-100 px-6 pb-5 pt-6">
          <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-emerald-200/30" />
          <div className="absolute bottom-0 right-8 h-12 w-12 rounded-full bg-white/50" />
          <div className="relative flex items-start justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-bold leading-tight text-slate-900">
                {isEdit ? 'Modifier le client' : 'Nouveau client'}
              </h2>
              <p className="mt-0.5 text-[11px] text-emerald-800">
                {isEdit ? `Édition · ${customer?.firstName} ${customer?.lastName}` : 'Remplissez les informations du client'}
              </p>
            </div>
            <button
              onClick={close}
              disabled={loading}
              className="mt-0.5 flex-shrink-0 rounded-lg p-1.5 text-emerald-700 transition-colors hover:bg-white hover:text-emerald-900"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    />
  )
}

export default CustomerFormModal
