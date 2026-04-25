
import { useState } from "react";
import { useTeachers, useCreateTeacher, useUpdateTeacher, useDeleteTeacher } from "../hooks/useTeachers";
import toast from "react-hot-toast";

const TeachersPage = () => {

    const {data: teachers, isLoading} = useTeachers()
    const createTeacher = useCreateTeacher()
    const updateTeacher = useUpdateTeacher()
    const deleteTeacher = useDeleteTeacher()

    const [showForm, setShowForm] = useState(false)
    const [editingTeacher, setEditingTeacher] = useState(null)
    const [form, setForm] = useState({
         name: '', subject: '', experience: '', description: '', imageUrl: ''
    })


    const openCreate = () => {
        setEditingTeacher(null)
        setForm({name: '', subject: '', experience: '', description: '', imageUrl: ''})
        setShowForm(true)
    }

    const openEdit = (teacher) => {
        setEditingTeacher(teacher)
        setForm({
             name: teacher.name, subject: teacher.subject, experience: teacher.experience, description: teacher.description, imageUrl: teacher.imageUrl || ''
        })
        setShowForm(true)
    }


    const handleSubmit = async(e) => {
        e.preventDefault()
        const teacherData = {...form, experience: Number(form.experience)}
        
        try{

            if(editingTeacher){
                await updateTeacher.mutateAsync({id: editingTeacher.id, data: teacherData})
                toast.success('Teacher updated')
            }else{
                await createTeacher.mutateAsync(teacherData)
                toast.success('Teacher created')
            }
            setShowForm(false)

        }catch{
            toast.error('Something went wrong')
        }
    
    }

    const handleDelete = async(id) => {
        if(!window.confirm('Delete this teacher ?')) return

        try{
            await deleteTeacher.mutateAsync(id)
            toast.success('Teacher deleted')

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
                    + Add Teacher
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6">
                    <h2 className="text-lg font-bold mb-4">
                        {editingTeacher ? 'Edit Teacher' : 'New Teacher'}
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            placeholder="Name"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            className="border rounded px-3 py-2"
                            required
                        />
                        <input
                            placeholder="Subject"
                            value={form.subject}
                            onChange={(e) => setForm({ ...form, subject: e.target.value })}
                            className="border rounded px-3 py-2"
                        />
                        <input
                            type="number"
                            placeholder="Experience (years)"
                            value={form.experience}
                            onChange={(e) => setForm({ ...form, experience: e.target.value })}
                            className="border rounded px-3 py-2"
                        />
                        <input
                            placeholder="Image URL"
                            value={form.imageUrl}
                            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                            className="border rounded px-3 py-2 col-span-2"
                        />
                        <textarea
                            placeholder="Description"
                            value={form.description }
                            onChange={(e) => setForm({ ...form, description: e.target.value })}
                            className="border rounded px-3 py-2 col-span-2"
                            rows={3}
                            required
                        />
                    </div>
                    <div className="flex gap-2 mt-4">
                        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                            {editingTeacher ? 'Update' : 'Create'}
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
                            <th className="text-left px-4 py-3">Name</th>
                            <th className="text-left px-4 py-3">Subject</th>
                            <th className="text-left px-4 py-3">Experience</th>
                            <th className="text-left px-4 py-3">Description</th>
                            <th className="text-left px-4 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {teachers.data.map((course) => (
                            <tr key={course.id} className="border-t">
                                <td className="px-4 py-3">{course.name}</td>
                                <td className="px-4 py-3">{course.subject}</td>
                                <td className="px-4 py-3">{course.experience}</td>
                                <td className="px-4 py-3">{course.description}</td>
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
        </div>
    )
}

export default TeachersPage;
