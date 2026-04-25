import { useCourses } from '../hooks/useCourses'
import { useTeachers } from '../hooks/useTeachers'
import { useReviews } from '../hooks/useReviews'
import { MdSchool, MdPeople, MdStar } from 'react-icons/md'

const DashboardPage = () => {
    const { data: coursesData } = useCourses()
    const { data: teachersData } = useTeachers()
    const { data: reviewsData } = useReviews()

    const stats = [
        { label: "Courses", count: coursesData?.data?.length || 0, icon: <MdSchool size={32} />, color: "bg-blue-500" },
        { label: "Teachers", count: teachersData?.data?.length || 0, icon: <MdPeople size={32} />, color: "bg-green-500" },
        { label: "Reviews", count: reviewsData?.data?.length || 0, icon: <MdStar size={32} />, color: "bg-yellow-500" },
    ]

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-white rounded-lg shadow p-6 flex items-center gap-4">
                        <div className={`${stat.color} text-white p-3 rounded-lg`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-gray-500 text-sm">{stat.label}</p>
                            <p className="text-2xl font-bold">{stat.count}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DashboardPage
