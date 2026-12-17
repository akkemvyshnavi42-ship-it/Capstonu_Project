import React from "react";
import "../App.css";

function SupportServices() {
    const services = [{
            title: "Legal Assistance",
            description: "Get information about women's legal rights and available legal support."
        },
        {
            title: "Mental Health Support",
            description: "Find emotional support and guidance during difficult situations."
        },
        {
            title: "Education Support",
            description: "Explore educational opportunities and skill development resources."
        },
        {
            title: "Career Guidance",
            description: "Get help with career planning, job opportunities and professional growth."
        },
        {
            title: "Medical Assistance",
            description: "Find information about healthcare services and medical support."
        },
        {
            title: "Women Empowerment",
            description: "Learn about programs that encourage women's independence and confidence."
        }
    ];

    return ( <
        div className = "resources-page" >
        <
        h1 > Support Services < /h1> <
        p > Explore services designed to support and empower women. < /p>

        <
        div className = "resources-grid" > {
            services.map((service, index) => ( <
                div className = "resource-card"
                key = { index } >
                <
                h2 > { service.title } < /h2> <
                p > { service.description } < /p> <
                /div>
            ))
        } <
        /div> <
        /div>
    );
}

export default SupportServices;