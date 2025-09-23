
import { useState } from 'react'
import './App.css'
import Blogs from './compontents/Blogs/Blogs'
import BookMarks from './compontents/BookMarks/BookMarks'
import Header from './compontents/Header/Header'

function App() {
  const [bookmark,setBookmark] =useState([]);
  
  const handleAddBookmark =(blog) =>{
    console.log(blog)
  }

  return (
    <>
      <div className='w-10/12 mx-auto'>
        <Header></Header>
        <div className='md:flex '>
          <Blogs handleAddBookmark={handleAddBookmark}></Blogs>
          <BookMarks></BookMarks>
        </div>
      </div>






    </>
  )
}

export default App
