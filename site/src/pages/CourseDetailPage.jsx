import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useCourse } from '../hooks/useCourses'
import { FiClock, FiUser, FiAward, FiCalendar, FiArrowLeft } from 'react-icons/fi'
import { useState } from 'react'
import EnrollModal from '../components/EnrollModal'

function CourseDetailPage() {
  const { id } = useParams()
  const { data: course, isLoading, error } = useCourse(id)
  const [showEnroll, setShowEnroll] = useState(false)

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
        <p className="text-gray-500">Загрузка курса...</p>
      </div>
    </div>
  )

  if (error || !course) return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center">
        <p className="text-red-500 text-lg">Курс не найден</p>
        <Link to="/courses" className="text-primary-500 mt-4 inline-block hover:underline">
          Вернуться к курсам
        </Link>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6">

        {/* Кнопка назад */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-primary-500 transition-colors mb-8"
          >
            <FiArrowLeft />
            Все курсы
          </Link>
        </motion.div>

        {/* Главная информация */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Левая часть — описание */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Теги */}
            <div className="flex items-center gap-3 mb-4">
              {course.level && (
                <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full">
                  {course.level}
                </span>
              )}
              {course.duration && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400 bg-gray-100 px-3 py-1.5 rounded-full">
                  <FiClock size={12} />
                  {course.duration}
                </span>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
              {course.title}
            </h1>

            <p className="text-gray-500 text-lg leading-relaxed mt-6">
              {course.description}
            </p>

            {/* Картинка курса */}
            {course.imageUrl && (
              <img
                src={course.imageUrl}
                alt={course.title}
                className="w-full rounded-3xl mt-8 object-cover max-h-[400px]"
              />
            )}

            {/* Программа обучения */}
            {course.program && (
              <div className="mt-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Программа обучения</h2>
                <div className="bg-white rounded-2xl border border-gray-100 p-6">
                  {course.program.split('\n').map((line, i) => (
                    <div key={i} className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
                      <span className="w-7 h-7 bg-primary-50 text-primary-600 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-gray-700">{line}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Расписание */}
            {course.schedule && (
              <div className="mt-10">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Расписание</h2>
                <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent-500/10 text-accent-500 rounded-xl flex items-center justify-center">
                    <FiCalendar size={24} />
                  </div>
                  <p className="text-gray-700 text-lg">{course.schedule}</p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Правая часть — карточка с ценой */}
          <motion.div
            className="lg:w-80 flex-shrink-0"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="sticky top-28 bg-white rounded-3xl border border-gray-100 shadow-lg p-8">
              {/* Цена */}
              <div className="text-center mb-6">
                <span className="text-4xl font-bold text-gradient">{course.price}</span>
                <span className="text-gray-400 ml-1">сум</span>
              </div>

              {/* Кнопка записи */}
              <button
                onClick={() => setShowEnroll(true)}
                className="w-full py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-2xl hover:shadow-lg hover:shadow-primary-500/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                Записаться на курс
              </button>

              {/* Детали */}
              <div className="mt-6 space-y-4">
                {course.level && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <FiAward className="text-primary-500" />
                    <span>Уровень: {course.level}</span>
                  </div>
                )}
                {course.duration && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <FiClock className="text-primary-500" />
                    <span>Длительность: {course.duration}</span>
                  </div>
                )}
                {course.schedule && (
                  <div className="flex items-center gap-3 text-gray-600">
                    <FiCalendar className="text-primary-500" />
                    <span>{course.schedule}</span>
                  </div>
                )}
              </div>

              {/* Преподаватель */}
              {course.teacher && (
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <p className="text-sm text-gray-400 mb-3">Преподаватель</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-accent-500 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold">
                        {course.teacher.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{course.teacher.name}</p>
                      <p className="text-sm text-gray-400">{course.teacher.subject}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Модалка записи */}
      <EnrollModal
        isOpen={showEnroll}
        onClose={() => setShowEnroll(false)}
        course={course}
      />
    </div>
  )
}

export default CourseDetailPage
