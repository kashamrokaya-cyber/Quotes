import React, { useEffect, useState } from 'react'
import Quotes from '../components/Quotes'
import axios from 'axios'

const Home = () => {
const [quotes,setQuotes]=useState([])
    const fetchQuotes = async () => {
        const response = await axios.get('https://dummyjson.com/quotes')
        console.log(response.data.quotes);
        if(response.status===200){
            setQuotes(response.data.quotes)
        }
    }

    useEffect(()=>{
fetchQuotes();
    },[])
    return (
        <>
        {
            quotes.map((q,i)=>(

                <Quotes key={i} q={q} />
            ))
        }
        </>
    )
}

export default Home