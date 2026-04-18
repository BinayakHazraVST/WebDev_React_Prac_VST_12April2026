import React, { useState } from 'react'
import ChildComponent from './ChildComponent';

const ParentComponent = () => {
    const [title, setTitle] = useState("");
    const [itemTitle, setItemTitle] = useState("");
    const [item, setItem] = useState("");
    const [array, setArray] = useState([]);
    const [itemArray, setItemArray] = useState([]);

    return (
        <div className='titleArrayDisplay'>
            <div className="titleSetter">
                <h2>Set the Title</h2>
                <div className="title-input">
                    <input type='text' placeholder='Enter the title For items'
                        value={title}
                        onChange={(event) => {
                            setTitle(event.target.value)
                        }} />
                    <button onClick={() => {
                        setItemTitle(title);
                        setTitle("");
                    }}>Submit</button>

                </div>
            </div>

            <div>
                <div className='array-input'>
                    <h2>Set the Item List</h2>
                    <div className="itemSetter">
                        <h3>Enter item to be added to list</h3>
                        <input type="text" placeholder='Enter the items'
                            value={item}
                            onChange={(event) => {
                                setItem(event.target.value);
                            }} />
                        <button onClick={() => {
                            setArray([...array, item]);
                            setItem("");
                        }}>Add Item</button>
                    </div>

                    <button onClick={() => {
                        setItemArray([...array])
                    }}>Set Item List</button>
                </div>
            </div>

            <ChildComponent title={itemTitle} itemArray={itemArray} />

            <div className='resetButtonsBox'>
                <button id="resetTitleBtn"
                    onClick={() => {
                        setItemTitle("");
                    }}>Reset Title</button>

                <button id="resetItemListBtn"
                    onClick={() => {
                        setItemArray([]);
                        setArray([])

                    }}>Reset Item List</button>
            </div>

            <button id="resetBtn"
                onClick={() => {
                    setItemArray([]);
                    setItemTitle("");
                    setArray([])

                }}>Reset All</button>


        </div>
    )
}

export default ParentComponent
