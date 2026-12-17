import React, { useState } from "react";
import axios from "axios";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleRegister = async(e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:5000/api/auth/register", { name, email, password }
            );

            alert(response.data.message);
        } catch (error) {
            let message = "Registration failed";

            if (error.response && error.response.data) {
                message = error.response.data.message;
            }

            alert(message);
        }
    };

    return ( <
        div >
        <
        h2 > Women Support Portal - Register < /h2>

        <
        form onSubmit = { handleRegister } >
        <
        input type = "text"
        placeholder = "Enter Name"
        value = { name }
        onChange = {
            (e) => setName(e.target.value) }
        required /
        >

        <
        br / > < br / >

        <
        input type = "email"
        placeholder = "Enter Email"
        value = { email }
        onChange = {
            (e) => setEmail(e.target.value) }
        required /
        >

        <
        br / > < br / >

        <
        input type = "password"
        placeholder = "Enter Password"
        value = { password }
        onChange = {
            (e) => setPassword(e.target.value) }
        required /
        >

        <
        br / > < br / >

        <
        button type = "submit" > Register < /button> <
        /form> <
        /div>
    );
}

export default Register;