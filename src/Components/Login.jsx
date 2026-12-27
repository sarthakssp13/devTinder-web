import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { addUser } from '../utils/userSlice'
import { useNavigate } from 'react-router-dom'
import { BASE_URL } from '../utils/constants'

const Login = () => {
    const [emailId, setEmailId] = useState(null)
    const [password, setPassword] = useState(null)
    const [firstName, setFirstName] = useState(null)
    const [lastName, setLastName] = useState(null)
    const [error, setError] = useState('')
    const [isLogin,setIsLogin] = useState(true)
    const dispatch = useDispatch()
    const navigate =useNavigate()

    const handlelogin = async ()=>{
        setError('')
        try{
            if(isLogin){
                    const response = await axios.post(`${BASE_URL}/login`,{
                    emailId,
                    password
                },
                {
                    withCredentials: true
                })
                dispatch(addUser(response.data))
                return navigate('/')
            }
            else {
                const response = await axios.post(`${BASE_URL}/signup`,{
                    emailId,
                    password,
                    firstName,
                    lastName
                },
                {
                    withCredentials: true
                })
                dispatch(addUser(response.data))
                return(navigate('/profile'))
            }
            
        }
        catch(err){
            setError(err.response.data.ERROR)
            console.log(err.response)

        }
        
    }
    const handleLoginSignupToggle = ()=>{
        setIsLogin(!isLogin)
        setError('')
    }
    return (
        <div className="card card-border bg-base-300 w-120 mx-auto mt-40 p-5">
            <h1 className='card-title justify-center'>{isLogin? 'Login': 'SignUp'}</h1>
            <div className="card-body">
                <fieldset className="fieldset">
                    {!isLogin && (
                        <>
                            <label className="label" htmlFor="firstname">First Name</label>
                            <input type="text" id="firstname" className="input w-full"
                                value={firstName}
                                onChange={(e)=>{setFirstName(e.target.value)}}
                            />
                            <label className="label" htmlFor="lastname">Last Name</label>
                            <input type="text" id="lastname" className="input w-full"
                                value={lastName}
                                onChange={(e)=>{setLastName(e.target.value)}}
                            />
                        </>
                    )}
                    <label className="label" htmlFor="email">Email</label>
                    <input type="email" id="email" className="input w-full"
                        value={emailId}
                        onChange={(e)=>{setEmailId(e.target.value)}}
                    />
                    <label className="label" htmlFor="password">Password</label>
                    <input type="password" id="password" className="input w-full" 
                        value={password}
                        onChange={(e)=>{setPassword(e.target.value)}}
                    />
                    <p className='text-sm font-bold text-orange-700'>{error}</p>
                </fieldset>
                <div className="card-actions justify-center">
                    <button className="btn btn-primary w-full mt-4" onClick={handlelogin}>{isLogin ? 'Login' : 'SignUp'}</button>
                   <h1 className='text-sm font-bold text-center w-fit mt-3 cursor-pointer' onClick={handleLoginSignupToggle}>
                    { isLogin ? 'New here? Click here to SignUp' : 'Already Have an account? Click here to Login'}
                    </h1>
                </div>
            </div>
        </div>
    )
}

export default Login