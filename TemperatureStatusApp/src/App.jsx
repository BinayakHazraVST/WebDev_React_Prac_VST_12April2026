import React from 'react'
import{useState} from 'react'
import TemperatureStatus from './components/TemperatureStatus';

const App = () => {
  const [temperature, setTemperature]=useState("");
  const [tempEntered, setTempEntered]=useState(null);

  function handleClick(){
    setTempEntered(temperature);
    setTemperature("");
  }


  return (
    <div className="temperatureStatusApp">
      
      <h1>Temperature Status</h1>
      <div className="inputTemperature">

        <input type="text" placeholder='Enter the temperature'
        value={temperature}
        onChange={(event)=>{
          setTemperature(event.target.value);
        }}/>

        <button onClick={handleClick}>Submit</button>
      </div>

      <div className="line-break"></div>

      <div className='status-box'>
        {tempEntered!==null? <TemperatureStatus temperature={tempEntered} />: <div><p></p></div>}
      </div>
    </div>
  )
}

export default App
