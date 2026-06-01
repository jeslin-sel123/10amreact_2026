import REACT, { useState } from "react";

export default function Form(){
    const [name,setname]=useState("")
    const handlename =(e) =>{
        console.log(e.target.value)
        setname(e.target.value)

    }
    return(
        <div>
            <h1>Student Form</h1>
            <label>Name</label>
            <input  onChange={handlename}  placeholder="Enter"/>
            <br></br>

            <lable>Age</lable>
            <input placeholder="Enter"/>

    <h1>{name}</h1>        
        </div>
    )
}