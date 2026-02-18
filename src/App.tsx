import { createContext, useContext, useEffect, useState } from 'react'
import Header from './components/header'
import Rooms from './components/rooms'
import './App.css'
export const AppContext = createContext({
  lightMode: true,
  miniMode: false
});

function App() {
  const [lightMode, setLightMode] = useState(true);
  const [miniMode, setMiniMode] = useState(false);
  const MINI_WIDTH_PX = 950

  useEffect( ()=>{
    function handleResize() {
      setMiniMode(window.innerWidth < MINI_WIDTH_PX);
    }
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    }; 
  }, []);
  
  return (
    
    <AppContext.Provider value = {{lightMode, miniMode}}>
      <Header toggleLightMode={setLightMode}/>
      <div style={{width:'100%', height: '43px'}}></div>
      <Rooms/>
    </AppContext.Provider>
  )
}

export default App
