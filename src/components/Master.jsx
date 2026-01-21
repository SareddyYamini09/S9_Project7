import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "../components/styles.css";

function Master() {
    const navigate = useNavigate();
    const location = useLocation();
    const [message, setMessage] = useState("");

    useEffect(() => {
        const msg = localStorage.getItem("msg");
        if (msg) {
            alert("Stored Message: " + msg);
            setMessage(msg);
        }
    }, []);

    const handleBtnclick = (path) => {
        alert("Navigating to " + path);
        navigate(path, { state: { course: message } });
    };

    const handleUserChoice = () => {
        const choice = message.toLowerCase().trim();
        alert("You entered: " + message);

        if (choice === "home") navigate("/home", { state: { course: message } });
        else if (choice === "about") navigate("/about", { state: { course: message } });
        else if (choice === "contact") navigate("/contact", { state: { course: message } });
        else alert("Please enter: home / about / contact");
    };

    // 🔴 Clear Storage
    const clearStorage = () => {
        localStorage.clear();
        setMessage("");
        alert("Local Storage Cleared");
    };

    return (
        <>
            <div className="head">
                <Link to="/">Main</Link>{" "}
                <Link to="/home">Home</Link>{" "}
                <Link to="/about">About</Link>{" "}
                <Link to="/contact">Contact</Link>
            </div>

            <h1>This is the MASTER page</h1>

            <input
                type="text"
                placeholder="Enter home / about / contact"
                value={message}
                onChange={(e) => {
                    setMessage(e.target.value);
                    localStorage.setItem("msg", e.target.value);
                }}
                style={{
                    width: 400,
                    height: 100,
                    padding: 10,
                    fontSize: 20
                }}
            />

            <br /><br />

            <button onClick={() => handleBtnclick("/home")} className="glass-btn">Go to Home</button>
            <button onClick={() => handleBtnclick("/about")} className="glass-btn">Go to About</button>
            <button onClick={() => handleBtnclick("/contact")} className="glass-btn">Go to Contact</button>

            <br /><br />

            <button onClick={handleUserChoice} className="glass-btn">User Choice</button>
            <button onClick={clearStorage} className="glass-btn">Clear Storage</button>

            <p>I'm belongs to --- {location.state?.course}</p>
        </>
    );
}

export default Master;
