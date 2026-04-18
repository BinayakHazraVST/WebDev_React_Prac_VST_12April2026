import React from 'react'

const TemperatureStatus = (props) => {
    const temperature=Number(props.temperature);
    if(Number.isNaN(temperature) || props.temperature.trim()==""){
        return(
            <p className="errorMessage">Please Enter a valid temperature</p>
        )
    }

  return (
    <div>
        {((temperature)>35)?<p>Status: Hot</p>:<p>Status: Normal</p>}
    </div>
  )
}

export default TemperatureStatus
