import React, { useState, useEffect } from "react";
import "./Nav.css";
import { useNavigate } from "react-router-dom";

export default function Nav() {
    const [show, setshow] = useState(false);
    const [searchValue, setsearchValue] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 50) {
                setshow(true);
            } else {
                setshow(false);
            }
        });

        return () => {
            window.removeEventListener("scroll", () => {});
        };
    }, []);

    const handleChange = (e) => {
        setsearchValue(e.target.value);
        navigate(`/search?q=${e.target.value}`);
    };

    return (
        <nav className={`nav ${show && "nav__black"}`}>
            <img
                alt="Netflix logo"
                src={process.env.PUBLIC_URL + "/Netflix_logo.jpg"}
                className="nav__logo"
                onClick={() => window.location.reload()}
            />
            <input
                value={searchValue}
                onChange={handleChange}
                className="nav__input"
                type="text"
                placeholder="영화를 검색해 보세요."
            />
            <img
                alt="User logged"
                src={process.env.PUBLIC_URL + "/User_logo.jpg"}
                className="nav__avatar"
            />
        </nav>
    );
}
