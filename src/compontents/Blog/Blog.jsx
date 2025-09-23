import PropTypes from 'prop-types';


const Blog = ({ blog }) => {
    console.log(blog);
    const { title, cover_image, author, img, time, hashtags, reading_time } = blog
    return (
        <div>
            <img className='h-[70vh] w-full' src={cover_image} alt={`cover picture of the title ${title}`} />
            <div className='flex justify-between'>
                <div className='flex '>
                    <img className='w-14 rounded-full' src={img} alt="" />
                    <div className='ml-3'>
                        <h4 className='text-lg'>{author}</h4>
                        <p>{time} Menatis</p>
                    </div>
                </div>
                <div>
                    <h4><span>{reading_time}</span>min read</h4>
                </div>
            </div>
            <h2 className='text-4xl'>{title}</h2>
            <p>
                {
                    hashtags.map(hash => <span><a href="">{hash}</a></span>)
                }
            </p>
        </div>
    );
};

Blog.propTypes = {
    blog: PropTypes.object.isRequired
}

export default Blog;