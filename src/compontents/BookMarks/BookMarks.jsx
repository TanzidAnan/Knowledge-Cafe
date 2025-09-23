import BookMark from "../BookMark/BookMark";

const BookMarks = ({bookmark}) => {
    return (
        <div className="w-1/3 bg-emerald-800">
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