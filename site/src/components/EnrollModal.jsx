import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEnrollment } from '../hooks/useEnrollment'
import { FiX, FiUser, FiPhone, FiCheck } from 'react-icons/fi'

function EnrollModal({ isOpen, onClose, course }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [success, setSuccess] = useState(false)

  const { mutate, isPending } = useEnrollment()

  const handleSubmit = (e) => {
    e.preventDefault()

    mutate(
      { name, phone, courseId: course.id },
      {
        onSuccess: () => {
          setSuccess(true)
          setName('')
          setPhone('')
        },
        onError: (err) => {
          alert('Ошибка: ' + (err.response?.data?.error || err.message))
        }
      }
    )
  }

  const handleClose = () => {
    setSuccess(false)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
        >
          {/* Тёмный фон */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose} />

          {/* Модальное окно */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl"
          >
            {/* Кнопка закрыть */}
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
            >
              <FiX size={20} />
            </button>

            {success ? (
              // Экран успеха
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FiCheck className="text-green-500" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Заявка отправлена!</h3>
                <p className="text-gray-500 mt-2">Мы свяжемся с вами в ближайшее время</p>
                <button
                  onClick={handleClose}
                  className="mt-6 px-8 py-3 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors"
                >
                  Закрыть
                </button>
              </div>
            ) : (
              // Форма
              <>
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Записаться на курс</h3>
                  <p className="text-primary-600 font-medium mt-1">{course?.title}</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Поле: Имя */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ваше имя</label>
                    <div className="relative">
                      <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Введите имя"
                        required
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Поле: Телефон */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Телефон</label>
                    <div className="relative">
                      <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+998 90 123 45 67"
                        required
                        className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  {/* Кнопка отправить */}
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full py-3.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300 disabled:opacity-50"
                  >
                    {isPending ? 'Отправка...' : 'Отправить заявку'}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default EnrollModal
