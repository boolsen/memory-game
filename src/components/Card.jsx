import { useEffect, useState } from "react";
import '../styles/Card.css'

function Card({ pokemonUrl, handleClick }) {
    const [imgUrl, setImgUrl] = useState("")

    useEffect(() => {
        async function getImage() {
            try {
                const response = await fetch(pokemonUrl);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                setImgUrl(data.sprites.front_default);
            } catch (error) {
                console.error('Failed to fetch:', error);
            }
        }
        
        if (pokemonUrl) {
            getImage();
        }
    }, [pokemonUrl]);

    return ( 
        <div className="card" onClick={() => handleClick(pokemonUrl)}>
            {
                imgUrl ? <img src={imgUrl} alt="" className="sprite" /> : null
            }
        </div>
     );
}

export default Card;