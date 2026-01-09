import { useState } from "react"; 
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import { Link, replace } from 'react-router-dom';
import { useAuth } from "./context/AuthContext";
import { Alert } from "react-bootstrap";
import { useNavigate , useLocation} from "react-router-dom";


export default function Login() {
    const location = useLocation();
    const redirect = location.state?.path || "/";
    //initialize navigate
    const navigate = useNavigate();
    //Destructure login from useAuth
    const { login } = useAuth();
    //state for email and password
    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const [loading , setLoading] = useState(false);
    //state for error message
    const [error,setError] = useState("");

    //functions to handle input changes
    function handleEmail(e){
        setEmail(e.target.value);
    }
    function handlePassword(e){
        setPassword(e.target.value);
    }
    
    //function to handle form submission
    async function handleSubmit(e){
        e.preventDefault();
        try{
            setError("");
            setLoading(true);
            await login(email,password);
            navigate(redirect, {replace:true});
        }catch{
            setError("Failed to log in. Please check your email and password.");
        }
        setLoading(false);
    }


    return (
        <>
            <Card style={{ width: '100%' }}>
                <Card.Body>
                    <h2 className='text-center mb-4'>Login</h2>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label htmlFor='email'>Email</Form.Label>
                            <Form.Control id='email' type='email' placeholder="Enter Your Email" onChange={handleEmail}/>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label htmlFor='pass'>Password</Form.Label>
                            <Form.Control id='pass' type='password' placeholder="Enter Your Password" onChange={handlePassword}/>
                        </Form.Group>

                        <Button disabled={loading} variant="primary" type="submit" className='w-100 mt-3'>
                            Log In
                        </Button>
                    </Form>
                    <div className='w-100 text-center mt-3'>
                        <Link to='/forget-password'>Forgot Password?</Link>
                    </div>
                </Card.Body>
            </Card>
            <div className='w-100 text-center mt-2'>
                Need an account? <Link to='/signup'>Sign Up</Link>
            </div>
        </>
    )
}
