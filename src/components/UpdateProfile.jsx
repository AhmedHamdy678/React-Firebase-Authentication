import { useState } from "react";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import { useAuth } from "./context/AuthContext";
import { Link } from 'react-router-dom';
import { Alert } from "react-bootstrap";
//import useNavigate from react-router-dom to redirect user after signup
import { useNavigate } from "react-router-dom";

export default function UpdateProfile() {
    //initialize navigate
    const navigate = useNavigate();
    //get signup function from context
    const { currentUser ,  updateUserEmail } = useAuth();
    //state for loading 
    const [loading , setLoading] = useState(false);
    //state for error message
    const [error,setError] = useState("");

    const [message,setMessage] = useState("");

    const [email,setEmail] = useState(currentUser ? currentUser.email : "");

    //handlers for form inputs
    function handleEmailChange(e){
      setEmail(e.target.value);
    }

    //handler for form submission
    async function handleSubmit(e){
        e.preventDefault();
        if(email === currentUser.email){
          return setError("Please enter a new email address.");
        }
        try{
            setError("");
            setLoading(true);
            await updateUserEmail(email);
            setMessage("Profile updated successfully. Please check your email for verification.");

        }catch(error){
          setError("Failed to update profile. Please try again.");
          console.log(error);
        }
        setLoading(false);
    }



    return (
        <>
          <Card style={{ width: '100%' }}>
              <Card.Body>
                  <h2 className='text-center mb-4'>Update Profile</h2>
                  {error && <Alert variant="danger">{error}</Alert>}
                  {message && <Alert variant="success">{message}</Alert>}
                  <Form onSubmit={handleSubmit}>
                      <Form.Group className="mb-3">
                          <Form.Label htmlFor='email'>Email</Form.Label>
                          <Form.Control required id='email' type='email' placeholder="Enter Your Email" onChange={handleEmailChange} value={email}/>
                      </Form.Group>

                      <Button disabled={loading} variant="primary" type="submit" className='w-100 mt-3'>
                          Update Profile
                      </Button>
                  </Form>
              </Card.Body>
          </Card>
          <div className="w-100 text-center mt-2">
            <Link to="/">Cancel</Link>
          </div>
        </>
    )
}
