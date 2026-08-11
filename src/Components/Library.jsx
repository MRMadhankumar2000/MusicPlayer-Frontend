import axios from 'axios'
import {Play, Trash2} from 'lucide-react'
import './MusicPlayer.css'
const API_BASE_URL = 'https://musicplayer-sf6s.onrender.com';

const Library = ({songs = [], onSelectSong, onDeleteSong}) => {

    const handleDelete = async (id, e) => {
        e.stopPropagation() // Prevent Play song while delete
        if(!window.confirm('Are you sure you want to delete this Song')) return

        try{
            await axios.delete(`${API_BASE_URL}/api/songs/${id}`)
            onDeleteSong(id)
        }catch(err){
            alert('Failed to Delete this Song')
            console.error(err)
        }
    } 


  return (
    <div className='library-container'>
        <h2>🎶 Music Library</h2>

        {songs.length === 0 ? (
        <p className='no-songs'>No Song's available. Upload some Songs!</p>
        ) : (
        <ul className='song-list'>
            {songs.map((song, index) => (
                <li className='song-item'>
                    <div key={song._id || index} className='song-info'>
                        <strong>{song.title}</strong>
                        <p>{song.artist}</p>
                    </div>
                    <div className='song-actions'>
                        <button className='btn-play' onClick={()=> onSelectSong(song)}>
                            <Play size={14} /> Play
                        </button>

                        <button className='btn-delete' onClick={(e)=>handleDelete(song._id, e)}>
                            <Trash2 size={16} />
                        </button>
                    </div>
                </li>
            ))}
        </ul>
        )}
    </div>
  )
}

export default Library