import React, { useState } from "react";
import axios from "axios";
import "../App.css";

function ReportIssue() {
    const [name, setName] = useState("");
    const [issue, setIssue] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = async(e) => {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:5000/api/reports", {
                    name: name,
                    issue: issue,
                    description: description
                }
            );

            alert(response.data.message);

            setName("");
            setIssue("");
            setDescription("");

        } catch (error) {
            if (error.response && error.response.data) {
                alert(error.response.data.message);
            } else {
                alert("Failed to submit report. Please try again.");
            }
        }
    };

    return ( <
        div className = "app-container" >

        <
        nav className = "navbar" >
        <
        h2 > Report an Issue < /h2> <
        /nav>

        <
        section className = "welcome-section" >
        <
        h1 > Share Your Concern < /h1> <
        p >
        Your voice matters.Tell us about your issue. <
        /p> <
        /section>

        <
        section className = "services-section" >
        <
        div className = "service-card" >

        <
        form onSubmit = { handleSubmit } >
        <
        h3 > Report Form < /h3>

        <
        p > Name < /p> <
        input type = "text"
        placeholder = "Enter your name"
        value = { name }
        onChange = {
            (e) => setName(e.target.value) }
        required /
        >

        <
        p > Issue Type < /p> <
        select value = { issue }
        onChange = {
            (e) => setIssue(e.target.value) }
        required >
        <
        option value = "" > Select an issue < /option> <
        option value = "Harassment" > Harassment < /option> <
        option value = "Safety Concern" > Safety Concern < /option> <
        option value = "Cyber Crime" > Cyber Crime < /option> <
        option value = "Other" > Other < /option> <
        /select>

        <
        p > Description < /p> <
        textarea placeholder = "Describe your issue"
        value = { description }
        onChange = {
            (e) => setDescription(e.target.value) }
        required /
        >

        <
        br / > < br / >

        <
        button type = "submit" >
        Submit Report <
        /button>

        <
        /form>

        <
        /div> <
        /section>

        <
        /div>
    );
}

export default ReportIssue;