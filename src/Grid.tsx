import { useState, useEffect } from 'react'

type Colors = "red" | "yellow" | "green" | "empty";

interface GridProps {
    guesses: string[],
    cellColors: string[][],
}

export const Grid = ({guesses, cellColors}: GridProps) => {
    console.log(guesses)
    return (
        <div className="flex flex-col">
            <div className="border flex-row">
                {guesses[0]}
            </div>
            <div className="border">
                {guesses[1]}
            </div>
            <div className="border">
               {guesses[2]}
            </div>
            <div className="border">
                {guesses[3]}
            </div>
            <div className="border">
                {guesses[4]}
            </div>
        </div>
    )
}