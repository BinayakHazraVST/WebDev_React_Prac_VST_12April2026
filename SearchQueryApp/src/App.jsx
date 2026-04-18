import React from 'react'
import { useState } from 'react'

const App = () => {
  const [name, setName] = useState("");
  const [nameList, setNameList] = useState([]);

  const [searchName, setSearchName] = useState("");
  const searchedNameList = searchName ? nameList.filter((elem) => (elem.toLowerCase()).includes(searchName.toLowerCase())) : []

  return (
    <div className="searchQueryApp">
      <div className="inputNames">
        <input type="text" placeholder="Add names to your List"
          id="listInput"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
          }}
        />

        <button id="submitNameBtn"
          onClick={() => {
            if(name.trim()!=""){
              setNameList([...nameList, name]);
            }
            
            setName("");
          }}>Submit</button>
      </div>

      <div className='displayList'>
        <span className="listHeading">Your Name List</span>

        <div>
          <div className='namesInList'>
            {nameList.map((elem, index) => {
              return (
                <div className="namelistDisplay" key={index}>{elem}</div>
              )
            })}
          </div>

          {(nameList.length !== 0) ?
            <div className="resetNameList-box">
              <div className="resetMsg">Want to Reset the Name List ? </div>
              <button className='resetBtn'
                onClick={() => {
                  setNameList([]);
                  setName("");
                }}>Reset</button>
            </div> : <></>
          }
          <div className="addNameMsg"><span>!!Add Names By entering the names In Above Input!!</span></div>
        </div>
      </div>

      {nameList.length >= 8 ?
        <>
          <h1>Search Names In List</h1>

          <div className="searchQuery-Box">
            <div className='searchNameBar'>
              <input type="text" placeholder='Search Name in List 🔎'
                value={searchName}
                onChange={(event) => {
                  setSearchName(event.target.value);
                }} />
            </div>

            <div className="displaySeachNames">
              {searchName && searchedNameList.length === 0 ?
                <div className="notFoundMsg"><p>!! No Such Name is Found !!</p></div> :
                <div className="displaySearchedName">
                  {!searchName ? <h2>Enter the Name to Search Above</h2> :
                    (searchedNameList.map((elem, index) =>
                      <div className="searchedName" key={index}>{elem}</div>
                    ))}
                </div>}
            </div>
          </div>
        </> :
        <div className="nameListErrorMsg">Please enter atleast 8 names to proceed</div>
      }

    </div>
  )
}

export default App
