import { useDispatch, useSelector } from "react-redux"
import CustomNumeralNumericFormat from "./NumFormatToFA"
import emptyImg from "../assets/empty-cart.svg"
import { addToCart, deletedOfCart } from "../slice/cartSlice"
const CartPage = () =>{

    const cartItems = useSelector(state => state.cartItems.products)
    const Dispatch = useDispatch()
    let content;
    let totalPrice = 0;
    let totalQty = 0;
    
    cartItems.forEach(book => {
        totalPrice += book.price * book.qty
        totalQty += book.qty
    }) 

    const increasehandle = (e) =>{
        const initialBook = cartItems.find(book => book.id === e.target.id) 
        Dispatch(addToCart(initialBook))
        
    }

    const decreasehandle = (e) =>{
        const initialBook = cartItems.find(book => book.id === e.target.id) 
        Dispatch(deletedOfCart(initialBook))
    }


    if(cartItems.length === 0){
        content = 
            <div className="w-[100%] text-center">
                <img className="mx-auto" src={emptyImg} />
                <h3>سبد خرید خالی است</h3>
            </div>
    }else{
        content =
            cartItems.map(book =>{
                return(
                    <tr className="flex text-lg gap-10 mt-6">
                        <td className="p-3 min-w-[100px]">{book.name}</td>
                        <td className="p-3 min-w-[100px]">{book.qty}</td>
                        <td className="p-3 min-w-[100px]">
                            <CustomNumeralNumericFormat value={book.price * book.qty} thousandSeparator="," />
                        </td>
                        <td className="inline-flex justify-center">
                            <button id={book.id} onClick={e => increasehandle(e)} class="bg-lime-400 hover:bg-lime-500 text-gray-800 font-bold py-2 px-4 rounded-r">
                                +
                            </button>
                            <button id={book.id} onClick={e => decreasehandle(e)} class="bg-red-400 hover:bg-red-500 text-gray-800 font-bold py-2 px-4 rounded-l">
                                -
                            </button>
                        </td>
                    </tr>
                )
            })
        }

    return(
        <>
            <div className="max-w-[600px] mx-auto mt-10">
                <h4 className="text-2xl">سبد خرید:</h4>
                <div>
                    <table className="mx-auto mt-14">
                        <thead>
                            <tr className="flex text-xl gap-10 bg-slate-300">
                                <td className="p-3">نام کتاب</td>
                                <td className="p-3">تعداد</td>
                                <td className="p-3">قیمت</td>
                                <td className="p-3"></td>
                            </tr>
                        </thead>
                        {
                            content
                        }
                    </table>
                </div>
            </div>
            <div className="flex justify-center gap-10 mt-24 border ">
                <div>{`قیمت: `}<CustomNumeralNumericFormat value={totalPrice} thousandSeparator="," /></div>
                <div>تعداد محصول: <CustomNumeralNumericFormat value={totalQty}  /></div>
                <div>
                    <button class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        خرید
                    </button>
                </div>
            </div>
        </>
    )
}


export default CartPage