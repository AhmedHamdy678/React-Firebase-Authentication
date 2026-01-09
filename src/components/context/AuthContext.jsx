import { createContext, useState, useEffect, useContext } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  verifyBeforeUpdateEmail
} from "firebase/auth";
import auth from "../../FireBase";

export const AuthContext = createContext({});

export const ProviderContext = ({ children }) => {
    //state for current user
    const [currentUser, setCurrentUser] = useState();
    //state for loading
    const [loading, setLoading] = useState(true);

    // signup function
    const signup = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password);
    };

    // login function
    const login = (email ,password) =>{
        return signInWithEmailAndPassword(auth,email,password);
    }

    // forget password function
    const forgetPassword = (email) => {
        return sendPasswordResetEmail(auth, email);
    }

    // update user email function
    const updateUserEmail = (email) => {
        return verifyBeforeUpdateEmail(currentUser, email);
    }


    // logout function
    const logout = () => {
        return signOut(auth);
    }

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user);
            setLoading(false);
        });

        return () => {
            unSubscribe();
        };
    }, []);

    return (
        <AuthContext.Provider value={{ 
            currentUser, 
            signup ,
            login , 
            forgetPassword,
            updateUserEmail , 
            logout
            }}>
        {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
