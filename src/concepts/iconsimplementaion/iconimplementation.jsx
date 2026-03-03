import { SiSpacex } from "react-icons/si";
import { BiAccessibility } from "react-icons/bi";

import FAMILY from "../../assets/family.jpg"
const Iconimplementation=()=>{
    return (
            <div>
                <h1>
                    <SiSpacex fill="red" size={100} />
                    <BiAccessibility size={100} color="green" />
                </h1>
                <img src={FAMILY} alt="" />
            </div>
    )
}
export default Iconimplementation