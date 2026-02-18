// import Button from '@mui/material/Button';
import { Button } from '@mui/material';
import door from '../../public/assets/freeRoomsLogo.png'
import doorClose from '../../public/assets/freeroomsDoorClosed.png'
import { useContext, useState } from 'react';
import { AppContext } from '../App';

function Header({toggleLightMode}:{toggleLightMode:React.Dispatch<React.SetStateAction<boolean>>}) {
  const [isClosed, setIsClosed] = useState(false);
  const logo = isClosed ? doorClose: door
  const {miniMode, lightMode} = useContext(AppContext)
  return (
    <div className={!lightMode? 'dark':''} style={{
      display: 'flex',
      background: 'white',
      width: '100%',
      position: 'absolute',
      justifyContent: 'space-between',
      borderBottom: '2px solid rgba(0, 0, 0, 0.18)'
    }}>
      <div style={{
          cursor:'pointer',
          display: 'flex',
          fontSize: 'xx-large',
          alignItems: 'center',
          marginLeft: '7px',
          fontWeight: 'bold',
          color: 'var(--orange)'
      }} onClick={()=>setIsClosed(!isClosed)}>
        <img style={{width:50, height:50}} src={logo} alt="" />        
        {miniMode? '':'Freerooms'}
      </div>

      <div style={{display: 'flex', alignItems: 'center'}}>
        <Button style={{margin: '5px'}} size="small" variant="outlined">
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="var(--orange)"><path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"/></svg>
        </Button>

        <Button style={{margin: '5px'}} size="small" variant="contained">
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="white"><path d="M120-520v-320h320v320H120Zm0 400v-320h320v320H120Zm400-400v-320h320v320H520Zm0 400v-320h320v320H520ZM200-600h160v-160H200v160Zm400 0h160v-160H600v160Zm0 400h160v-160H600v160Zm-400 0h160v-160H200v160Zm400-400Zm0 240Zm-240 0Zm0-240Z"/></svg>
        </Button>

        <Button style={{margin: '5px'}} size="small" variant="outlined">
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="var(--orange)"><path d="m600-120-240-84-186 72q-20 8-37-4.5T120-170v-560q0-13 7.5-23t20.5-15l212-72 240 84 186-72q20-8 37 4.5t17 33.5v560q0 13-7.5 23T812-192l-212 72Zm-40-98v-468l-160-56v468l160 56Zm80 0 120-40v-474l-120 46v468Zm-440-10 120-46v-468l-120 40v474Zm440-458v468-468Zm-320-56v468-468Z"/></svg>
        </Button>

        <Button onClick={()=>toggleLightMode(!lightMode)} style={{margin: '5px'}} size="small" variant= {lightMode? "outlined" : "contained"}>
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill={lightMode? "var(--orange)":"white"}><path d="M480-120q-150 0-255-105T120-480q0-150 105-255t255-105q14 0 27.5 1t26.5 3q-41 29-65.5 75.5T444-660q0 90 63 153t153 63q55 0 101-24.5t75-65.5q2 13 3 26.5t1 27.5q0 150-105 255T480-120Zm0-80q88 0 158-48.5T740-375q-20 5-40 8t-40 3q-123 0-209.5-86.5T364-660q0-20 3-40t8-40q-78 32-126.5 102T200-480q0 116 82 198t198 82Zm-10-270Z"/></svg>
        </Button>

      </div>
    </div>

  ) 
}

export default Header