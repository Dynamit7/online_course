import { useState } from "react"
import { useReviews, useCreateReview, useUpdateReview, useDeleteReview } from "../hooks/useReviews"
import toast from "react-hot-toast"


const ReviewsPage = () => {

    const {data: reviews, isLoading} = useReviews()
    const createReview = useCreateReview()
    const deleteReview = useDeleteReview()
    const updateReview = useUpdateReview()

    const [showForm, setShowForm] = useState(false)
    const [editingReview, setEditingReview] = useState(null)
    const [form, setForm] = useState({
        author: '', text: '', rating: ''
    }); 

    const openCreate = () => {
        setEditingReview(null)
        setForm({author: '', text: '', rating: ''})
        setShowForm(true)
    }

    const openEdit = (review) => {
        setEditingReview(review)
        setForm({
            author: review.author, text: review.text, rating: review.rating
        })
        setShowForm(true)
    }


    const handleSubmit = async(e) => {
        e.preventDefault()
        const reviewData = {...form, rating: Number(form.rating)}

        try{    
            if(editingReview){
                await updateReview.mutateAsync({id: editingReview.id, data: reviewData})
                toast.success("Updated review")
            }else{
                await createReview.mutateAsync(reviewData)
                toast.success("Created review")
            }
            setShowForm(false)

        }catch{
            toast.error("Somthing went wrong")
        }
    }


    const handleDelete = async(id) => {
        if(!window.confirm("Delete this review ?")) return


        try{

            await deleteReview.mutateAsync(id)
            toast.success("Deleted review")

        }catch{
            toast.error('Failed to delete')
        }
    }

    if (isLoading) return <p>Loading...</p>

     return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Reviews</h1>
                <button onClick={openCreate} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                    + Add Review
                </button>
            </div>

            {showForm && (
                <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6">
                    <h2 className="text-lg font-bold mb-4">
                        {editingReview ? 'Edit Review' : 'New Review'}
                    </h2>
                    <div className="grid grid-cols-2 gap-4">
                        <input
                            placeholder="Author"
                            value={form.author}
                            onChange={(e) => setForm({ ...form, author: e.target.value })}
                            className="border rounded px-3 py-2"
                            required
                        />
                        <select
                            value={form.rating}
                            onChange={(e) => setForm({ ...form, rating: e.target.value })}
                            className="border rounded px-3 py-2"
                            required
                        >
                            <option value="">Rating</option>
                            <option value="5">5</option>
                            <option value="4">4</option>
                            <option value="3">3</option>
                            <option value="2">2</option>
                            <option value="1">1</option>
                        </select>
                        <textarea
                            placeholder="Review text"
                            value={form.text}
                            onChange={(e) => setForm({ ...form, text: e.target.value })}
                            className="border rounded px-3 py-2 col-span-2"
                            rows={3}
                            required
                        />
                    </div>
                    <div className="flex gap-2 mt-4">
                        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
                            {editingReview ? 'Update' : 'Create'}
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
                            <th className="text-left px-4 py-3">Author</th>
                            <th className="text-left px-4 py-3">Text</th>
                            <th className="text-left px-4 py-3">Rating</th>
                            <th className="text-left px-4 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {reviews?.data.map((review) => (
                            <tr key={review.id} className="border-t">
                                <td className="px-4 py-3">{review.author}</td>
                                <td className="px-4 py-3">{review.text}</td>
                                <td className="px-4 py-3">{"★".repeat(review.rating)}</td>
                                <td className="px-4 py-3 flex gap-2">
                                    <button onClick={() => openEdit(review)} className="text-blue-600 hover:underline">
                                        Edit
                                    </button>
                                    <button onClick={() => handleDelete(review.id)} className="text-red-600 hover:underline">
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

export default ReviewsPage
