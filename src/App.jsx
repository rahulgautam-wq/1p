import { useState } from 'react'
import PersonaForm from './components/PersonaForm'
import PersonaCard from './components/PersonaCard'
import './App.css'

function App() {
  const [persona, setPersona] = useState({
    name: '',
    age: '',
    role: '',
    goals: '',
    frustrations: '',
    imageUrl: ''
  })

  const handleChange = (field, value) => {
    setPersona(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Persona Builder</h1>
        <p>Create and visualize user personas in real-time</p>
      </header>
      <div className="app-container">
        <PersonaForm persona={persona} onChange={handleChange} />
        <PersonaCard persona={persona} />
      </div>
    </div>
  )
}

export default App

