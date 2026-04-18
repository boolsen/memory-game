import { useState } from "react";
import '../styles/Header.css'

function Header({ currentScore, highScore }) {
    return ( 
        <header>
            <h1 className="title">Memory Game</h1>
            <div className="score-board">
                <span className="current-score">Current score: {currentScore}</span>
                <span className="high-score">High score: {highScore}</span>
            </div>
        </header>
     );
}

export default Header;