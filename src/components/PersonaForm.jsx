import './PersonaForm.css'

function PersonaForm({ persona, onChange }) {
  return (
    <div className="persona-form">
      <h2>Persona Details</h2>
      <form>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            value={persona.name}
            onChange={(e) => onChange('name', e.target.value)}
            placeholder="Enter persona name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="age">Age</label>
          <input
            type="number"
            id="age"
            value={persona.age}
            onChange={(e) => onChange('age', e.target.value)}
            placeholder="Enter age"
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">Role</label>
          <input
            type="text"
            id="role"
            value={persona.role}
            onChange={(e) => onChange('role', e.target.value)}
            placeholder="Enter role or job title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="goals">Goals</label>
          <textarea
            id="goals"
            value={persona.goals}
            onChange={(e) => onChange('goals', e.target.value)}
            placeholder="Describe the persona's goals..."
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor="frustrations">Frustrations</label>
          <textarea
            id="frustrations"
            value={persona.frustrations}
            onChange={(e) => onChange('frustrations', e.target.value)}
            placeholder="Describe the persona's frustrations..."
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor="imageUrl">Image URL</label>
          <input
            type="url"
            id="imageUrl"
            value={persona.imageUrl}
            onChange={(e) => onChange('imageUrl', e.target.value)}
            placeholder="https://example.com/image.jpg"
          />
        </div>
      </form>
    </div>
  )
}

export default PersonaForm

