import React, { useState } from "react";
import "../App.css";

import SafetyResources from "./SafetyResources";
import ReportIssue from "./ReportIssue";
import SupportServices from "./SupportServices";
import ViewReports from "./ViewReports";

function Dashboard({ user, token, onLogout }) {
    const [currentPage, setCurrentPage] = useState("dashboard");

    const goBack = () => {
        setCurrentPage("dashboard");
    };

    if (currentPage !== "dashboard") {
        return ( <
            div className = "portal-page" >
            <
            button className = "back-button"
            onClick = { goBack } > ←Back to Dashboard <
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
        div className = "portal-dashboard" >

        { /* Sidebar */ } <
        aside className = "dashboard-sidebar" >

        <
        div className = "brand" >
        <
        div className = "brand-icon" > ♡ < /div> <
        div >
        <
        h2 > HER SAFE SPACE < /h2> <
        p > Women Support Portal < /p> <
        /div> <
        /div>

        <
        div className = "sidebar-label" > MAIN MENU < /div>

        <
        button className = "sidebar-link active"
        onClick = {
            () => setCurrentPage("dashboard") } >
        <
        span > ⌂ < /span> Dashboard <
        /button>

        <
        button className = "sidebar-link"
        onClick = {
            () => setCurrentPage("safety") } >
        <
        span > ♧ < /span> Safety Resources <
        /button>

        <
        button className = "sidebar-link"
        onClick = {
            () => setCurrentPage("report") } >
        <
        span > ✎ < /span> Report an Issue <
        /button>

        <
        button className = "sidebar-link"
        onClick = {
            () => setCurrentPage("support") } >
        <
        span > ♡ < /span> Support Services <
        /button>

        {
            user.role === "admin" && ( <
                button className = "sidebar-link"
                onClick = {
                    () => setCurrentPage("viewReports") } >
                <
                span > ▤ < /span> View Reports <
                /button>
            )
        }

        <
        div className = "sidebar-bottom" >
        <
        p > Your voice matters. < /p> <
        button className = "logout-button"
        onClick = { onLogout } > ↪Logout <
        /button> <
        /div>

        <
        /aside>

        { /* Main Content */ } <
        main className = "dashboard-main" >

        <
        header className = "dashboard-topbar" >
        <
        div >
        <
        p className = "topbar-subtitle" > YOUR PERSONAL SAFE SPACE < /p> <
        h2 > Welcome, { user.name }!🌿 < /h2> <
        /div>

        <
        div className = "user-avatar" > { user.name ? user.name.charAt(0).toUpperCase() : "U" } <
        /div> <
        /header>

        { /* Welcome Banner */ } <
        section className = "hero-banner" >
        <
        div className = "hero-content" >
        <
        p className = "hero-tag" > YOU ARE STRONGER THAN YOU THINK < /p>

        <
        h1 > You deserve to feel safe. < /h1>

        <
        p >
        Your voice matters.You are not alone.We are here to protect, guide and support you. <
        /p>

        <
        button className = "hero-button"
        onClick = {
            () => setCurrentPage("support") } >
        Explore Support→ <
        /button> <
        /div>

        <
        div className = "hero-decoration" > ♡ < /div> <
        /section>

        { /* Emergency Card */ } <
        section className = "emergency-banner" >
        <
        div >
        <
        h3 > Need Immediate Help ? < /h3> <
        p > For emergencies in India, call the national emergency number. < /p> <
        /div>

        <
        a href = "tel:112"
        className = "emergency-button" > ☎Call 112 <
        /a> <
        /section>

        { /* Services */ } <
        section className = "dashboard-services" >
        <
        div className = "section-heading" >
        <
        div >
        <
        p > EXPLORE YOUR OPTIONS < /p> <
        h2 > How can we support you ? < /h2> <
        /div> <
        /div>

        <
        div className = "dashboard-cards" >

        <
        div className = "unique-card safety-card" >
        <
        div className = "card-icon" > ♧ < /div> <
        h3 > Safety Resources < /h3> <
        p >
        Discover personal safety tips,
        awareness and useful information. <
        /p> <
        button onClick = {
            () => setCurrentPage("safety") } >
        Explore Resources→ <
        /button> <
        /div>

        <
        div className = "unique-card report-card" >
        <
        div className = "card-icon" > ✎ < /div> <
        h3 > Report an Issue < /h3> <
        p >
        Share your concerns and submit an issue to seek support. <
        /p> <
        button onClick = {
            () => setCurrentPage("report") } >
        Submit a Report→ <
        /button> <
        /div>

        <
        div className = "unique-card support-card" >
        <
        div className = "card-icon" > ♡ < /div> <
        h3 > Support Services < /h3> <
        p >
        Find helpful services and guidance when you need it. <
        /p> <
        button onClick = {
            () => setCurrentPage("support") } >
        Get Support→ <
        /button> <
        /div>

        {
            user.role === "admin" && ( <
                div className = "unique-card reports-card" >
                <
                div className = "card-icon" > ▤ < /div> <
                h3 > Manage Reports < /h3> <
                p >
                Review and manage reports submitted by users. <
                /p> <
                button onClick = {
                    () => setCurrentPage("viewReports") } >
                View Reports→ <
                /button> <
                /div>
            )
        }

        <
        /div> <
        /section>

        { /* Motivational Quote */ } <
        section className = "inspiration-card" >
        <
        span > ✦A LITTLE REMINDER < /span> <
        h2 > "Your courage is your strength." < /h2> <
        p > Believe in yourself.You are worthy of safety, respect and happiness. < /p> <
        /section>

        <
        footer className = "dashboard-footer" >
        HER SAFE SPACE· Your safety, our priority. <
        /footer>

        <
        /main> <
        /div>
    );
}

export default Dashboard;