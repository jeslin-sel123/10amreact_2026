import React, { useMemo, useState } from "react";
import "./App.css";
import Ticketbook from "./Components/TicketBook";
import ApiCallOne from "./Components/ApiCallOne";
import ExampleTwo from "./Components/ExampleTwo";
import Form from "./Components/Form";
import Home from "./Components/Home";
import Product from "./Components/Product";
import About from "./Components/About";
import { BrowserRouter, Link,Route,Routes} from "react-router-dom";
import MovieBook from "./Components/MovieBook";
function App(){

  const [islog,setislog]=useState(true)
  const [names,setnames]=useState("")
 

  const handlelog =() =>{
    setislog(false)

  }
  const handledata=(a) =>{
    console.log(a);
    setnames(a)
  }
  
  // const handlemultiply = useMemo((no1,no2) =>{
  //   let a= no1*no2
  //   return a
  // },[no1,no2] ) 

  
  
  return(
    <BrowserRouter>
    <div>
      
      <h1>Today - {names}</h1>
      
      {/* <Ticketbook/>
     */}
     
    {/* <ApiCallOne/> */}
    {/* {islog? <ApiCallOne/> : null} */}
    {/* <Form/> */}
    {/* <Link to="/home">Home</Link>
    <Link to="/product">Product</Link>
    <Link to="/about">About</Link>

  <Routes>
    <Route path="/home" element={<Home/>}/>

    <Route path="/product" element={<Product/>}/>
    <Route path="/about" element={<About/>}/>
  </Routes> */}


    {/* <button onClick={handlelog}>Logout</button> */}

     {/* <ExampleTwo/> */}
     <MovieBook name="Karuppu" rating="5" />
     <MovieBook name="Mankatha" rating="8" />
    </div>
    </BrowserRouter>
  );
}

export default App;