import React from 'react'

const Delete = () => {
  return (
    <div>
      <input type="text" id="textBox" />
      <button>Delete</button>
    </div>
  )
}

const Controls = () => {
  return (
    <div>
      <Delete />
      <button>Sort by Group</button>
      <button>Sort by ID</button>
      <button>Grid / List</button>
    </div>
  )
}

export default Controls
