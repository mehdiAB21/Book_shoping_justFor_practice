import { useParams } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import CustomNumeralNumericFormat from "./NumFormatToFA"
import { addToCart } from "../slice/cartSlice"
const SingleProductPage = () =>{
    
    const Dispatch = useDispatch()
    const {bookId} = useParams()
    const books = useSelector(state => state.books.books)

    const initialBook = books.find(book => book.id === bookId) 

    const buyProducthandle = () =>{
        Dispatch(addToCart(initialBook))

    }

    return(
        <>
            <div className=" md:flex mx-auto w-[90%]">
                <img src={`http://localhost:9000/images/${initialBook.image}`} className="max-w-[400px] md:shrink-0" />
                <div className="md:mx-10 grid ">
                    <h4 className="text-3xl self-center">{initialBook.name}</h4>
                    <div>
                        <h6 className="mt-6">{`نویسنده: ${initialBook.author}`}</h6>
                        <p className="mt-5  ">{initialBook.info}</p>
                    </div>
                    <button type="button" onClick={() => buyProducthandle()} class="mt-14 justify-self-end self-end bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">خرید محصول</button>
                </div>
            </div>
            <div className="my-10 w-[90%] mx-auto">
                <h6>مقدمه کتاب:</h6>
                <p>{initialBook.info}</p>
            </div>
            <div className="w-[90%] mx-auto my-10">
                <h6 className="">مشخصات کتاب:</h6>
                <ul className="grid divide-y divide-slate-700 max-w-[500px] gap-5 p-5">
                    <li>نام کتاب: {initialBook.name}</li>
                    <li>نویسنده: {initialBook.author}</li>
                    <li>ناشر: --</li>
                    <li>مترجم: --</li>
                    <li>تعداد صفحات: --</li>
                    <li>سایز: -- </li>
                    <li>قیمت: <CustomNumeralNumericFormat value={initialBook.price} thousandSeparator=","/> </li>
                </ul>
            </div>
        </>
    )
}


export default SingleProductPage