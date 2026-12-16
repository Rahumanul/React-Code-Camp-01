import React from 'react'
import { useState } from 'react'

export const User = () => {

const [username,setUsername] =useState('')
const [password,setPassword] =useState('')

const UserData =(event) => {
    event.preventDefault()

    const collected_data ={
        name:username,
        user_password :password
        
    }
    console.log(collected_data)

}
    return (
        <div>
          <form>
            <label htmlFor="username">Username:</label>
            <input type="text" value={username} onChange={event => setUsername(event.target.value)}/>
           
            <br /><br />
            <label htmlFor ="">password: </label>
            <input type ='password' value={password} onChange={event => setPassword(event.target.value)}/>

            <br /><br />

<input type="submit"onClick={event =>UserData(event) } />

          </form>
        </div>
    )
}
