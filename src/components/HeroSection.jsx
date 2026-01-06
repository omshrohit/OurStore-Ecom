import { useNavigate } from "react-router-dom";
import Button from "./Button";


function HeroSection({title}){
    const navigate = useNavigate()
    return(
        <div className="max-w-[1170px] mx-auto my-[20px]">
            <div className="grid md:grid-cols-2 gap-[20px] p-[20px] md:p:0">
                <div  className="font-serif  my-auto ">
                    <p className="test-base md:text-lg font-sans text-slate-600 leading-relaxed max-w-prose">Well Come To</p>
                    <h1 className="font-bold font-sans  text-[40px] ">{title}</h1>
                    <p className="text-base md:text-lg my-1 text-slate-600 leading-relaxed font-sans max-w-prose">
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Tempora, inventore amet maxime 
                        laboriosam ullam ad incidunt voluptas quasi temporibus suscipit!
                    </p>
                    <Button  text="Shop Now" varient="primary" onClick={()=>navigate("/products")}/>
                </div>
                <div>
                    <figure>
                        <img className="w-[100%] rounded-[20px_40px]" src="images/hero.jpg" alt="" />
                    </figure>
                </div>
            </div>
        </div>
    )
}

export default HeroSection;