import { useState } from 'react'

// Minimal form state: values, errors shown after the first submit, and a submit guard.
export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues)
  const [submitted, setSubmitted] = useState(false)

  const errors = submitted ? validate(values) : {}

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = (onValid) => (e) => {
    e.preventDefault()
    setSubmitted(true)
    if (Object.keys(validate(values)).length === 0) onValid(values)
  }

  const reset = () => {
    setValues(initialValues)
    setSubmitted(false)
  }

  return { values, setValues, errors, handleChange, handleSubmit, reset }
}
