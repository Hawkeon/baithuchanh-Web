import { useState } from "react"

export default function ColorPicker () { 

    const [color , setColor]  = useState('')

    
    return ( 
        <>
    {["red", "blue", "yellow"].map((value, index) => (
        <button key={index} onClick={() => setColor(value)}>
          {value}
        </button>
      ))}



    <div style={ { width : "200px", backgroundColor : color ,borderRadius : '10px' ,border: "1px solid black" , height : "200px"}} ></div>
        </>
    )
}