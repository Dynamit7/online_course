import { useState } from 'react'
import { motion } from 'framer-motion'
import { useCourses } from '../hooks/useCourses'
import { FiClock, FiArrowRight, FiSearch, FiX } from 'react-icons/fi'
import { Link } from 'react-router-dom'

import EnrollModal from '../components/EnrollModal'


function CoursesPage() {
  const [page, setPage] = useState(1)
  const [selectedCourse, setSelectedCourse] = useState(null)

  const [search, setSearch] = useState('')
  const [level, setLevel] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')

  const [activeFilters, setActiveFilters] = useState({})

  const applyFilters = () => {
    const filters = {}
    if (search) filters.search = search
    if (level) filters.level = level
    if (minPrice) filters.minPrice = minPrice
    if (maxPrice) filters.maxPrice = maxPrice
    setActiveFilters(filters)
    setPage(1)

  }
  const { data, isLoading, error } = useCourses(page, 10, activeFilters)

  const resetFilters = () => {
    setSearch('')
    setLevel('')
    setMinPrice('')
    setMaxPrice('')
    setActiveFilters({})
    setPage(1)
  }

  const hasFilters = Object.keys(activeFilters).length > 0

  if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-500 rounded-full animate-spin" />
        <p className="text-gray-500">Загрузка курсов...</p>
      </div>
    </div>
  )

  if (error) return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <p className="text-red-500 bg-red-50 px-6 py-4 rounded-2xl">Ошибка: {error.message}</p>
    </div>
  )

  const { data: courses, totalPages } = data

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-28 pb-20">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <span className="text-sm font-semibold text-primary-500 tracking-wider uppercase">Каталог</span>
          <h1 className="text-4xl md:text-6xl font-bold mt-3 text-gray-900">
            Наши <span className="text-gradient">курсы</span>
          </h1>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">
            Качественное образование для вашего профессионального роста
          </p>
        </motion.div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Поиск */}
            <div className="relative lg:col-span-2">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => { setSearch(e.target.value); }}
                placeholder="Поиск курсов..."
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Уровень */}
            <select
              value={level}
              onChange={(e) => { setLevel(e.target.value); }}
              className="py-3 px-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-gray-600"
            >
              <option value="">Все уровни</option>
              <option value="Начинающий">Начинающий</option>
              <option value="Средний">Средний</option>
              <option value="Продвинутый">Продвинутый</option>
            </select>

            {/* Цена */}
            <div className="flex gap-2">
              <input
                type="number"
                value={minPrice}
                onChange={(e) => { setMinPrice(e.target.value); }}
                placeholder="Цена от"
                className="w-full py-3 px-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => { setMaxPrice(e.target.value); }}
                placeholder="до"
                className="w-full py-3 px-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

            <button
              onClick={applyFilters}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-semibold rounded-xl hover:shadow-lg hover:shadow-primary-500/30 transition-all duration-300"
            >
              <FiSearch size={14} />
              Поиск
            </button>

          {/* Кнопка сброса */}
          {hasFilters && (
            <button
              onClick={resetFilters}
              className="mt-4 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-red-500 transition-colors"
            >
              <FiX size={14} />
              Сбросить фильтры
            </button>
          )}
        </motion.div>
      </div>

      {/* Courses grid */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses?.map((course, index) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 card-hover"
            >
              {/* Gradient top bar */}
              <div className="h-2 bg-gradient-to-r from-primary-500 to-accent-500" />

              <div className="p-8">
                {/* Tags */}
                <div className="flex items-center gap-3 mb-5">
                  {course.level && (
                    <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full">
                      {course.level}
                    </span>
                  )}
                  {course.duration && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full">
                      <FiClock size={12} />
                      {course.duration}
                    </span>
                  )}
                </div>

                {/* Title & description */}
                <Link to={`/courses/${course.id}`} className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors duration-300 hover:underline">
                  {course.title}
                </Link>
                <p className="text-gray-500 mt-3 leading-relaxed line-clamp-3">
                  {course.description}
                </p>

                {/* Price footer */}
                <div className="mt-6 pt-6 border-t border-gray-100 flex justify-between items-center">
                  <div>
                    <span className="text-2xl font-bold text-gradient">{course.price}</span>
                    <span className="text-gray-400 text-sm ml-1">сум</span>
                  </div>
                  <button onClick={() => setSelectedCourse(course)}
                    className="px-4 py-2 bg-primary-50 text-primary-500 text-sm font-semibold rounded-xl hover:bg-primary-500 hover:text-white transition-all duration-300"
                  >
                    Записаться
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {courses?.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">Курсы не найдены</p>
            <button
              onClick={resetFilters}
              className="mt-4 text-primary-500 hover:underline"
            >
              Сбросить фильтры
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center gap-2 mt-16"
          >
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(num => (
              <button
                key={num}
                onClick={() => setPage(num)}
                className={`w-12 h-12 rounded-xl font-semibold transition-all duration-300 ${
                  page === num
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-600'
                }`}
              >
                {num}
              </button>
            ))}
          </motion.div>
        )}
      </div>

      <EnrollModal
        isOpen={!!selectedCourse}
        onClose={() => setSelectedCourse(null)}
        course={selectedCourse}
      />
    </div>
  )
}

export default CoursesPage
