import { useState } from 'react'

const StatusManager = ({ statuses, onStatusesChange }) => {
  const [newStatus, setNewStatus] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [editStatus, setEditStatus] = useState(null)

  const handleAddStatus = async (e) => {
    e.preventDefault()
    if (!newStatus.trim()) return

    try {
      const response = await fetch('http://localhost:3000/statuses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status_name: newStatus }),
      })

      if (response.ok) {
        setNewStatus('')
        onStatusesChange()
        alert('Статус добавлен')
      } else {
        alert('Ошибка при добавлении статуса')
      }
    } catch (error) {
      console.error('Ошибка:', error)
      alert('Не удалось добавить статус')
    }
  }

  const handleEditStatus = (status) => {
    setEditStatus({ ...status })
    setIsEditing(true)
  }

  const handleUpdateStatus = async () => {
    if (!editStatus?.statusid) return

    try {
      const response = await fetch(
        `http://localhost:3000/statuses/${editStatus.statusid}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ status_name: editStatus.status_name }),
        },
      )

      if (response.ok) {
        setIsEditing(false)
        setEditStatus(null)
        onStatusesChange()
        alert('Статус обновлен')
      } else {
        alert('Ошибка при обновлении статуса')
      }
    } catch (error) {
      console.error('Ошибка:', error)
      alert('Не удалось обновить статус')
    }
  }

  const handleDeleteStatus = async (statusid) => {
    if (!window.confirm('Удалить статус?')) return

    try {
      const response = await fetch(
        `http://localhost:3000/statuses/${statusid}`,
        {
          method: 'DELETE',
        },
      )

      if (response.ok) {
        onStatusesChange()
        alert('Статус удален')
      } else {
        alert('Ошибка при удалении статуса')
      }
    } catch (error) {
      console.error('Ошибка:', error)
      alert('Не удалось удалить статус')
    }
  }

  return (
    <div
      style={{
        marginTop: '40px',
        borderTop: '1px solid #ccc',
        paddingTop: '20px',
      }}
    >
      <h3>Управление статусами</h3>

      <form onSubmit={handleAddStatus}>
        <input
          type="text"
          value={newStatus}
          onChange={(e) => setNewStatus(e.target.value)}
          placeholder="Введите новый статус"
          required
          style={{ marginRight: '10px', padding: '6px' }}
        />
        <button type="submit">Добавить статус</button>
      </form>

      <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
        {statuses.map((status) => (
          <li
            key={status.statusid}
            style={{
              marginBottom: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <span style={{ minWidth: '140px' }}>{status.status_name}</span>
            <button
              onClick={() => handleEditStatus(status)}
              style={{ padding: '4px 12px' }}
            >
              Редактировать
            </button>
            <button
              onClick={() => handleDeleteStatus(status.statusid)}
              style={{
                padding: '4px 12px',
                background: '#ff4d4d',
                color: 'white',
              }}
            >
              Удалить
            </button>
          </li>
        ))}
      </ul>

      {isEditing && editStatus && (
        <div
          style={{
            marginTop: '24px',
            padding: '16px',
            background: '#f8f9fa',
            borderRadius: '8px',
          }}
        >
          <h4>Редактирование статуса</h4>
          <input
            type="text"
            value={editStatus.status_name}
            onChange={(e) =>
              setEditStatus({ ...editStatus, status_name: e.target.value })
            }
            required
            style={{ width: '300px', padding: '6px', marginRight: '12px' }}
          />
          <button
            onClick={handleUpdateStatus}
            style={{ padding: '6px 16px', marginRight: '8px' }}
          >
            Сохранить
          </button>
          <button
            onClick={() => {
              setIsEditing(false)
              setEditStatus(null)
            }}
            style={{ padding: '6px 16px' }}
          >
            Отмена
          </button>
        </div>
      )}
    </div>
  )
}

export default StatusManager
