import ProductsList from "./ProductsLIst";
import ReactPaginate from "react-paginate";
import { useState } from "react";

const Pagination = ({itemsPerPage, productsItems, status}) => {

    const [itemOffset, setItemOffset] = useState(0);
    const endItemOffest = itemOffset + itemsPerPage
    const currentItems = productsItems.slice(itemOffset, endItemOffest);
    const pageCount = Math.ceil(productsItems.length / itemsPerPage);

    const handlePageClick = (event) =>{
        const newOffset = (event.selected * itemsPerPage) 
        setItemOffset(newOffset)
    }

    return(
        <>
            <ProductsList currentItems={currentItems} status={status}/>
            <ReactPaginate
                containerClassName = "flex justify-center items-center my-8"
                pageClassName = " w-10 h-10 border border-solid border-lightgrey flex justify-center items-center rounded-md mr-2"
                activeClassName = "bg-blue-500 hover:bg-blue-600"
                breakLabel="..."
                nextLabel={null}
                onPageChange={handlePageClick}
                pageRangeDisplayed={5}
                pageCount={pageCount}
                previousLabel={null}
            />
        </>
    )
}

export default Pagination