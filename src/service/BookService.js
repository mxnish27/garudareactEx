import axios from "axios";
import { useNavigate } from "react-router-dom";

const BOOK_URI = "http://localhost:8283/library/book";
const USER_URI = "http://localhost:8283/library/user";

function BookService() {
    const navigate = useNavigate();
    const getBooks = () => {
        return axios.get(BOOK_URI);
    };
    const addBook = (book) => {
        return axios.post(BOOK_URI,book);
    };
    const delBook = (id) => {
        return axios.delete(BOOK_URI+`${id}`);
    }
    const getBookById = (id) => {
        return axios.get(BOOK_URI+`/byid/${id}`);
    }
    const editBook = (book) => {
        return axios.put(BOOK_URI,book);
    }
    const loginValidate = async (login) => {
         return await axios.post(USER_URI+"/validate",login);
    }
    return Object.freeze({getBooks, addBook, delBook,getBookById, editBook, loginValidate});
}

export default BookService;
