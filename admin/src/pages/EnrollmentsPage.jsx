import { useState } from 'react'
import { useEnrollments, useUpdateEnrollment, useDeleteEnrollment } from '../hooks/useEnrollments'
import toast from 'react-hot-toast'

const statusLabels = {
  new: 'Новая',
  contacted: 'Связались',
  enrolled: 'Записан'
}

const statusColors = {
  new: 'bg-yellow-100 text-yellow-800',
  contacted: 'bg-blue-100 text-blue-800',
  enrolled: 'bg-green-100 text-green-800'
}

const EnrollmentsPage = () => {
  const [page, setPage] = useState(1)
  const { data, isLoading } = useEnrollments(page)
  const updateEnrollment = useUpdateEnrollment()
  const deleteEnrollment = useDeleteEnrollment()

  const handleStatusChange = async (id, status) => {
    try {
      await updateEnrollment.mutateAsync({ id, status })
      toast.success('Статус обновлён')
    } catch {
      toast.error('Ошибка обновления')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить эту заявку?')) return

    try {
      await deleteEnrollment.mutateAsync(id)
      toast.success('Заявка удалена')
    } catch {
      toast.error('Ошибка удаления')
    }
  }

  if (isLoading) return <p>Loading...</p>

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Заявки на курсы</h1>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-3">Имя</th>
              <th className="text-left px-4 py-3">Телефон</th>
              <th className="text-left px-4 py-3">Курс</th>
              <th className="text-left px-4 py-3">Дата</th>
              <th className="text-left px-4 py-3">Статус</th>
              <th className="text-left px-4 py-3">Действия</th>
            </tr>
          </thead>
          <tbody>
            {data?.data?.map((enrollment) => (
              <tr key={enrollment.id} className="border-t">
                <td className="px-4 py-3 font-medium">{enrollment.name}</td>
                <td className="px-4 py-3">{enrollment.phone}</td>
                <td className="px-4 py-3">{enrollment.course?.title}</td>
                <td className="px-4 py-3 text-sm text-gray-500">
                  {new Date(enrollment.createdAt).toLocaleDateString('ru-RU')}
                </td>
                <td className="px-4 py-3">
                  <select
                    value={enrollment.status}
                    onChange={(e) => handleStatusChange(enrollment.id, e.target.value)}
                    className={`px-2 py-1 rounded text-sm font-medium ${statusColors[enrollment.status]}`}
                  >
                    <option value="new">Новая</option>
                    <option value="contacted">Связались</option>
                    <option value="enrolled">Записан</option>
                  </select>
                </td>
                <td className="px-4 py-3">
                  <button
                    onClick={() => handleDelete(enrollment.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {data?.data?.length === 0 && (
          <p className="text-center text-gray-500 py-8">Заявок пока нет</p>
        )}
      </div>

      {data?.totalPages > 1 && (
        <div className="flex gap-2 mt-4">
          {Array.from({ length: data.totalPages }, (_, i) => i + 1).map(num => (
            <button
              key={num}
              onClick={() => setPage(num)}
              className={`px-4 py-2 rounded ${
                page === num ? 'bg-blue-600 text-white' : 'bg-gray-200 hover:bg-gray-300'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default EnrollmentsPage
