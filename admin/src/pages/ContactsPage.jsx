import { useState, useEffect } from 'react'
import { useContacts, useUpsertContact } from '../hooks/useContacts'
import toast from 'react-hot-toast'

const ContactsPage = () => {
    const { data: contacts, isLoading } = useContacts()
    const upsertContacts = useUpsertContact()

    const [form, setForm] = useState({
        address: '', phone: '', email: '', telegram: '', instagram: '', workHours: ''
    })

    useEffect(() => {
        if (contacts) {
            setForm({
                address: contacts.address || '',
                phone: contacts.phone || '',
                email: contacts.email || '',
                telegram: contacts.telegram || '',
                instagram: contacts.instagram || '',
                workHours: contacts.workHours || ''
            })
        }
    }, [contacts])

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await upsertContacts.mutateAsync(form)
            toast.success('Contacts saved')
        } catch {
            toast.error('Something went wrong')
        }
    }

    if (isLoading) return <p>Loading...</p>

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Contacts</h1>

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow max-w-xl">
                <div className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Address</label>
                        <input
                            value={form.address}
                            onChange={(e) => setForm({ ...form, address: e.target.value })}
                            className="w-full border rounded px-3 py-2"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Phone</label>
                        <input
                            value={form.phone}
                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                            className="w-full border rounded px-3 py-2"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            className="w-full border rounded px-3 py-2"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Telegram</label>
                        <input
                            value={form.telegram}
                            onChange={(e) => setForm({ ...form, telegram: e.target.value })}
                            className="w-full border rounded px-3 py-2"
                            placeholder="@username"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Instagram</label>
                        <input
                            value={form.instagram}
                            onChange={(e) => setForm({ ...form, instagram: e.target.value })}
                            className="w-full border rounded px-3 py-2"
                            placeholder="@username"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Work Hours</label>
                        <input
                            value={form.workHours}
                            onChange={(e) => setForm({ ...form, workHours: e.target.value })}
                            className="w-full border rounded px-3 py-2"
                            placeholder="Mon-Fri 9:00-18:00"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-fit"
                    >
                        Save
                    </button>
                </div>
            </form>
        </div>
    )
}

export default ContactsPage
