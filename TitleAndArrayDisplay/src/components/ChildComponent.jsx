import React from 'react'

const ChildComponent = (props) => {
    const title = props.title;
    const itemArray = props.itemArray;
    return (
        <div className='displayBox'>
            <h2>Title and Items</h2>

            {title.trim() === "" ? <div>No Title is available</div> : <div className='title'>Title: {title}</div>}

            {itemArray.length === 0 ? <div> No items available</div> :
                <div className="itemDetails">
                    <div>Items:</div>
                    <div className="itemDisplay">
                        {itemArray.map((elem, index) => <div className='item' key={index}>{elem}</div>)}
                    </div>
                </div>
            }

        </div>
    )
}

export default ChildComponent
