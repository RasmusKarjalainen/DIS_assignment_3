import tuh from './tuh.avif';
import './App.css';
import TestComponent from "./components/testComponent";
import {useEffect, useState} from "react";
import Axios from "axios";
import SelectDatabase from "./components/selectDatabase";

function App() {
  const [showData, setShowData] = useState(undefined);
  const [users, setUsers] = useState(undefined);
  const [genres, setGenres] = useState(undefined);
  const [artists, setArtists] = useState(undefined);
  const [songs, setSongs] = useState(undefined);
  const [albums, setAlbums] = useState(undefined);
  const [selectedDatabase, setSelectedDatabase] = useState('Europe');

  useEffect(() => {
    Axios.get(`http://localhost:5000/get${selectedDatabase}Db`).then(res => {
      setShowData(res.data);
      setUsers(res.data.users);
      setGenres(res.data.genres);
      setArtists(res.data.artists);
      setSongs(res.data.songs);
      setAlbums(res.data.albums);
    });
  },[selectedDatabase])
  return (
    <div className="App">
      <header className="App-header">
        <img src={tuh} className="App-logo" alt="logo" />

        <SelectDatabase value={selectedDatabase} setSelectedDatabase={setSelectedDatabase} />
        {showData && <TestComponent data={albums} dataType='album' selectedDatabase={selectedDatabase} />}
        {showData && <TestComponent data={users} dataType='user' selectedDatabase={selectedDatabase}/>}
        {showData && <TestComponent data={songs} dataType='song' selectedDatabase={selectedDatabase}/>}
        {showData && <TestComponent data={artists} dataType='artist' selectedDatabase={selectedDatabase}/>}
        {showData && <TestComponent data={genres} dataType='genre' selectedDatabase={selectedDatabase}/>}
      </header>
    </div>
  );
}

export default App;
