import HeroSection from "../components/HeroSection";
import Services from "../components/Services";
import Trusted from "../components/Trusted";

function Home(){

    return(
        <div>
            <h1>Home page it is</h1>
            <HeroSection title="Rohit Store"/>
            <Services/>
            <Trusted/>
        </div>
    )
}

export default Home;