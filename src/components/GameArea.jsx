import { useEffect, useState } from 'react';
import Card from '../components/Card'
import '../styles/GameArea.css'

function GameArea({ updateScore }) {
    // Generate an array of 10 different cards and render in random order
    const [pokemonList, setPokemonList] = useState(null);
    const [offset, setOffset] = useState(0);
    const [alreadyClicked,setAlreadyClicked] = useState([]);

    useEffect(() => {
        async function getImage() {
            const spriteUrl = `https://pokeapi.co/api/v2/pokemon/?offset=${offset}&limit=10`;
            try {
                const response = await fetch(spriteUrl);
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const data = await response.json();
                const randomizedArray = data.results.sort(() => Math.random() - 0.5)
                setPokemonList(randomizedArray);
            } catch (error) {
                console.error('Failed to fetch:', error);
            }
        }

        getImage();

    }, [offset]);

    function handleCardClick(pokemon) {
        console.log({
            pokemon,
            alreadyClicked: alreadyClicked,
            offset
        });
        if (alreadyClicked.includes(pokemon)) {
            updateScore({
                reset: true,
                increment: false
            });
            setAlreadyClicked([]);
            console.log('test');
            setOffset(0);
        } else {
            updateScore({
                reset: false,
                increment: true
            });
            setAlreadyClicked([...alreadyClicked,pokemon]);
            setOffset(prevOffset => prevOffset + 1)
        }
    };

    return ( 
    <div className="game-area">
        {pokemonList && pokemonList.map((pokemon) => (
            <Card handleClick={handleCardClick} key={pokemon.name} pokemonUrl={pokemon.url}/>
        ))}
    </div>
);
}

export default GameArea;