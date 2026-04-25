import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SiteLayout from './layouts/SiteLayout'
import HomePage from './pages/HomePage'
import CoursesPage from './pages/CoursesPage'
import TeachersPage from './pages/TeachersPage'
import ContactPage from './pages/ContactPage'
import CourseDetailPage from './pages/CourseDetailPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/teachers" element={<TeachersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/courses/:id" element={<CourseDetailPage />} />

        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
