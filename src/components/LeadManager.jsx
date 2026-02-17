import { useEffect, useState } from 'react'
import StatusManager from './StatusManager'

const LeadManager = () => {
  const [leads, setLeads] = useState([])
  const [statuses, setStatuses] = useState([])

  const [formData, setFormData] = useState({
    id: '',
    name: '',
    statusid: '',
    last_messages: 'не прочитано',
  })

  const [isFormVisible, setIsFormVisible] = useState(false)
  const [editLead, setEditLead] = useState(null)

  const fetchLeads = async () => {
    try {
      const response = await fetch('http://localhost:3000/leads')
      const data = await response.json()
      setLeads(data)
    } catch (error) {
      console.error('Ошибка при загрузке лидов:', error)
    }
  }

  const fetchStatuses = async () => {
    try {
      const response = await fetch('http://localhost:3000/statuses')
      const data = await response.json()
      setStatuses(data || [])
    } catch (error) {
      console.error('Ошибка при загрузке статусов:', error)
    }
  }

  useEffect(() => {
    fetchLeads()
    fetchStatuses()
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch('http://localhost:3000/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        alert('Лид добавлен успешно!')
        setFormData({
          id: '',
          name: '',
          status_id: '',
          last_messages: 'не прочитано',
        })
        setIsFormVisible(false)
        fetchLeads()
      } else {
        const errorText = await response.text()
        console.error('Ошибка сервера:', errorText)
        alert(`Ошибка при добавлении лида: ${errorText}`)
      }
    } catch (error) {
      console.error('Ошибка:', error)
      alert('Не удалось добавить лида.')
    }
  }

  const handleEditLead = (lead) => {
    setEditLead(lead)
    setFormData({
      id: lead.id,
      name: lead.name,
      status_id: lead.status_id || '',
      last_messages: lead.last_messages,
    })
    setIsFormVisible(true)
  }

  const handleUpdateLead = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        `http://localhost:3000/leads/${editLead.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        },
      )

      if (response.ok) {
        alert('Лид обновлен успешно!')
        setIsFormVisible(false)
        fetchLeads()
        setEditLead(null)
      } else {
        const errorText = await response.text()
        console.error('Ошибка сервера:', errorText)
        alert(`Ошибка при обновлении лида: ${errorText}`)
      }
    } catch (error) {
      console.error('Ошибка:', error)
      alert('Не удалось обновить лид.')
    }
  }

  const removeLead = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/leads/${id}`, {
        method: 'DELETE',
      })
      if (response.ok) {
        alert('Лид удален')
        fetchLeads()
      } else {
        alert('Ошибка удаления')
      }
    } catch (error) {
      console.error('Ошибка:', error)
      alert('ошибка при удалении')
    }
  }

  return (
    <div>
      <button onClick={() => setIsFormVisible(true)}>Добавить лида</button>

      {/* Список лидов */}
      <h3>Лиды:</h3>
      <ul>
        {leads.map((lead) => (
          <li key={lead.id}>
            {lead.name} — {lead.status || '—'}
            <button onClick={() => handleEditLead(lead)}>Редактировать</button>
            <button onClick={() => removeLead(lead.id)}>Удалить</button>
          </li>
        ))}
      </ul>

      {/* Форма для добавления / редактирования лида */}
      {isFormVisible && (
        <form
          onSubmit={editLead ? handleUpdateLead : handleSubmit}
          style={{ marginTop: '20px' }}
        >
          <div>
            <label>
              ID:
              <input
                type="text"
                name="id"
                value={formData.id}
                onChange={handleInputChange}
                required
                disabled={editLead ? true : false}
              />
            </label>
          </div>

          <div>
            <label>
              Имя:
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </label>
          </div>

          <div>
            <label>
              Статус:
              <select
                name="statusid"
                value={formData.statusid}
                onChange={handleInputChange}
                required
              >
                <option value="">Выберите статус</option>
                {statuses.map((s) => (
                  <option key={s.statusid} value={s.statusid}>
                    {s.status_name}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div>
            <label>
              Статус последнего сообщения:
              <select
                name="last_messages"
                value={formData.last_messages}
                onChange={handleInputChange}
              >
                <option value="не прочитано">Не прочитано</option>
                <option value="прочитано">Прочитано</option>
              </select>
            </label>
          </div>

          <button type="submit" style={{ marginTop: '12px' }}>
            {editLead ? 'Обновить лид' : 'Добавить лид'}
          </button>
        </form>
      )}

      {/* Компонент управления статусами */}
      <StatusManager statuses={statuses} onStatusesChange={fetchStatuses} />
    </div>
  )
}

export default LeadManager
