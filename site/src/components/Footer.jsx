import { Link } from 'react-router-dom'
import { FaTelegram, FaInstagram } from 'react-icons/fa'
import { FiMail, FiPhone } from 'react-icons/fi'

function Footer() {
  return (
    <footer className="relative bg-gray-900 text-white overflow-hidden">
      {/* Top gradient line */}
      <div className="h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-primary-500" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">E</span>
              </div>
              <span className="text-2xl font-bold">EduCenter</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Современный учебный центр с качественным образованием и опытными преподавателями.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-white mb-4">Навигация</h4>
            <div className="space-y-3">
              {[
                { to: '/', label: 'Главная' },
                { to: '/courses', label: 'Курсы' },
                { to: '/teachers', label: 'Преподаватели' },
                { to: '/contact', label: 'Контакты' },
              ].map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="block text-gray-400 hover:text-primary-400 transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Контакты</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-400">
                <FiPhone className="text-primary-400 flex-shrink-0" />
                <span>Свяжитесь с нами</span>
              </div>
              <div className="flex items-center gap-3 text-gray-400">
                <FiMail className="text-primary-400 flex-shrink-0" />
                <span>Напишите нам</span>
              </div>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-white mb-4">Соцсети</h4>
            <div className="flex gap-3">
              <a href="#" className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:bg-primary-500 hover:text-white transition-all duration-300">
                <FaTelegram size={20} />
              </a>
              <a href="#" className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center text-gray-400 hover:bg-gradient-to-br hover:from-pink-500 hover:to-rose-600 hover:text-white transition-all duration-300">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; 2026 EduCenter. Все права защищены.
          </p>
          <p className="text-gray-600 text-sm">
            Создано с любовью к образованию
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
