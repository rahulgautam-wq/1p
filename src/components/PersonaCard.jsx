import './PersonaCard.css'

function PersonaCard({ persona }) {
  const hasContent = persona.name || persona.age || persona.role || 
                     persona.goals || persona.frustrations || persona.imageUrl

  return (
    <div className="persona-card-container">
      <h2>Live Preview</h2>
      <div className="persona-card">
        {persona.imageUrl && (
          <div className="persona-image">
            <img 
              src={persona.imageUrl} 
              alt={persona.name || 'Persona'} 
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
          </div>
        )}
        <div className="persona-content">
          <div className="persona-header">
            <h3>{persona.name || 'Persona Name'}</h3>
            {persona.age && <span className="persona-age">{persona.age} years old</span>}
          </div>
          
          {persona.role && (
            <div className="persona-role">
              <strong>Role:</strong> {persona.role}
            </div>
          )}

          {persona.goals && (
            <div className="persona-section">
              <h4>Goals</h4>
              <p>{persona.goals}</p>
            </div>
          )}

          {persona.frustrations && (
            <div className="persona-section">
              <h4>Frustrations</h4>
              <p>{persona.frustrations}</p>
            </div>
          )}

          {!hasContent && (
            <div className="persona-empty">
              <p>Start filling out the form to see your persona preview here!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PersonaCard

