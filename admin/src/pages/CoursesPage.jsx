import { useState } from "react";
import { useCourses, useCreateCourse, useDeleteCourse, useUpdateCourse } from "../hooks/useCourses";
import toast from 'react-hot-toast'
import { useTeachers } from "../hooks/useTeachers";
import { motion } from 'framer-motion'


const CoursesPage = () => {

    const [page, setPage] = useState(1)
    const {data, isLoading} = useCourses(page)
    const createCourse = useCreateCourse()
    const updateCourse = useUpdateCourse()
    const deleteCourse = useDeleteCourse()

    const {data: teachersData} = useTeachers()

    const [showForm, setShowForm] = useState(false)
    const [editingCourse, setEditingCourse] = useState(null)
    const [form, setForm] = useState({
        title: '', description: '', level: '', duration: '', price: '', imageUrl: '', program: '', schedule: '', teacherId: ''
    })


    const openCreate = () => {
        setEditingCourse(null)
        setForm({title: '', description: '', level: '', duration: '', price: '', imageUrl: '', program: '', schedule: '', teacherId: ''})
        setShowForm(true)
    }

    const openEdit = (course) => {
        setEditingCourse(course)
        setForm({
            title: course.title, description: course.description, level: course.level, duration: course.duration, price: course.price, imageUrl: course.imageUrl, program: course.program || '', schedule: course.schedule || '', teacherId: course.teacherId || ''
        })
        setShowForm(true)
    }


    const handleSubmit = async(e) => {
        e.preventDefault()
        const courseData = {...form, price: Number(form.price), teacherId: form.teacherId ? Number(form.teacherId) : null}
        
        try{

            if(editingCourse){
                await updateCourse.mutateAsync({id: editingCourse.id, data: courseData})
                toast.success('Course updated')
            }else{
                await createCourse.mutateAsync(courseData)
                toast.success('Course created')
            }
            setShowForm(false)

        }catch{
            toast.error('Something went wrong')
        }
    
    }

    const handleDelete = async(id) => {
        if(!window.confirm('Delete this course ?')) return

        try{
            await deleteCourse.mutateAsync(id)
            toast.success('Course deleted')

        }catch{
            toast.error('Filed to delete')
        }

    }


    if (isLoading) return <p>Loading...</p>

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Courses</h1>
                <button onClick={openCreate} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    + Add Course
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6">
                    <h2 className="text-lg font-bold mb-4">
                        {editingCourse ? 'Edit Course' : 'New Course'}
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            placeholder="Title"
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                            className="border rounded px-3 py-2"
                            required
                        />
                        <input
                            placeholder="Level"
                            value={form.level}
                            onChange={(e) => setForm({ ...form, level: e.target.value })}
                            className="border rounded px-3 py-2"
                        />
                        <input
                            placeholder="Duration"
                            value={form.duration}
                            onChange={(e) => setForm({ ...form, duration: e.target.value })}
                            className="border rounded px-3 py-2"
                        />
                        <input
                            type="number"
                            placeholder="Price"
                            value={form.price}
                            onChange={(e) => setForm({ ...form, price: e.target.value })}
                            className="border rounded px-3 py-2"
                            required
                        />
                        <input
                            placeholder="Image URL"
                            value={form.imageUrl}
                            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                            className="border rounded px-3 py-2 col-span-2"
                        />
                        <textarea
                            placeholder="Description"
                            value={form.description}
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            className="border rounded px-3 py-2 col-span-2"
                            rows={3}
                            required
                        />
                        <textarea
                            placeholder="Program (each line = one topic)"
                            value={form.program}
                            onChange={(e) => setForm({ ...form, program: e.target.value })}
                            className="border rounded px-3 py-2 col-span-2"
                            rows={4}
                        />
                        <input
                            placeholder="Schedule (e.g. Mon, Wed, Fri 18:00-20:00)"
                            value={form.schedule}
                            onChange={(e) => setForm({ ...form, schedule: e.target.value })}
                            className="border rounded px-3 py-2"
                        />
                        <select 
                            value={form.teacherId}
                            onChange={(e) => setForm({...form, teacherId: e.target.value})}
                            className="border rounded px-3 py-2"
                            >

                                <option value="">Select Teacher</option>
                                {teachersData?.data?.map(teacher => (
                                    <option key={teacher.id} value={teacher.id}>
                                        {teacher.name}
                                    </option>
                                ))}

                        </select>
                    </div>
                    <div className="flex gap-2 mt-4">
                        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                            {editingCourse ? 'Update' : 'Create'}
                        </button>
                        <button type="button" onClick={() => setShowForm(false)} className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400">
                            Cancel
                        </button>
                    </div>
                </form>
            )}

            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="w-full">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="text-left px-4 py-3">Title</th>
                            <th className="text-left px-4 py-3">Level</th>
                            <th className="text-left px-4 py-3">Duration</th>
                            <th className="text-left px-4 py-3">Price</th>
                            <th className="text-left px-4 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data?.data?.map((course) => (
                            <tr key={course.id} className="border-t">
                                <td className="px-4 py-3">{course.title}</td>
                                <td className="px-4 py-3">{course.level}</td>
                                <td className="px-4 py-3">{course.duration}</td>
                                <td className="px-4 py-3">{course.price}</td>
                                <td className="px-4 py-3 flex gap-2">
                                    <button onClick={() => openEdit(course)} className="text-blue-600 hover:underline">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(course.id)} className="text-red-600 hover:underline">
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {data?.totalPages > 1 && (
                 <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center gap-2 mt-16"
          >
            {Array.from({ length: data?.totalPages }, (_, i) => i + 1).map(num => (
              <button
                key={num}
                onClick={() => setPage(num)}
                className={`w-12 h-12 rounded-xl font-semibold transition-all duration-300 ${
                  page === num
                    ? 'bg-gray-400 from-primary-200 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-primary-300 hover:text-primary-600'
                }`}
              >
                {num}
              </button>
            ))}
          </motion.div>
            )}
        </div>
    )
}

export default CoursesPage;