import React, { useState } from "react";
import axios from "axios";
import "../App.css";

function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async(e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/login", {
                    email: email,
                    password: password
                }
            );

            alert(response.data.message);

            onLogin(
                response.data.user,
                response.data.token
            );

        } catch (error) {
            let message = "Login failed";

            if (error.response && error.response.data) {
                message = error.response.data.message;
            }

            alert(message);
        }
    };

    return ( <
        div className = "auth-container" >

        <
        div className = "auth-card" >

        <
        h1 > Welcome Back! < /h1>

        <
        p > Login to Women Support Portal < /p>

        <
        form onSubmit = { handleLogin } >

        <
        label > Email Address < /label>

        <
        input type = "email"
        placeholder = "Enter your email"
        value = { email }
        onChange = {
            (e) => setEmail(e.target.value) }
        required /
        >

        <
        label > Password < /label>

        <
        input type = "password"
        placeholder = "Enter your password"
        value = { password }
        onChange = {
            (e) => setPassword(e.target.value) }
        required /
        >

        <
        button type = "submit" >
        Login <
        /button>

        <
        /form>

        <
        /div>

        <
        /div>
    );
}

export default Login;