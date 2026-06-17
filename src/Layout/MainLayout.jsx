import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { AppROuter } from "../RouterDom/AppROuter";

export const MainLayout=()=>{
    return(
        <>
        <Header/>
        <AppROuter/>
        <Footer/>
        </>
    )
}