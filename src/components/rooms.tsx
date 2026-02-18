import { useContext, useEffect, useState } from "react"
import { AppContext } from "../App"
import SearchBar from "./search"
export const ASSEST_PATH = '../../assets'


function Rooms() {
  const {lightMode, miniMode} = useContext(AppContext)
  const buildingInfo = [
    {
      "name": "AGSM",
      "rooms_available": 9,
      "building_picture": "/agsm.webp"
    },
    {
      "name": "Ainsworth Building",
      "rooms_available": 16,
      "building_picture": "/ainsworth.webp"
    },
    {
      "name": "Anita B Lawrence Centre",
      "rooms_available": 44,
      "building_picture": "/anitab.webp"
    },
    {
      "name": "Biological Sciences",
      "rooms_available": 6,
      "building_picture": "/biologicalScience.webp"
    },
    {
      "name": "Biological Science (West)",
      "rooms_available": 8,
      "building_picture": "/biologicalScienceWest.webp"
    },
    {
      "name": "Blockhouse",
      "rooms_available": 42,
      "building_picture": "/blockhouse.webp"
    },
    {
      "name": "Business School",
      "rooms_available": 18,
      "building_picture": "/businessSchool.webp"
    },
    {
      "name": "Civil Engineering Building",
      "rooms_available": 8,
      "building_picture": "/civilBuilding.webp"
    },
    {
      "name": "Colombo Building",
      "rooms_available": 5,
      "building_picture": "/colombo.webp"
    },
    {
      "name": "Computer Science & Eng (K17)",
      "rooms_available": 7,
      "building_picture": "/cseBuilding.webp"
    }
  ]



  return (
    <>
      <SearchBar/>
      <div 
      className={!lightMode? 'dark':''}
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '20px'
      }}>
      {
        buildingInfo.map((room, i)=> {
          return (
            <div className={miniMode? 'smallCard':''} style={{position: 'relative', height:'25rem', overflow: 'hidden', minWidth: '19rem', borderRadius:'8px', marginTop: '9px'}} key={i}> 
              <div className="card-overlay">
                <div style={{margin:'4px', display: 'flex', justifyContent: 'flex-end'}}> 
                  <div style={{background: 'white', display: 'flex', borderRadius: '3rem', padding: '5px', alignItems: 'center'}}>
                    <div className={"dot " + (room.rooms_available < 3 ? "red" : "green") }> </div> {room.rooms_available} rooms_available 
                  </div>
                </div>
                <div style={{margin:'4px'}}> 
                  <div style={{background: 'var(--orange)', padding: '14px', borderRadius: '15px', color: 'white', fontWeight: 'bolder'}}>
                    {room.name}
                  </div>
                </div>
              </div>
              <img style={{height: '100%', width: '100%', objectFit: 'cover'}} src={ASSEST_PATH + room.building_picture} alt="" />
            </div>
          )
        })
      }
      </div>
    </>
  )
}

export default Rooms