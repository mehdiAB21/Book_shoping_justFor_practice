import { useSelector } from "react-redux"
import Slider from "./components/Slider"
import Pagination from "./components/Pagination"
import { useGetBooksQuery } from "./api/api";
function App() {

  let status = null;
  const {data: products = [], isFetching, isSuccess } = useGetBooksQuery()
  
  if(isFetching){
    status = "pending"
  }else if(isSuccess){
    status = "success"
  }else{
    status = "rejected"
  }

  return (
    <>
      <Slider />
      <Pagination itemsPerPage={6} productsItems={products} status={status}/>
    </>
  )
}

export default App
