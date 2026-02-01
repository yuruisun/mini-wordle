import { useState, useEffect } from 'react'
import './App.css'
import { Grid } from'./Grid.tsx'

function App() {
  const [secretWord, setSecretWord] = useState<string>("")
  const [currentGuess, setCurrentGuess] = useState<string>("")
  const [guesses, setGuesses] = useState<string[]>(["", "", "", "", ""])
  const [numGuesses, setNumGuesses] = useState<number>(0)
  const [colors, setColors] = useState<string[][]>(Array(5).fill(Array(5).fill("empty")))
    

  useEffect(() => {
    // fake api call, will replace later
    const newWord = "first"
    // set secretWord to be the word we got form our backend
    setSecretWord(newWord)
  }, [])

  const handleChange = (e) => {
    const value = e.target.value;

    // only allow letter input and max length 5
    if (/^[a-zA-Z]*$/.test(value) && value.length <= 5) {
      setCurrentGuess(value);
    }
  }

  const handleSubmit = (e) => {
    if (e.key === "Enter") {
       e.preventDefault();
      if (currentGuess.length != 5) return;
      setGuesses(guesses.map((prev, i) => {
        if (i == numGuesses + 1) {
          return currentGuess;
        }
        return prev;
      }))
      console.log(currentGuess)
      setNumGuesses(numGuesses + 1)
      setCurrentGuess("")
    }
   
  }


  return (
    <>
      <div className="flex flex-col">
        <h1>
          Mini Wordle
        </h1>
        <Grid cellColors={colors} guesses={guesses}/>
        <input
          className="bg-white text-black" 
          value={currentGuess} 
          onChange={handleChange}
          onKeyDown={handleSubmit}
        />
        <button onSubmit={handleSubmit}>Submit</button>
        
      </div>
    </>
  )
}

export default App
