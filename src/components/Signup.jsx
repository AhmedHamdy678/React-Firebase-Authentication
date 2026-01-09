import { useState } from "react";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import { useAuth } from "./context/AuthContext";
import { Link } from 'react-router-dom';
import { Alert } from "react-bootstrap";
//import useNavigate from react-router-dom to redirect user after signup
import { useNavigate } from "react-router-dom";

export default function Signup() {
    //initialize navigate
    const navigate = useNavigate();
    //get signup function from context
    const { signup } = useAuth();
    //state for loading 
    const [loading , setLoading] = useState(false);
    //state for error message
    const [error,setError] = useState("");

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [passwordConfirm,setPasswordConfirm] = useState("");

    //handlers for form inputs
    function handleEmailChange(e){
        setEmail(e.target.value);
    }
    function handlePasswordChange(e){
        setPassword(e.target.value);
    }
    function handlePasswordConfirmChange(e){
        setPasswordConfirm(e.target.value);
    }

    //handler for form submission
    async function handleSubmit(e){
        e.preventDefault();
        if(password !== passwordConfirm){
            return setError("Passwords do not match");
        }
        try {
            await signup(email,password);
            setLoading(true);
            navigate("/");
        }catch{
            setError("This email is already registered. login or reset your password");
        }
        setLoading(false);
    }


    return (
        <>
            <Card style={{ width: '100%' }}>
                <Card.Body>
                    <h2 className='text-center mb-4'>Signup</h2>
                    {error && <Alert variant="danger">{error}</Alert>}

                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label htmlFor='email'>Email</Form.Label>
                            <Form.Control  id='email' type='email' placeholder="Enter Your Email" onChange={handleEmailChange}/>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label htmlFor='pass'>Password</Form.Label>
                            <Form.Control id='pass' type='password' placeholder="Enter Your Password" onChange={handlePasswordChange}/>
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label htmlFor='pass-confirm'>Password Confirmation</Form.Label>
                            <Form.Control id='pass-confirm' type='password' placeholder="Confirm Password" onChange={handlePasswordConfirmChange}/>
                        </Form.Group>
                        <Button disabled={loading} variant="primary" type="submit" className='w-100 mt-3'>
                            Sign Up
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
            <div className='w-100 text-center mt-2'>
                Already have an account? <Link to='/login'>Log In</Link>
            </div>
        </>
    )
}
