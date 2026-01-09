import Card from 'react-bootstrap/Card';
import { Button } from 'react-bootstrap';
import { useAuth } from './context/AuthContext';
import { Link } from "react-router-dom";
import { useNavigate} from 'react-router-dom';
import { useState } from 'react';
import { Alert } from 'react-bootstrap';

export default function Dashboard() {
    const navigate = useNavigate();
    //Destructure currentUser and logout from useAuth
    const { currentUser , logout} = useAuth();

    //state for error message
    const [error,setError] = useState("");

    // function to handle logout
    async function handleLogout(){
        try{
            await logout();
            navigate("/login");
        }catch{
            setError("Failed to log out");
        }
    }
    return (
        <div>
            <Card>
                <Card.Body>
                    <h2 className='text-center mb-2'>Dashboard</h2>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <p className='text-center'>Welcome to your dashboard!</p>
                    <strong>Email:</strong> {currentUser && currentUser.email}
                    <Link className='btn btn-primary w-100 text-light mt-3' to="/update-profile">
                        Update Profile
                    </Link>
                </Card.Body>
            </Card>
            <div className='d-flex justify-content-center'>
                <Button style={{margin:"auto"}} className='text-center mt-4 m-auto' onClick={handleLogout}>
                    Log Out    
                </Button>
            </div>
        </div>
    )
}
