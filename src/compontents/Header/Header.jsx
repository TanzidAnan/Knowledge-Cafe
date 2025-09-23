import React from 'react';

const Header = () => {
    return (
        <div className='flex justify-between mt-9'>
            <h2 className='text-2xl font-bold'>Knowledge Cafe</h2>
            <img className='w-14 rounded-full' src="https://randomuser.me/api/portraits/men/77.jpg" alt="" />
        </div>
    );
};

export default Header;