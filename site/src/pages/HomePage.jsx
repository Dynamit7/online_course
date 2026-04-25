import { motion } from 'framer-motion'
import { useCourses } from '../hooks/useCourses'
import { useHero } from '../hooks/useHero'
import { useReviews } from '../hooks/useReviews'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiStar, FiUsers, FiBookOpen, FiAward } from 'react-icons/fi'

function HomePage() {
  const { data: hero, isLoading: heroLoading } = useHero()
  const { data: reviews, isLoading: reviewsLoading } = useReviews()
  const { data: coursesData, isLoading: coursesLoading } = useCourses()
  const courses = coursesData?.data

  return (
    <div className="overflow-hidden">
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-slate-900 via-primary-900 to-slate-900 overflow-hidden">
        {/* Animated background blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary-500/20 rounded-full blur-3xl animate-blob" />
          <div className="absolute top-1/2 -right-40 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl animate-blob" style={{ animationDelay: '2s' }} />
          <div className="absolute -bottom-40 left-1/3 w-80 h-80 bg-primary-400/15 rounded-full blur-3xl animate-blob" style={{ animationDelay: '4s' }} />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div
              className="flex-1 text-center lg:text-left space-y-8"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm text-primary-200"
              >
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Набор открыт
              </motion.div>

              {heroLoading ? (
                <div className="space-y-4">
                  <div className="h-16 bg-white/10 rounded-2xl animate-pulse" />
                  <div className="h-8 bg-white/10 rounded-xl animate-pulse w-3/4" />
                </div>
              ) : hero ? (
                <>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
                    {hero.title?.split(' ').map((word, i) => (
                      <span key={i}>
                        {i === 1 ? (
                          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">{word} </span>
                        ) : (
                          word + ' '
                        )}
                      </span>
                    ))}
                  </h1>
                  <p className="text-xl text-slate-300 max-w-xl leading-relaxed">
                    {hero.subtitle}
                  </p>
                </>
              ) : (
                <>
                  <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
                    Добро <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">пожаловать</span>
                  </h1>
                  <p className="text-xl text-slate-300 max-w-xl leading-relaxed">
                    Лучший учебный центр в городе
                  </p>
                </>
              )}

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  to="/courses"
                  className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-2xl hover:shadow-2xl hover:shadow-primary-500/30 hover:-translate-y-1 transition-all duration-300"
                >
                  Смотреть курсы
                  <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold rounded-2xl hover:bg-white/20 transition-all duration-300"
                >
                  Связаться с нами
                </Link>
              </div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-8 justify-center lg:justify-start pt-4"
              >
                {[
                  { num: '500+', label: 'Студентов' },
                  { num: '50+', label: 'Курсов' },
                  { num: '20+', label: 'Преподавателей' },
                ].map((stat, i) => (
                  <div key={i} className="text-center lg:text-left">
                    <div className="text-3xl font-bold text-white">{stat.num}</div>
                    <div className="text-sm text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Hero image */}
            {hero?.imageUrl && (
              <motion.div
                className="flex-1 flex justify-center"
                initial={{ opacity: 0, scale: 0.8, rotate: 3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-3xl blur-2xl opacity-30 animate-pulse-glow" />
                  <img
                    src={hero.imageUrl}
                    alt="Hero"
                    className="relative rounded-3xl shadow-2xl max-h-[500px] w-full object-cover ring-1 ring-white/20"
                  />
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="relative py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-primary-500 tracking-wider uppercase">Почему мы</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 text-gray-900">
              Наши <span className="text-gradient">преимущества</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <FiBookOpen size={28} />, title: 'Современная программа', desc: 'Актуальные знания и практические навыки для успешной карьеры' },
              { icon: <FiUsers size={28} />, title: 'Опытные преподаватели', desc: 'Профессионалы с многолетним опытом в своей области' },
              { icon: <FiAward size={28} />, title: 'Сертификаты', desc: 'Получите подтверждение ваших знаний после окончания курса' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="group relative p-8 rounded-3xl bg-gradient-to-b from-gray-50 to-white border border-gray-100 card-hover"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:shadow-primary-500/40 transition-shadow duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mt-6 text-gray-900">{feature.title}</h3>
                <p className="text-gray-500 mt-3 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== COURSES SECTION ===== */}
      <section className="relative py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-200 to-transparent" />
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-primary-500 tracking-wider uppercase">Обучение</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 text-gray-900">
              Популярные <span className="text-gradient">курсы</span>
            </h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">
              Выберите направление, которое вам подходит, и начните обучение уже сегодня
            </p>
          </motion.div>

          {coursesLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1,2,3].map(i => (
                <div key={i} className="h-64 bg-gray-100 rounded-3xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {courses?.slice(0, 3).map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="group relative bg-white rounded-3xl overflow-hidden border border-gray-100 card-hover"
                >
                  {/* Gradient top bar */}
                  <div className="h-2 bg-gradient-to-r from-primary-500 to-accent-500" />
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full">
                        {course.level || 'Курс'}
                      </span>
                      {course.duration && (
                        <span className="text-xs font-medium text-gray-400 bg-gray-50 px-3 py-1.5 rounded-full">
                          {course.duration}
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors duration-300">
                      {course.title}
                    </h3>
                    <p className="text-gray-500 mt-3 leading-relaxed line-clamp-2">
                      {course.description}
                    </p>
                    <div className="mt-6 pt-6 border-t border-gray-100 flex justify-between items-center">
                      <div>
                        <span className="text-2xl font-bold text-gradient">{course.price}</span>
                        <span className="text-gray-400 text-sm ml-1">сум</span>
                      </div>
                      <Link
                        to="/courses"
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary-500 hover:text-primary-600 group/link"
                      >
                        Подробнее
                        <FiArrowRight className="group-hover/link:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white font-semibold rounded-2xl hover:bg-gray-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              Все курсы
              <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== REVIEWS SECTION ===== */}
      <section className="relative py-24 bg-gradient-to-br from-primary-900 via-primary-800 to-slate-900 overflow-hidden">
        {/* Background decor */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 -right-20 w-72 h-72 bg-primary-500/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-accent-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-sm font-semibold text-primary-300 tracking-wider uppercase">Отзывы</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3 text-white">
              Что говорят <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-accent-400">студенты</span>
            </h2>
          </motion.div>

          {reviewsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1,2,3].map(i => (
                <div key={i} className="h-48 bg-white/10 rounded-3xl animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {reviews?.data?.map((review, index) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
                >
                  {/* Quote mark */}
                  <div className="absolute -top-3 left-8 text-6xl text-primary-400/30 font-serif">"</div>

                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FiStar
                        key={i}
                        className={`w-5 h-5 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-600'}`}
                      />
                    ))}
                  </div>
                  <p className="text-slate-300 leading-relaxed">"{review.text}"</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm">
                        {review.author?.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-semibold text-white">{review.author}</p>
                      <p className="text-sm text-slate-400">Студент</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative p-12 md:p-16 rounded-[2rem] bg-gradient-to-r from-primary-600 via-primary-500 to-accent-500 overflow-hidden text-center"
          >
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/4" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/4" />

            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Готовы начать обучение?
              </h2>
              <p className="text-white/80 text-lg mt-4 max-w-xl mx-auto">
                Присоединяйтесь к нашим студентам и откройте новые возможности для карьеры
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-600 font-bold rounded-2xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  Выбрать курс
                  <FiArrowRight />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/20 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-2xl hover:bg-white/30 transition-all duration-300"
                >
                  Задать вопрос
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
