
import { useState } from 'react'
import './App.css'
import Blogs from './compontents/Blogs/Blogs'
import BookMarks from './compontents/BookMarks/BookMarks'
import Header from './compontents/Header/Header'

function App() {
  const [bookmark,setBookmark] =useState([]);
  const [readingTime,setReadingTime] =useState(0)
  
  const handleAddBookmark =(blog) =>{
    const newBookMark =[...bookmark,blog];
    setBookmark(newBookMark)
  }

  const handleMarkAsRead=(time) =>{
    console.log(time);
    const newReadingTime =readingTime+time;
    setReadingTime(newReadingTime)
  }

  return (
    <>
      <div className='w-10/12 mx-auto'>
        <Header></Header>
        <div className='md:flex gap-10'>
          <Blogs handleAddBookmark={handleAddBookmark} handleMarkAsRead={handleMarkAsRead}></Blogs>
          <BookMarks bookmark={bookmark} readingTime={readingTime}></BookMarks>
        </div>
      </div>






    </>
  )
}

export default App
