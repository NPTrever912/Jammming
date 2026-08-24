import React, { useState } from 'react';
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
    const [playlistTracks, setPlaylistTracks] = useState([{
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

    return(
        <div>
            <h1><span className='highlight'>Jam</span>mming</h1>
            <div className='App'>
                <SearchBar />
                <div className='App-interface'>
                    <SearchResults searchResults={searchResults} />
                    <Playlist 
                      playlistName={playlistName}
                      playlistTracks={playlistTracks}
                    />
                </div>
            </div>
        </div>
    );
};

export default App;