import React from 'react';
import Title from './Title.jsx'
import { Para } from './Para.jsx';
import { useState } from 'react';


    const Home = () => {

        const [language,setLanguage] =useState(`Javascript html`)

        const logData =(a,b) => {
            console.log("Data")
            console.log(a)
            console.log(b)
        }


        const changeData =() =>{

          //  setLanguage("React")
          

            
       }
    return (
        <div>
            <Title framework={"React"} language="javascript"> Testing</Title>
            <Title framework={"Angular"} language="Typescript"> Testing</Title>

            {language}

            <br/>

            <button onClick={() =>setLanguage("React") }>change value</button>

            <br/>
            
           <button onClick={()=>  logData(10,20)}>click</button>
        </div>
    )
}

export default Home