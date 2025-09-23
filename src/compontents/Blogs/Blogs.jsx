import React, { useEffect, useState } from 'react';
import Blog from '../Blog/Blog';

const Blogs = ({handleAddBookmark}) => {

    const [blogs, setBlogs] = useState([]);
    useEffect(() => {
        fetch('fakeData.json')
            .then(res => res.json())
            .then(data => setBlogs(data))
    }, [])

    return (
        <div className='w-2/3'>
            <h3 className='text-3xl font-bold'>All blog :{blogs.length}</h3>
            {
                blogs.map(blog => <Blog
                    key={blog.id}
                    blog={blog}
                    handleAddBookmark={handleAddBookmark}
                ></Blog>)
            }
        </div>
    );
};

export default Blogs;