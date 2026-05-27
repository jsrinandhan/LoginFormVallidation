import React, { useState } from "react";
import './LoginForm.css'
import Succes from './Succes'

function LoginForm() {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState({})

    const validate = () => {
        const newErrors = {}
        if (!username.trim()) {
            newErrors.username = 'Username is required'
        } 
        else if (username.length < 3) {
            newErrors.username = 'Username must be at least 3 characters'
        }
        
        if (!password) {
            newErrors.password = 'Password is required'
        } 
        else if (password.length < 6) {
            newErrors.password = 'Password must be at least 6 characters'
        }
        
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (validate()) {
            setIsLoggedIn(true)
        }
    }

    const handleReset = () => {
        setUsername('')
        setPassword('')
        setErrors({})
    }

    if (isLoggedIn) {
        return <Succes/>
    }

    return (
        <div>
            <form className="loginform" onSubmit={handleSubmit}>
                <h1>LOGIN</h1>
                <label htmlFor="username">Username:</label>
                <input 
                    type="text" 
                    name="username" 
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                {errors.username && <span className="error">{errors.username}</span>}
                
                <label htmlFor="password">Password:</label>
                <input 
                    type="password" 
                    name="password" 
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                {errors.password && <span className="error">{errors.password}</span>}
                
                <button type="submit">Submit</button>
                <button type="button" onClick={handleReset}>Clear</button>
            </form>
        </div>
    )
}

export default LoginForm