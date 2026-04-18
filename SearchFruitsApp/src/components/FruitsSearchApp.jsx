import React, { useState } from 'react'

const FruitsSearchApp = () => {
    const initialFruitArray = ["Apple", "Banana", "Mango", "Orange", "Grapes"]
    const [fruitName, setFruitName] = useState("");

    let fruitArray = initialFruitArray;
    fruitArray = initialFruitArray.filter((elem) => (elem.toLowerCase()).includes(fruitName.toLowerCase()));
    return (
        <>
        <h1>👇👇Search Your Favourite Fruit👇👇</h1>
        <div className="fruitSort">
            <div className="inputBox">
                <input type="text" placeholder="Please type name of fruit...🔎"
                    value={fruitName} onChange={(event) => setFruitName(event.target.value)} />
            </div>

            <div className="displayFruits">

                {fruitArray.map((elem, index) => {
                    return <div className='searchedFruit' key={index}>{elem}</div>
                })}
            </div>
        </div>
        </>
    )
}

export default FruitsSearchApp
