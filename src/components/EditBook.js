import React, { useEffect, useState } from 'react'
import BookService from '../service/BookService';
import { useNavigate, useParams } from 'react-router-dom';

function EditBook() {  
    const service = BookService();
    const [book, setBook] = useState({});
    const navigate = useNavigate();
    const {id} = useParams();

    useEffect(()=>{
        service.getBookById(id).then((response)=>{
            setBook(response.data);
        })
    },[]);

     const changeData = (obj) => {
        setBook({...book, [obj.target.name] : obj.target.value});
    }

    const submitData = (event) => {
        event.preventDefault();
         service.editBook(book);
         navigate('/getallbooks')
    }

  return (  
    <div className="align-items-center container">
        <h1>Edit Book</h1> 
        <form>
            <div className="form-group justify-content-center">
            <label>Enter Book ID</label>
            <input  type='text' name='bookId' value={book.bookId}  
                    onChange={changeData} className='form-control' readOnly/>
             <label>Enter Book Title</label>
            <input  type='text' name='title' value={book.title}  
                    onChange={changeData} className='form-control'/>
             <label>Enter Book Author</label>
            <input  type='text' name='author' value={book.author}  
                    onChange={changeData} className='form-control'/>
             <label>Enter Publications</label>
            <input  type='text' name='publisher' value={book.publisher}  
                    onChange={changeData} className='form-control'/>
             <label>Enter Book Price</label>
            <input  type='text' name='price' value={book.price}  
                    onChange={changeData} className='form-control'/>

            <button className="ui button medium green" onClick={submitData}>Edit </button>
            
            </div>
        </form>
  </div>
  )
}
;
export default EditBook;