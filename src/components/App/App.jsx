import React from 'react';
import "./App.css";

import Playlist from '../Playlist/Playlist';
import SearchBar from '../SearchBar/SearchBar';
import SearchResults from '../SearchResults/SearchResults';  

function App() {
    return(
        <div>
            <h1>Jammming</h1>
            <div className='App'>
                <SearchBar />
                <div className='App-interface'>
                    <SearchResults />
                    <Playlist />
                </div>
            </div>
        </div>
    );
};

export default App;