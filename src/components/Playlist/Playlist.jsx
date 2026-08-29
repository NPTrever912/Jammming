import React from 'react';

import './Playlist.css'

import TrackList from '../TrackList/TrackList'

function Playlist(props) {
    return(
        <div className='Playlist'>
            <input defaultValue={props.playlistName} />
            <TrackList 
              tracks={props.playlistTracks}
              isRemoval={true}
              onRemove={props.onRemove}
            />
            <button className='PlaylistButton'>
                SAVE TO SPOTIFY
            </button>
        </div>
    );
};

export default Playlist;