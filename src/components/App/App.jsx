import React, { useCallback, useState } from 'react';
import "./App.css";

import Playlist from '../Playlist/Playlist';
import SearchBar from '../SearchBar/SearchBar';
import SearchResults from '../SearchResults/SearchResults';  

function App() {
    const [searchResults, setSearchResults] = useState([{
        name: 'Doing the Unstuck',
        artist: 'The Cure',
        album: 'Wish',
        id: 1,
    },
    {
        name: 'Ants Marching',
        artist: 'Dave Matthews Band',
        album: 'Under the Table and Dreaming',
        id: 2,
    },
    {
        name: 'Love & Hate',
        artist: 'Michael Kiwanuka',
        album: 'Love & Hate',
        id: 3,
    }]);
    const [playlistName, setPlaylistName] = useState("New Playlist");
    const [playlistTracks, setPlaylistTracks] = useState([]);

    const addTrack = useCallback((track) => {
        if (playlistTracks.some((savedTrack) => savedTrack.id === track.id)) {
            return;
        }
        setPlaylistTracks((prevTracks) => [...prevTracks, track]);
      },
      [playlistTracks]
    );

    const removeTrack = useCallback((track) => {
        setPlaylistTracks((prevTracks) => 
          prevTracks.filter((currentTrack) => currentTrack.id !== track.id)
        );
    }, []);

    const updatePlaylistName = useCallback((name) => {
        setPlaylistName(name);
    }, []);

    return(
        <div>
            <h1><span className='highlight'>Jam</span>mming</h1>
            <div className='App'>
                <SearchBar />
                <div className='App-interface'>
                    <SearchResults searchResults={searchResults} onAdd={addTrack} />
                    <Playlist 
                      playlistName={playlistName}
                      playlistTracks={playlistTracks}
                      onNameChange ={updatePlaylistName}
                      onRemove={removeTrack}
                    />
                </div>
            </div>
        </div>
    );
};

export default App;