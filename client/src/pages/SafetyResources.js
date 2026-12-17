import React from "react";
import "../App.css";

function SafetyResources() {
    const resources = [{
            title: "Women's Helpline",
            number: "181",
            description: "Call for support and assistance for women in distress."
        },
        {
            title: "Emergency Services",
            number: "112",
            description: "Contact emergency services for immediate help."
        },
        {
            title: "Police Helpline",
            number: "100",
            description: "Contact the police for urgent safety concerns."
        },
        {
            title: "Cyber Crime Helpline",
            number: "1930",
            description: "Report online financial cyber fraud."
        }
    ];

    return ( <
        div className = "resources-page" >
        <
        h1 > Safety Resources < /h1> <
        p > Important helpline numbers and safety information < /p>

        <
        div className = "resources-grid" > {
            resources.map((resource, index) => ( <
                div className = "resource-card"
                key = { index } >
                <
                h2 > { resource.title } < /h2> <
                h3 > { resource.number } < /h3> <
                p > { resource.description } < /p> <
                a href = { "tel:" + resource.number } >
                Call Now <
                /a> <
                /div>
            ))
        } <
        /div> <
        /div>
    );
}

export default SafetyResources;