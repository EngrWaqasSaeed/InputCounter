import React, { useState } from 'react'

const App = () => {
  const handleSubmit = e => {
    e.preventDefault()
    setValue('')
  }

  const [num, setNum] = useState(0)
  const [value, setValue] = useState('')
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h1>{num}</h1>

        <input
          type='number'
          value={value}
          onChange={e => setValue(e.target.value)}
        />

        <div className='btn'>
          <button
            type='submit'
            onClick={() => {
              setNum(num + Number(value))
            }}
          >
            Increment
          </button>
          <button type='submit' onClick={() => setNum(num - Number(value))}>
            Decrement
          </button>
        </div>
      </form>
    </div>
  )
}

export default App
