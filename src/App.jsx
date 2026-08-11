import './App.css'
import Upload from './Components/Upload'
import Library from './Components/Library'
import Player from './Components/Player'
import axios from 'axios'
import { useEffect, useState } from 'react'
const API_BASE_URL = 'https://musicplayer-sf6s.onrender.com';

function App(){

  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null)


  useEffect(()=>{
    fetchSong()
  },[])

  const fetchSong = async ()=>{
    try{
      const res = await axios.get(`${API_BASE_URL}/api/songs`)
      setSongs(res.data)
    }catch(err){
      console.error('Failed to fetch the Songs :', err)
    }
  }


  const handelUploadSuccess = (newSong)=>{
    setSongs((prevSong) => [newSong, ...prevSong])
  }


  const handleDeleteSong = (deleteId)=>{
    setSongs((prevSong) => prevSong.filter((song)=> song._id !== deleteId))
    if(currentSong && currentSong._id === deleteId){
      setCurrentSong(null)
    }
  }

  
  const handleNextSong = ()=>{
    if(!currentSong || songs.length === 0) return

    //Current song enna index-la irukku nu kandupidippom
    const currentIndex = songs.findIndex((song)=> song._id === currentSong._id)

    // Adutha song index (Kadaisi song vandha thirumba 1st song-ukku pogum)
    const nextIndex = (currentIndex + 1) % songs.length

    //Next song-ai set panrom
    setCurrentSong(songs[nextIndex])
  }



  return(
    <>
      <div style={{ minHeight: '100vh', background: '#0f0f1a', padding: '30px'}}>
        <h1 style={{ color: '#bb86fc', textAlign: 'center' }}>🎵 Music Player</h1>
        <div style={{ maxWidth: '700px', margin: '0 auto', paddingBottom: '100px' }}>
          <Upload  onUploadSuccess={handelUploadSuccess}/>
          <Library songs={songs} onSelectSong={setCurrentSong} onDeleteSong={handleDeleteSong}/>
        </div>
        <Player currentSong={currentSong} onNextSong={handleNextSong}/>
      </div>
    </>
  )
}

export default App