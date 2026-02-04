import api from '../lib/api.js';
import { useEffect, useState} from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';



const LoginPage = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] =  useState(false);

    const navigate = useNavigate();

    


    const handleSubmit = async (e) => {


        

        e.preventDefault();

        

            if(!email.trim()|| !password.trim()){
            toast.error("Email and Password are required to sign in ");
            return;
            }

           setIsLoading(true);

            try {

                 const res =  await api.post("/api/auth/login", {
                    email,
                    password
                });

                const token = res.data.token;

                if(token){
                    localStorage.setItem("token", token);
                    toast.success("Login Successfully ");
                    navigate("/home");
                    
                }else{
                    console.error("Login failed no token recieved")
                    toast.error("Login failed");
                }
                
                

                

                
                


            } catch (error) {

                toast.error("Can't sign in something went wrong check the console");
                console.log(error.response.data);
                
                
            }finally{
                setIsLoading(false)
            }



        
    }


    useEffect(()=>{

            localStorage.removeItem("token");

        },[]);


  return (
    
        <div className='containter'>

            <form action="" onSubmit={handleSubmit}  >

                <label htmlFor="email"  className=''> Email: 
                    <input type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className=''
                    />
                </label>

                <label htmlFor="password" className='' >Passwrod:
                    <input type="password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        required
                        className=''
                    />
                </label>

                <button type='submit' className='' > Submit </button>


            </form>

        </div>

  )
}

export default LoginPage