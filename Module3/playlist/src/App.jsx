// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css';
import SongItem from './components/SongItem';


function App() {
  // const [count, setCount] = useState(0)

  const data = [
    {
      id : '1',
      title : '🎵 Tum Hi Ho',
      artist : 'Arijit Singh',
      image : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVSLa9VJrS6vBba2vdZSQeUxxutyG6vhqm7jUHY6xdew&s'
    },
    {
      id : '2',
      title : '🎵 Chaleya',
      artist : 'Arijit Singh & Shilpa Rao',
      image : 'https://images.news18.com/ibnlive/uploads/2025/05/Shilpa-Rao-Arijit-Singh-Exclusive-2025-05-8aee0fe15dc80018511f0af36bf699d2.jpg'
    },
    {
      id : '3',
      title : '🎵 Kesariya',
      artist : 'Arijit Singh',
      image : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVSLa9VJrS6vBba2vdZSQeUxxutyG6vhqm7jUHY6xdew&s'
    },
    {
      id : '4',
      title : '🎵 Apna Bana Le',
      artist : 'Arijit Singh',
      image : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVSLa9VJrS6vBba2vdZSQeUxxutyG6vhqm7jUHY6xdew&s'
    },
    {
      id : '5',
      title : '🎵 Raataan Lambiyan',
      artist : 'Jubin Nautiyal & Asees Kaur',
      image : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu7RUh2QMHv0ASWirZca9N2wlhOsChkd7QJGlSFi59tl3vMeWpCzvjYyTX&s=10'
    },
    {
      id : '6',
      title : '🎵 Badtameez Dil',
      artist : 'Benny Dayal',
      image : 'https://m.media-amazon.com/images/M/MV5BYTJjZWEwZDctNmJkNC00Y2IxLWI4NzAtYThiODQ5MzYyNDI1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'
    },
    {
      id : '7',
      title : '🎵 Chaiyya Chaiyya',
      artist : 'Sukhwinder Singh & Sapna Awasthi',
      image : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5t6n0Sd5SF4WvFsmvSDQjPvG6cyuB9-ERZJAAAvl_Qw&s=10'
    },
  ]

  return (
    <>
      <h2>My Music Playlist</h2>
      {data.map((song)=>{
       <SongItem 
       title ={song.title} 
        artist={song.artist}
        id={song.id}
        image={song.image}
        />
      
      })}
    </>
  )
}

export default App
