import BookMark from "../BookMark/BookMark";

const BookMarks = ({bookmark,readingTime}) => {
    return (
        <div className="w-1/3 bg-emerald-800">
            <div className="flex justify-center text-2xl  font-bold py-3 bg-amber-400 ">
                <h3>Reading time :{readingTime}</h3>
            </div>
            <h2 className="text-2xl font-bold ">Books Mark: {bookmark.length}</h2>
            <div className="px-3">
                {
                bookmark.map(book =><BookMark book={book}></BookMark>)
            }
            </div>
        </div> 
    );
};

export default BookMarks;