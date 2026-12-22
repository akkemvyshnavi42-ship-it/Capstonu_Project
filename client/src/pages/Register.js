import React, { useState } from "react";
import axios from "axios";
import "../App.css";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async(e) => {
        e.preventDefault();

        try {
            const API_URL =
                process.env.REACT_APP_API_URL || "http://localhost:5000";

            const response = await axios.post(
                `${API_URL}/api/auth/register`, {
                    name: name,
                    email: email,
                    password: password
                }
            );

            alert(response.data.message || "Registration successful!");

            setName("");
            setEmail("");
            setPassword("");

        } catch (error) {
            const message =
                (error.response &&
                    error.response.data &&
                    error.response.data.message) ||
                "Registration failed. Please try again.";

            alert(message);
        }
    };

    return ( <
        div className = "auth-container" >
        <
        div className = "auth-card" >

        <
        div className = "auth-icon" > 💚 < /div>

        <
        h1 > Join Our Safe Space < /h1>

        <
        p > Create your Women Support Portal account < /p>

        <
        form onSubmit = { handleRegister } >

        <
        label > Full Name < /label> <
        input type = "text"
        placeholder = "Enter your full name"
        value = { name }
        onChange = {
            (e) => setName(e.target.value) }
        required /
        >

        <
        label > Email Address < /label> <
        input type = "email"
        placeholder = "Enter your email"
        value = { email }
        onChange = {
            (e) => setEmail(e.target.value) }
        required /
        >

        <
        label > Password < /label> <
        input type = "password"
        placeholder = "Create a password"
        value = { password }
        onChange = {
            (e) => setPassword(e.target.value) }
        required minLength = "6" /
        >

        <
        button type = "submit" >
        Create Account <
        /button>

        <
        /form>

        <
        p className = "auth-note" >
        Your safety and privacy matter to us. <
        /p>

        <
        /div> <
        /div>
    );
}

export default Register;