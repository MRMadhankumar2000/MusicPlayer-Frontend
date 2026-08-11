import React, { useState } from 'react'
import './MusicPlayer.css'
import axios from 'axios'
const API_BASE_URL = 'https://musicplayer-sf6s.onrender.com'

const Upload = ({onUploadSuccess}) => {

    const [title, setTitle] = useState('')
    const [artist, setArtist] = useState('')
    const [file, setFile] = useState(null)
    const [loading, setLoading] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')
    const [message, setMessage] = useState("")

    const handleSubmit = async (e)=>{
        e.preventDefault()
        if(!file){
            setErrorMsg("* Please upload the audio file! *")
            return
        }

        const formData = new FormData()
        formData.append('audio', file)
        formData.append('title', title)
        formData.append('artist', artist)


        try{
            setLoading(true)
            setMessage("")
            setErrorMsg("")
            const res = await axios.post(`${API_BASE_URL}/api/songs/upload`, formData, {
                headers : {'Content-Type' : 'multipart/form-data'}
            })
            
            setMessage('Song uploaded Successfully!')
            setTitle("")
            setArtist("")
            setFile(null)

            // Update Library state in Parent
            if(onUploadSuccess) onUploadSuccess(res.data.song)
        }catch(err){
            setErrorMsg('Failed to upload Song')
            console.error(err)
        }finally{
            setLoading(false)
        }
    }

  return (
    <div className='upload-container'>
        <h2 className='upload-title'>Upload New Songs</h2>
        <form className='upload-form' onSubmit={handleSubmit}>

            <div className="input-group">
                <label htmlFor="title">Song Title</label>
                <input type="text" placeholder='e.g. Master Coming'
                value={title}
                onChange={(e)=>setTitle(e.target.value)} required/>
            </div>
            <div className="input-group">
                <label htmlFor="artist">Artist Name</label>
                <input type="text" placeholder='e.g. Anirudh Ravichander'
                value={artist}
                onChange={(e)=>setArtist(e.target.value)} required/>
            </div>
            <div className="input-group">
                <label htmlFor="audio">Audio File</label>
                <input type="file"  accept='audio/*'
                onChange={(e)=>setFile(e.target.files[0])} required/>
            </div>

            <button type='submit' className='upload-btn' disabled = {loading}> {loading ? 'Uploading...' : "Upload Songs"}</button>
        </form>
        
        {message && <p style={{textAlign : 'center', marginTop : '20px', color : "#2ed573"}}>{message}</p>}
        
        {errorMsg && <p style={{textAlign : 'center', marginTop : '20px', color : "#ff6b81"}}> {errorMsg}</p>}
    </div>
  )
}

export default Upload