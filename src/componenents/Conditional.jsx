import React from 'react'

const Conditional = () => {
const  admin ="html"

let result = null

if (admin === "Kishore") {
    result =<h1> you ara a admin user</h1>
}

else{
    result =<h1>Unknown user</h1>

}
let a =12

 let b=a === 10 ? <h1>The value of is 10 </h1>  :<h1>The value of a is unknown</h1>

let c=a=== 12 && <h1>React Application</h1>


    return (
        <div>
            {result}
            <br />
            {b}
            {c}
        </div>
    )
}

export default Conditional