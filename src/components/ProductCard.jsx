import CustomNumeralNumericFormat from "./NumFormatToFA";
import { useNavigate } from "react-router-dom";


const ProductCard = (product) =>{

  const Navigate = useNavigate()

  const showSinglePage = (e) =>{
      Navigate(`/productpage/${e.target.id}`)
      
    }

    return(
        <div className="mx-auto max-w-44 sm:max-w-sm rounded overflow-hidden shadow-lg m-3">
            <img className="w-full max-w-64" src={`http://localhost:9000/images/${product.product.image}`} alt="Sunset in the mountains" />
                <div className="px-6 py-4">
                    <h4 className="font-bold text-xl mb-2">{product.product.name}</h4>
                    <p className="text-gray-700 text-base">
                        {`نویسنده: ${product.product.author}`}
                    </p>
                    <div className="flex justify-between px-6 pt-4 pb-2">
                        <button id={product.product.id} onClick={(e) => showSinglePage(e)} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                            خرید
                        </button>
                        <CustomNumeralNumericFormat value={product.product.price} allowLeadingZeros thousandSeparator="," />
                    </div>
                </div>
        </div>
    )
}


export default ProductCard