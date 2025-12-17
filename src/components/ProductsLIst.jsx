import { useSelector } from "react-redux"
import PendingCard from "./pendingCard"
import ProductCard from "./ProductCard"
const ProductsList = ({currentItems, status}) =>{
    let content;

    if(status === "pending"){
        content = <PendingCard/>
    }else if(status === "success")
        content = 
        <div className="grid md:grid-cols-2 lg:grid-cols-3 mt-10">
            {
                currentItems.map(product => <ProductCard  product={product}/>)
            }
        </div>
    return(
        <div>
            {
                content
            }                                                                                                         
        </div>
    )
}


export default ProductsList