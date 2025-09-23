
import './App.css'
import Blogs from './compontents/Blogs/Blogs'
import BookMarks from './compontents/BookMarks/BookMarks'
import Header from './compontents/Header/Header'

function App() {

  return (
    <>
      <div className='w-10/12 mx-auto'>
        <Header></Header>
        <div className='md:flex '>
          <Blogs></Blogs>
          <BookMarks></BookMarks>
        </div>
      </div>






    </>
  )
}

export default App
