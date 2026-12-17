import React from 'react'
import Secondary from './Secondary'
import { useEffect,useState } from 'react'

 const Primary = () => {


const  ShowName = (a,b) => {
    console.log("Rahuman")
    console.log(a)
    console.log(b)
}

const [a, setA] =useState(0)
const [b, setB] =useState(0)
const [c, setC] =useState(0)

useEffect( () => {
    console.log("React App")
})

useEffect( () => {
console.log ("Javascript")
}, [b,c])


useEffect ( ()=> {
    console.log ("Mern Stack App")

}, [])

    return (
        <div>

            {a}
            <button onClick={()=> setA(10)}> change a</button><br />
                  
            {b}
            <button onClick={()=> setB(20)}> change b</button><br />
            <b />
            {c}
            <button onClick={()=> setC(30)}> change c</button><br />

            <b />

            <Secondary PersonName={ShowName}></Secondary>
        </div>
    )
    }  

    export default Primary
