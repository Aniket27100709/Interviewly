import {useContext, useState,useEffect} from 'react';
import { AuthContext } from '../auth.context.jsx';
import { getMe, login, logout, register } from '../services/auth.api.js';

export const useAuth = () => {
    const {user, setUser, loading, setLoading} = useContext(AuthContext);
    const [error, setError] = useState('');

    const handleLogin=async ({email,password})=>{
        setLoading(true);
        setError('');
        try{
            const  data = await login({email,password});
            setUser(data.user);
            return true;
        }
        catch(error){
            setError(error.response?.data?.message || 'Unable to log in. Please try again.');
            return false;
        }
        finally{
            setLoading(false);
        } 
    }
    const handleRegister=async ({username,email,password})=>{
        setLoading(true);
        setError('');
        try{
            const data = await register({username,email,password});
            setUser(data.user);
            return true;
        }
        catch(error){
            setError(error.response?.data?.message || 'Unable to register. Please try again.');
            return false;
        }
        finally{
            setLoading(false);
        }
    }
    const handleLogout=async ()=>{
        setLoading(true);
        setError('');
        try{
            await logout();
            setUser(null);
        }
        catch(error){
            setError(error.response?.data?.message || 'Unable to log out. Please try again.');
        }
        finally{
            setLoading(false);
        }
    }
    useEffect(()=>{
        const getAndSetUser=async()=>{
            try{
                const data=await getMe();
                setUser(data.user);
            }
            catch(err){

            }
            finally{
                setLoading(false);
            }
        }
    },[])
    return {
        user,
        setUser,
        loading,
        setLoading,
        error,
        handleLogin,
        handleRegister,
        handleLogout
    }
}