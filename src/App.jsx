
import { useState } from 'react'
import './App.css'
import Blogs from './compontents/Blogs/Blogs'
import BookMarks from './compontents/BookMarks/BookMarks'
import Header from './compontents/Header/Header'

function App() {
  const [bookmark,setBookmark] =useState([]);
  
  const handleAddBookmark =(blog) =>{
    const newBookMark =[...bookmark,blog];
    setBookmark(newBookMark)
  }

  return (
    <>
      <div className='w-10/12 mx-auto'>
        <Header></Header>
        <div className='md:flex gap-10'>
          <Blogs handleAddBookmark={handleAddBookmark}></Blogs>
          <BookMarks bookmark={bookmark}></BookMarks>
        </div>
      </div>






    </>
  )
}

export default App
