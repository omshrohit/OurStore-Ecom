import HeroSection from "../components/HeroSection";
import Services from "../components/Services";
import Truested from "../components/Truested";

function Home(){

    return(
        <div>
            <h1>Home page it is</h1>
            <HeroSection title="Rohit Store"/>
            {/* <Services/> */}
            <Truested/>
        </div>
    )
}

export default Home;