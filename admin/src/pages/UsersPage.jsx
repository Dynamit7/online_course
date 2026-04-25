import { useState } from "react"
import { useUsers, useCreateUser, useUpdateUser, useDeleteUser } from "../hooks/useUsers"
import toast from "react-hot-toast"

const UsersPage = () => {

    const { data: users, isLoading } = useUsers()
    const createUser = useCreateUser()
    const updateUser = useUpdateUser()
    const deleteUser = useDeleteUser()

    const [showForm, setShowForm] = useState(false)
    const [editingUser, setEditingUser] = useState(null)
    const [form, setForm] = useState({
        name: '', email: '', password: '', role: 'USER'
    })


    const openCreate = () => {
        setEditingUser(null)
        setForm({ name: '', email: '', password: '', role: 'USER' })
        setShowForm(true)
    }

    const openEdit = (user) => {
        setEditingUser(user)
        setForm({
            name: user.name,
            email: user.email,
            password: '',          // оставляем пустым — если не меняем, не отправится
            role: user.role
        })
        setShowForm(true)
    }


    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            if (editingUser) {
                // при редактировании: если пароль пустой — не отправляем его
                const data = { ...form }
                if (!data.password) delete data.password

                await updateUser.mutateAsync({ id: editingUser.id, data })
                toast.success('User updated')
            } else {
                await createUser.mutateAsync(form)
                toast.success('User created')
            }
            setShowForm(false)
        } catch {
            toast.error('Something went wrong')
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this user?')) return
        try {
            await deleteUser.mutateAsync(id)
            toast.success('User deleted')
        } catch {
            toast.error('Failed to delete')
        }
    }


    if (isLoading) return <p>Loading...</p>

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Users</h1>
                <button onClick={openCreate} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    + Add User
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6">
                    <h2 className="text-lg font-bold mb-4">
                        {editingUser ? 'Edit User' : 'New User'}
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
                            type="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="border rounded px-3 py-2"
                            required
                        />
                        <input
                            type="password"
                            placeholder={editingUser ? "New password (leave empty to keep)" : "Password"}
                            value={form.password}
                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                            className="border rounded px-3 py-2"
                            required={!editingUser}  // обязательно только при создании
                        />
                        <select
                            value={form.role}
                            onChange={(e) => setForm({ ...form, role: e.target.value })}
                            className="border rounded px-3 py-2"
                        >
                            <option value="USER">USER</option>
                            <option value="ADMIN">ADMIN</option>
                        </select>
                    </div>
                    <div className="flex gap-2 mt-4">
                        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                            {editingUser ? 'Update' : 'Create'}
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
                            <th className="text-left px-4 py-3">Email</th>
                            <th className="text-left px-4 py-3">Role</th>
                            <th className="text-left px-4 py-3">Created</th>
                            <th className="text-left px-4 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users?.data?.map((user) => (
                            <tr key={user.id} className="border-t">
                                <td className="px-4 py-3">{user.name}</td>
                                <td className="px-4 py-3">{user.email}</td>
                                <td className="px-4 py-3">
                                    <span className={`px-2 py-1 rounded text-xs ${
                                        user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'
                                    }`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-4 py-3">{new Date(user.createdAt).toLocaleDateString()}</td>
                                <td className="px-4 py-3 flex gap-2">
                                    <button onClick={() => openEdit(user)} className="text-blue-600 hover:underline">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(user.id)} className="text-red-600 hover:underline">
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

export default UsersPage
