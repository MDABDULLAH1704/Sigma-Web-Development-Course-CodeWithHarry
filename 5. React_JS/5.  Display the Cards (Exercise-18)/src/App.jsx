import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'

function App() {
  const [Cards, setCards] = useState([])

  const fetchData = async () => {
    let a = await fetch('https://jsonplaceholder.typicode.com/posts');
    let data = await a.json();
    setCards(data);
    console.log(data);
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <>
      <Navbar />

      <br />

      <div className="container">
        {Cards.map((Card) => {
          return <div key={Card.id} className="card">
            <h1>{Card.title}</h1>
            <p>{Card.body}</p>
            {/* <span>By: UserId: {Card.userId} </span> */}
            <p>By: UserId: {Card.userId} </p>
            <p>By: Id: {Card.id} </p>
          </div>
        })}
      </div>
    </>
  )
}

export default App
