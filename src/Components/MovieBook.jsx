import REACT from "react";

export default function MovieBook({name,rating,handledata}){

    const handleclick =() =>{
        handledata("Monkey d luffy")
    }
    return(
        <div>
            <h1>{name}</h1>
            <h2>{rating}/10</h2>
            <button onClick={handleclick}>send data</button>
        
        </div>
    )
}