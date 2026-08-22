import React from 'react';

import './Playlist.css'

import TrackList from '../TrackList/TrackList'

function Playlist() {
    return(
        <div className='Playlist'>
            <input />
            <TrackList />
            <button className='PlaylistButton'>
                SAVE TO SPOTIFY
            </button>
        </div>
    );
};

export default Playlist;