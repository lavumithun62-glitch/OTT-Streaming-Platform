import {useState} from "react";
import {useNavigate} from "react-router-dom";

import API from "../api/axios";


function Register(){


const navigate=useNavigate();



const [form,setForm]=useState({

username:"",
email:"",
password:""

});



const [message,setMessage]=useState("");



const handleChange=(e)=>{


setForm({

...form,

[e.target.name]:e.target.value

});


};



const registerUser=async(e)=>{


e.preventDefault();


try{


await API.post(

"/auth/register",

form

);



setMessage(
"Registration successful"
);



setTimeout(()=>{

navigate("/login");

},1000);



}

catch(error){


setMessage(

"Registration failed"

);


}


};



return(

<div className="container">


<h1>
Register
</h1>



<form onSubmit={registerUser}>


<input

name="username"

placeholder="Username"

onChange={handleChange}

/>


<br/>


<input

name="email"

placeholder="Email"

onChange={handleChange}

/>


<br/>


<input

name="password"

type="password"

placeholder="Password"

onChange={handleChange}

/>


<br/>


<button>

Register

</button>



</form>


<p>

{message}

</p>


</div>

);


}



export default Register;