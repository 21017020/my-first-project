import {useState} from 'react';

function PlainHeart() 
{
    let liked = false;

    return (
        <button onClick={() => liked = !liked}>
            {liked ? "❤️" : "🤍"}
        </button>
    );
}

function StateHeart()
{
    const [liked, setLiked] = useState(false);

    return (
        <button onClick={() => setLiked(!liked)}>
            {liked ? "❤️" : "🤍"}
        </button>
    );  
}

export default function Demo1()
{
    return (
        <>
            <h3>Plain Variable</h3>
            <PlainHeart />
            <h3>useState</h3>
            <StateHeart />
        </>
    );
}