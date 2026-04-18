import React, { useEffect } from 'react'
import { useState } from 'react'

const UsernameCheck = () => {
    const userNameSaved = ["admin", "user", "test"];
    const [username, setUsername] = useState("");

    const [loadingMessage, setLoadingMessage] = useState("Give valid input to Proceed");
    const [result, setResult]=useState("");

    useEffect(()=>{
        if(username.trim()===""){
            setLoadingMessage("Give input to Proceed")
            setResult("");
            return
        }

        setLoadingMessage("Status: Checking...")
        setResult("");

        const timer=setTimeout(()=>{
            const check=userNameSaved.includes(username);
            setResult(check? "Available" : "Not Available");
            setLoadingMessage("Status: Completed Checking")
        },1000)

        return ()=>clearTimeout(timer);

    },[username])


    return (
        <>
            <h1>👇👇Check Availablity of username👇👇</h1>
            <div className="userNameCheck">
                <div className="input-box">
                    <input type="text" placeholder="Check Availablity of username"
                        value={username}
                        onChange={(event) => {
                            setUsername(event.target.value)
                        }
                        } />
                </div>

                <div className='showMessageBox'>{loadingMessage}</div>

                {result===""? <></>:<div className="isAvailable-box">{result}</div>}
            </div>
        </>
    )
}

export default UsernameCheck
