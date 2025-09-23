import PropTypes from 'prop-types';
import { FaRegBookmark } from "react-icons/fa";

const Blog = ({ blog,handleAddBookmark,handleMarkAsRead }) => {
    console.log(blog);
    const { title, cover_image, author, img, time, hashtags, reading_time } = blog
    return (
        <div className='mb-20 '>
            <img className='h-[70vh] w-full rounded mb-8' src={cover_image} alt={`cover picture of the title ${title}`} />
            <div className='flex justify-between mb-8'>
                <div className='flex '>
                    <img className='w-14 rounded-full' src={img} alt="" />
                    <div className='ml-3'>
                        <h4 className='text-lg'>{author}</h4>
                        <p>{time} minutes</p>
                    </div>
                </div>
                <div className='flex items-center justify-center gap-3'>
                    <h4><span>{reading_time}</span>min read</h4>
                    <button onClick={() =>handleAddBookmark(blog)} className='text-2xl text-red-600'><FaRegBookmark /></button>
                </div>
            </div>
            <h2 className='text-4xl'>{title}</h2>
            <p>
                {
                    hashtags.map(hash => <span><a href=""> {hash}</a></span>)
                }
            </p>
            <p onClick={() =>handleMarkAsRead(time)} className='text-pink-500 text-xl underline'>Mark As Read</p>
        </div>
    );
};

Blog.propTypes = {
    blog: PropTypes.object.isRequired,
    handleAddBookmark:PropTypes.func.isRequired
}

export default Blog;