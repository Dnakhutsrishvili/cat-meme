import './TextInput.css'

export const TextInput = ({ value, onChange, onSubmit }) => (
  <div className="text-input">
    <input
      type="text"
      placeholder="type something funny..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
    />
    <div className="text-input__glow" />
  </div>
)
