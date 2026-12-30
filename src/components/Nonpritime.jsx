import React, { useState } from 'react'

function Nonpritime() {

  const[colors,setColors]=useState(["red","blue","cyan","white","gold","pink","orange"]);



  return (
    <div className='container mt-3'>

      <h3>List of Names</h3>
      <ol>
        {
          colors.map(c=><li>{c}</li>)
        }

      </ol>

      <ul>
        {
          colors.map(color=><li>{color}</li>)
        }
      </ul>

      <select>
        {
          colors.map((color)=><option>{color}</option>)
        }
      </select>

     


        
    </div>
  )
}

export default Nonpritime