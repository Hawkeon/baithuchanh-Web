import { useState } from "react"

export default function Cart () { 
  const [total , setTotal] = useState(0)
    const [cart ,setCart] = useState([]) 
    function handleAdd(value){ 
      setCart([...cart , value])
      setTotal(total + parseInt(Object.values(value)))
    }
    return ( 
        <>
        { [{'Bộ PC' : 120000000} , {'Đậu Mini'  : 10000} , {'Khô gà' : 360000 }].map((value ,index)=>{ 
            return <div key={index}>{Object.keys(value)} - {Object.values(value).toLocaleString()} <button onClick={()=>handleAdd(value) }>thêm</button></div>
        })}



<div>
  <h3>Cart Items:</h3>
  {cart.map((item, index) => (
    <div key={index}>{Object.keys(item)} - {Object.values(item).toLocaleString()}</div>
  ))} 

  <h3>Total: {total.toLocaleString()}</h3>
</div>
        </>
    )
}