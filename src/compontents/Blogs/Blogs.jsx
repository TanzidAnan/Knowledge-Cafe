import React, { useEffect, useState } from 'react';

const Blogs = () => {

    const [blogs,setBlogs] =useState([]);
    useEffect(() =>{
        fetch('fakeData.json')
        .then(res =>res.json())
        .then(data =>setBlogs(data))
    },[])

    return (
        <div>
            <h3 className='text-3xl font-bold'>All blog :{blogs.length}</h3>
        </div>
    );
};

export default Blogs;