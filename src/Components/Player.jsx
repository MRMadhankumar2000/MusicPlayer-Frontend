import React from 'react'
import './MusicPlayer.css'

const Player = ({currentSong, onNextSong}) => {

    if(!currentSong) return null

    const audioUrl = `https://musicplayer-sf6s.onrender.com${currentSong.filepath}`;

  return (
    <div className='player-bar'>
        <div className="player-container">
            <div className="player-info">
                <h4 className="player-title">Now Playing : {currentSong.title} </h4>
                <p className='player-artist'> {currentSong.artist} </p>
            </div>

            <div className="player-controler">
                <audio src={audioUrl} 
                key={currentSong._id} controls 
                autoPlay onEnded={onNextSong}></audio>
            </div>
        </div>
    </div>
  )
}

export default Player
