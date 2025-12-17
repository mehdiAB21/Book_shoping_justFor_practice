import Navbar from "../components/Navbar"
import { Outlet } from "react-router-dom"
import { Helmet } from "react-helmet"
const MainLayout = () =>{
    return(
        <>
            <Helmet>
                <title>فروشگاه کتاب</title>
            </Helmet>
            <Navbar />
            <Outlet />
        </>
    )

}


export default MainLayout