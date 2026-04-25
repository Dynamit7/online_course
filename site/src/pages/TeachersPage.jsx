import { motion } from 'framer-motion'
import { useTeachers } from '../hooks/useTeachers'
import { FiAward, FiBookOpen } from 'react-icons/fi'

function TeachersPage() {
  const { data: teachers, isLoading, error } = useTeachers()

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-28 pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <span className="text-sm font-semibold text-primary-500 tracking-wider uppercase">Команда</span>
          <h1 className="text-4xl md:text-6xl font-bold mt-3 text-gray-900">
            Наши <span className="text-gradient">преподаватели</span>
          </h1>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">
            Профессионалы, которые помогут вам достичь ваших целей
          </p>
        </motion.div>
      </div>

      {/* Teachers grid */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teachers?.data.map((teacher, index) => (
            <motion.div
              key={teacher.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 card-hover"
            >
              {/* Top gradient area */}
              <div className="h-32 bg-gradient-to-br from-primary-500 via-primary-600 to-accent-500 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" style={{
                  backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)',
                  backgroundSize: '30px 30px'
                }} />
              </div>

              {/* Avatar */}
              <div className="flex justify-center -mt-14">
                <div className="relative">
                  <div className="w-28 h-28 bg-gradient-to-br from-primary-400 to-accent-500 rounded-3xl flex items-center justify-center shadow-xl shadow-primary-500/20 ring-4 ring-white rotate-3 group-hover:rotate-0 transition-transform duration-500">
                    <span className="text-4xl text-white font-bold -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                      {teacher.name.charAt(0)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-8 pt-5 text-center">
                <h3 className="text-xl font-bold text-gray-900">{teacher.name}</h3>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <FiBookOpen className="text-primary-500" size={14} />
                  <span className="text-primary-600 font-medium">{teacher.subject}</span>
                </div>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <FiAward className="text-amber-500" size={14} />
                  <span className="text-gray-400 text-sm">Опыт: {teacher.experience} лет</span>
                </div>
                <p className="text-gray-500 mt-4 leading-relaxed">{teacher.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TeachersPage
