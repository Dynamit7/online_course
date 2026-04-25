import { useState, useEffect } from 'react'
import { useHero, useCreateHero } from '../hooks/useHero'
import toast from 'react-hot-toast'

const HeroPage = () => {
    const { data: hero, isLoading } = useHero()
    const createHero = useCreateHero()

    const [form, setForm] = useState({
        title: '', subtitle: '', imageUrl: ''
    })

    useEffect(() => {
        if (hero) {
            setForm({
                title: hero.title || '',
                subtitle: hero.subtitle || '',
                imageUrl: hero.imageUrl || ''
            })
        }
    }, [hero])

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await createHero.mutateAsync(form)
            toast.success('Hero updated')
        } catch {
            toast.error('Something went wrong')
        }
    }

    if (isLoading) return <p>Loading...</p>

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Hero Section</h1>

            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow max-w-xl">
                <div className="flex flex-col gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Title</label>
                        <input
                            value={form.title}
                            onChange={(e) => setForm({ ...form, title: e.target.value })}
                            className="w-full border rounded px-3 py-2"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Subtitle</label>
                        <input
                            value={form.subtitle}
                            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                            className="w-full border rounded px-3 py-2"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Image URL</label>
                        <input
                            value={form.imageUrl}
                            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                            className="w-full border rounded px-3 py-2"
                        />
                    </div>

                    {form.imageUrl && (
                        <img src={form.imageUrl} alt="Hero preview" className="rounded max-h-48 object-cover" />
                    )}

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

export default HeroPage
