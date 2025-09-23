import React from 'react';

const BookMark = ({book}) => {
    const {title} =book
    return (
        <div className='rounded-2xl bg-black py-5 my-2.5 px-2.5'>
            <h1 className='text-2xl font-extrabold'>{title}</h1>
        </div>
    );
};

export default BookMark;