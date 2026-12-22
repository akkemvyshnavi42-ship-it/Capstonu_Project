import React, { useState } from "react";
import "./App.css";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [token, setToken] = useState(
        localStorage.getItem("token") || ""
    );

    const handleLogin = (userData, authToken) => {
        setUser(userData);
        setToken(authToken);

        localStorage.setItem("token", authToken);
        localStorage.setItem("user", JSON.stringify(userData));
    };

    const handleLogout = () => {
        setUser(null);
        setToken("");

        localStorage.removeItem("token");
        localStorage.removeItem("user");
    };

    return ( <
        div className = "app" > {
            user ? ( <
                Dashboard user = { user }
                token = { token }
                onLogout = { handleLogout }
                />
            ) : ( <
                >
                <
                Register / >
                <
                hr / >
                <
                Login onLogin = { handleLogin }
                /> <
                />
            )
        }

        <
        footer className = "footer" >
        <
        h3 > Women Support Portal < /h3> <
        p >
        Empowering Women.Ensuring Safety.Building Confidence. <
        /p> <
        p > ©2026 Women Support Portal.All Rights Reserved. <
        /p> <
        /footer> <
        /div>
    );
}

export default App;