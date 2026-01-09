import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form';
import { Link } from 'react-router-dom';
import { useAuth } from '../components/context/AuthContext';
import Alert from 'react-bootstrap/Alert';


export default function ForgetPassword() {
    const { forgetPassword } = useAuth();
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    
    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    }

    //handler for form submit
    const handleSubmit = async (e) => {
        e.preventDefault(false); 
        try {
            setError('');
            setLoading(true);
            await forgetPassword(email);
            setMessage('Check your inbox for further instructions');
        } catch {
            setError('Failed to reset password');
        }
        setLoading(false);
    };


    return (
        <>
            <Card style={{ width: '100%' }}>
                <Card.Body>
                    <h2 className='text-center mb-4'>Reset Password</h2>
                    {error && <Alert variant='danger'>{error}</Alert>}
                    {message && <Alert variant='success'>{message}</Alert>}
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label htmlFor='email'>Email</Form.Label>
                            <Form.Control id='email' type='email' placeholder="Enter Your Email" onChange={handleEmailChange}/>
                        </Form.Group>

                        <Button disabled={loading} className='w-100' type='submit'>Reset Password</Button>
                    </Form>
                    <div className='w-100 text-center mt-3'>
                        <Link to='/login'>Login</Link>
                    </div>
                </Card.Body>
            </Card>
            <div className='w-100 text-center mt-2'>
                Need an account? <Link to='/signup'>Sign Up</Link>
            </div>
        </>
    )
}
