import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiMail, FiClock } from 'react-icons/fi'
import { FaTelegram, FaInstagram } from 'react-icons/fa'
import { useContacts } from '../hooks/useContacts'

function ContactPage() {
  const { data: contact, isLoading, error } = useContacts()

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
        <p className="text-gray-500">Загрузка...</p>
      </div>
    </div>
  )

  if (error) return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <p className="text-red-500 bg-red-50 px-6 py-4 rounded-2xl">Ошибка: {error.message}</p>
    </div>
  )

  if (!contact) return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <p className="text-gray-500">Контакты не найдены</p>
    </div>
  )

  const items = [
    { icon: <FiMapPin size={24} />, label: 'Адрес', value: contact.address, color: 'from-blue-500 to-blue-600' },
    { icon: <FiPhone size={24} />, label: 'Телефон', value: contact.phone, color: 'from-emerald-500 to-emerald-600' },
    { icon: <FiMail size={24} />, label: 'Email', value: contact.email, color: 'from-amber-500 to-amber-600' },
    { icon: <FiClock size={24} />, label: 'Часы работы', value: contact.workHours, color: 'from-purple-500 to-purple-600' },
    contact.telegram && { icon: <FaTelegram size={24} />, label: 'Telegram', value: contact.telegram, color: 'from-sky-500 to-sky-600' },
    contact.instagram && { icon: <FaInstagram size={24} />, label: 'Instagram', value: contact.instagram, color: 'from-pink-500 to-rose-600' },
  ].filter(Boolean)

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-28 pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <span className="text-sm font-semibold text-primary-500 tracking-wider uppercase">Связь</span>
          <h1 className="text-4xl md:text-6xl font-bold mt-3 text-gray-900">
            Свяжитесь <span className="text-gradient">с нами</span>
          </h1>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">
            Мы всегда рады ответить на ваши вопросы и помочь с выбором курса
          </p>
        </motion.div>
      </div>

      {/* Contact cards */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-3xl p-8 border border-gray-100 card-hover flex items-start gap-5"
            >
              <div className={`flex-shrink-0 w-14 h-14 bg-gradient-to-br ${item.color} text-white rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">{item.label}</h3>
                <p className="text-lg font-medium text-gray-900 mt-1">{item.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-10 md:p-14 rounded-[2rem] bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/4" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Остались вопросы?</h2>
            <p className="text-white/80 mt-3 text-lg max-w-lg mx-auto">
              Позвоните нам или напишите — мы с удовольствием поможем вам определиться с выбором курса
            </p>
            {contact.phone && (
              <a
                href={`tel:${contact.phone}`}
                className="inline-flex items-center gap-2 mt-8 px-8 py-4 bg-white text-primary-600 font-bold rounded-2xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <FiPhone />
                {contact.phone}
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default ContactPage
