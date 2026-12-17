import React, { useState } from "react";
import "../App.css";

import SafetyResources from "./SafetyResources";
import ReportIssue from "./ReportIssue";
import SupportServices from "./SupportServices";
import ViewReports from "./ViewReports";

function Dashboard({ user, token, onLogout }) {
    const [currentPage, setCurrentPage] = useState("dashboard");

    if (currentPage !== "dashboard") {
        return ( <
            div >
            <
            button onClick = {
                () => setCurrentPage("dashboard") } >
            Back to Dashboard <
            /button>

            { currentPage === "safety" && < SafetyResources / > }

            {
                currentPage === "report" && ( <
                    ReportIssue token = { token }
                    />
                )
            }

            { currentPage === "support" && < SupportServices / > }

            {
                currentPage === "viewReports" && user.role === "admin" && ( <
                    ViewReports token = { token }
                    />
                )
            } <
            /div>
        );
    }

    return ( <
        div className = "app-container" >

        <
        nav className = "navbar" >
        <
        h2 > Women Support Portal < /h2> <
        button onClick = { onLogout } > Logout < /button> <
        /nav>

        <
        section className = "welcome-section" >
        <
        h1 > Welcome, { user.name }! < /h1> <
        p >
        You are not alone.We are here to protect,
        guide and support you. <
        /p> <
        /section>

        <
        section className = "services-section" >
        <
        h2 > Our Services < /h2>

        <
        div className = "services-container" >

        <
        div className = "service-card" >
        <
        h3 > Emergency Support < /h3> <
        p > Get help during emergency situations. < /p> <
        button onClick = {
            () => {
                window.location.href = "tel:112";
            }
        } >
        Call Emergency - 112 <
        /button> <
        /div>

        <
        div className = "service-card" >
        <
        h3 > Safety Resources < /h3> <
        p > Learn important personal safety tips. < /p> <
        button onClick = {
            () => setCurrentPage("safety") } >
        Explore <
        /button> <
        /div>

        <
        div className = "service-card" >
        <
        h3 > Report an Issue < /h3> <
        p > Share your concerns and seek support. < /p> <
        button onClick = {
            () => setCurrentPage("report") } >
        Report <
        /button> <
        /div>

        <
        div className = "service-card" >
        <
        h3 > Support Services < /h3> <
        p > Find guidance and support resources. < /p> <
        button onClick = {
            () => setCurrentPage("support") } >
        View Services <
        /button> <
        /div>

        {
            user.role === "admin" && ( <
                div className = "service-card" >
                <
                h3 > View Reports < /h3> <
                p > View submitted reports. < /p> <
                button onClick = {
                    () => setCurrentPage("viewReports") } >
                View Reports <
                /button> <
                /div>
            )
        }

        <
        /div> <
        /section> <
        /div>
    );
}

export default Dashboard;