import React, { useState, useEffect } from "react";
import axios from "axios";
import "../App.css";

function ViewReports({ token }) {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async() => {
            try {
                const response = await axios.get(
                    "http://localhost:5000/api/reports", {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                setReports(response.data);

            } catch (error) {
                if (error.response && error.response.data) {
                    alert(error.response.data.message);
                } else {
                    alert("Failed to load reports");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, [token]);

    return ( <
        div className = "app-container" >

        <
        nav className = "navbar" >
        <
        h2 > Submitted Reports < /h2> <
        /nav>

        <
        section className = "welcome-section" >
        <
        h1 > All Reports < /h1> <
        p > View submitted concerns. < /p> <
        /section>

        <
        section className = "services-section" >

        {
            loading ? ( <
                p > Loading reports... < /p>
            ) : reports.length === 0 ? ( <
                p > No reports available. < /p>
            ) : ( <
                div className = "services-container" >

                {
                    reports.map((report) => ( <
                        div className = "service-card"
                        key = { report._id } >
                        <
                        h3 > { report.issue } < /h3>

                        <
                        p >
                        <
                        strong > Name: < /strong> {report.name} <
                        /p>

                        <
                        p >
                        <
                        strong > Description: < /strong> {report.description} <
                        /p>

                        <
                        p >
                        <
                        strong > Date: < /strong>{" "} { new Date(report.createdAt).toLocaleString() } <
                        /p> <
                        /div>
                    ))
                }

                <
                /div>
            )
        }

        <
        /section> <
        /div>
    );
}

export default ViewReports;