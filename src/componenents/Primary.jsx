import React from 'react'
import Secondary from './Secondary'

 const Primary = () => {


const  ShowName = (a,b) => {
    console.log("Rahuman")
    console.log(a)
    console.log(b)
}

    return (
        <div>
            <Secondary PersonName={ShowName}></Secondary>
        </div>
    )
    }  

    export default Primary
