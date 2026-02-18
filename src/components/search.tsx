import { useContext } from "react"
import { AppContext } from "../App"
import { Button } from "@mui/material"
import TextField from '@mui/material/TextField';

import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import { LocalizationProvider, TimePicker } from '@mui/x-date-pickers'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'

function SearchBar() {
  const {miniMode, lightMode} = useContext(AppContext)

  return <div className={!lightMode? 'dark':''} >
    {miniMode?
      <TextField className={!lightMode? 'dark-component':''} style={{width: '100%'}} id="outlined-basic" label="Search for a building" variant="outlined" /> :<></>
    }
    <div style={{
      display: 'flex',
      justifyContent: 'space-around',
      marginTop: '8px',
      paddingTop: '9px'
    }}
    className = {miniMode ? 'wrap':''}
    >
    <div style={{display: 'flex'}}>
      <Button variant="outlined">
        Filters
        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="var(--orange)"><path d="M440-160q-17 0-28.5-11.5T400-200v-240L168-736q-15-20-4.5-42t36.5-22h560q26 0 36.5 22t-4.5 42L560-440v240q0 17-11.5 28.5T520-160h-80Zm40-308 198-252H282l198 252Zm0 0Z"/></svg>
      </Button>
      <Button style={{marginLeft: '8px'}} variant="outlined">
        Sort
        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="var(--orange)"><path d="M400-240v-80h160v80H400ZM240-440v-80h480v80H240ZM120-640v-80h720v80H120Z"/></svg>
      </Button>
    </div>
    {!miniMode?
      <TextField className={!lightMode? 'dark-component':''} style={{width: '45%'}} id="outlined-basic" label="Search for a building" variant="outlined" /> :<></>
    }
    <div style={{display: 'flex', width: '23rem'}}>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker className={!lightMode? 'dark-component':''} label="Select Date" />
        <TimePicker className={!lightMode? 'dark-component':''} label="Select Time" />
      </LocalizationProvider>
    </div>
  </div>
  </div>
}

export default SearchBar;