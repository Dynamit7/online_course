import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/useAuthStore'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import CoursesPage from './pages/CoursesPage'
import TeachersPage from './pages/TeachersPage'
import HeroPage from './pages/HeroPage'
import ReviewsPage from './pages/ReviewsPage'
import ContactsPage from './pages/ContactsPage'
import Layout from './components/Layout'
import EnrollmentsPage from './pages/EnrollmentsPage'
import UsersPage from './pages/UsersPage'


function App() {
    const { accessToken } = useAuthStore()

    return (
        <Routes>
            <Route path="/login" element={
                accessToken ? <Navigate to="/" /> : <LoginPage />
            } />


            <Route element={
                accessToken ? <Layout /> : <Navigate to='/login'/>
            }>
                <Route path="/" element={ <DashboardPage /> } />

                <Route path="/courses" element={ <CoursesPage /> } />

                <Route path="/teachers" element={ <TeachersPage /> } />

                <Route path="/hero" element={ <HeroPage /> } />

                <Route path="/reviews" element={ <ReviewsPage /> } />

                <Route path='/contacts' element={ <ContactsPage /> } />

                <Route path='/enrollments' element={ <EnrollmentsPage/>}/>
                
                <Route path='/users' element={<UsersPage />} />

            </Route>

            

        </Routes>
    )
}

export default App
