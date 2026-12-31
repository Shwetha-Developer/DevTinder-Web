import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import { Outlet } from 'react-router-dom';
import {BASE_URL} from '../utils/constants.js'
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { addUser } from '../utils/userSlice.js';

const Body = () => {
const dispatch = useDispatch();
const navigate = useNavigate();

    const fetchUser = async () => {
       try {
           let res=await axios.get(BASE_URL +"/profile",{withCredentials: true});
           console.log(res.data);
           dispatch(addUser(res.data))
       } catch (error) {
        if(error.response && error.response.status===401){
            navigate('/login');
            return;
        }
           console.error(error);
       }
    }
    useEffect(() => {
        fetchUser();
    }, []);
    return (
        <>
         <Navbar />
         <Outlet />
         <Footer />
        </>
       
    )
}

export default Body;