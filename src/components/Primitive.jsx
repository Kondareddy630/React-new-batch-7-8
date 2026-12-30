import { useState } from "react";

function Primitive()
{

const[state,setState]=useState(1000.1234);
const[price,setPrice]=useState(9600);
const[views,setViews]=useState(10000000);

const[message,setMessage]=useState("good night");

const[stock,setStock]=useState(true);

const[age,setAge]=useState(40);

const[salary,setSalary]=useState();






return(
<div className="container mt-5">


<p>{
    
    (salary===undefined)?"Please enter your salary":salary
    
    }</p>

<p>
    {
    (age==null)?"Please enter your age":age
    
    }
    
</p>

<p>{stock}</p>
<p>
    {
        (stock==true)?"Stock is available":"No stock"
    }
</p>


<p>{message}</p>
<p>{message.toUpperCase()}</p>
<p>{message.slice(0,4)}</p>
<p>{message.at(0)}</p>




<h1>{state}</h1>
<h1>{state.toFixed(2)}</h1>
<h1>{state.toFixed(0)}</h1>
<p>{price}</p>
<p>{price.toLocaleString('en-in',{style:"currency",currency:"INR",minimumFractionDigits:0})}</p>
<p>Views:{views.toLocaleString('en-in',{notation:"compact"})}</p>
<p>Views:{views.toLocaleString('en-us',{notation:"compact"})}</p>


    


</div>
)

}

export default Primitive;