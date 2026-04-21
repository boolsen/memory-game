import { useState } from "react";
import '../styles/Header.css'

function Header({ currentScore, highScore }) {
    return ( 
        <header>
            <h1 className="title">Memory Game</h1>
            <div className="score-board">
                <span className="score-text">Current score:</span>
                <span className="score">{currentScore}</span>
                <span className="score-text">High score:</span>
                <span className="score">{highScore}</span>
            </div>
        </header>
     );
}

export default Header;