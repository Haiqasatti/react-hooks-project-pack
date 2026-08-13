import { useState } from 'react'
import './App5.css'

function App5() {
  // One state field per input — all controlled components
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  // Holds validation error messages, keyed by field name.
  const [errors, setErrors] = useState({})

  // Shows a success message after a valid submission
  const [successMessage, setSuccessMessage] = useState('')

  // A single onChange handler works for every input, using
  // the input's "name" attribute to know which field to update.
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Checks all fields and returns an object of error messages.
  // An empty object means the form is valid.
  const validateForm = () => {
    const newErrors = {}

    if (formData.fullName.trim() === '') {
      newErrors.fullName = 'Full name is required'
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (formData.email.trim() === '') {
      newErrors.email = 'Email is required'
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (formData.password === '') {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (formData.confirmPassword === '') {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (formData.confirmPassword !== formData.password) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault() // stop the page from refreshing

    const validationErrors = validateForm()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      setSuccessMessage(`Welcome, ${formData.fullName}! Your account was created.`)
      setFormData({ fullName: '', email: '', password: '', confirmPassword: '' })
    } else {
      setSuccessMessage('')
    }
  }

  return (
    <div className="app5">
      <h2>App 5: Form Validation</h2>
      <p className="app5-subtitle">Practicing controlled inputs and validation</p>

      <form className="register-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            className={errors.fullName ? 'input-error' : ''}
          />
          {errors.fullName && <p className="error-text">{errors.fullName}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="text"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'input-error' : ''}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            className={errors.password ? 'input-error' : ''}
          />
          {errors.password && <p className="error-text">{errors.password}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={errors.confirmPassword ? 'input-error' : ''}
          />
          {errors.confirmPassword && (
            <p className="error-text">{errors.confirmPassword}</p>
          )}
        </div>

        <button type="submit">Register</button>

        {successMessage && <p className="success-text">{successMessage}</p>}
      </form>
    </div>
  )
}

export default App5