import Creationcomponent from "./concepts/creationComponent/Creationcomponent"
import JsxExpression from "./concepts/jsxexpression/JsxExpression"
import TernaryRender from "./concepts/conditionalrendering/TernaryRender"
import Propshome from "./concepts/props/Propshome"
import Iconimplementation from "./concepts/iconsimplementaion/iconimplementation"
import { SiSpacex } from "react-icons/si";
import { BiAccessibility } from "react-icons/bi"
import HooksHome from "./concepts/Hooks/HooksHome"
import UseStateHook from "./concepts/Hooks/usestatehook/UseStateHook"
import Loading from "./concepts/react-loading-indicators/Loading"
import LoadingOnly from "./concepts/react-loading-indicators/Loading"
import Card from "./concepts/Hooks/usestatehook/useStatehooktask/UseStatetask3"
import UseStateTask3 from "./concepts/Hooks/usestatehook/useStatehooktask/UseStatetask3"
import Defaultprops from "./concepts/props/Defaultprops/Defaultprops"
import Reactfragments from "./concepts/fragments/Reactfragments"
import Listandkeys from "./concepts/listandkeys/Listandkeys"
import Formhandling from "./concepts/formhandling/Formhandling"
import { ToastContainer } from "react-toastify"
import Axios from "./concepts/Axiosconcept/Axios"
import Tailwindcss from "./concepts/Tailwind/Tailwindcss"
import Routerlayout from "./concepts/reactrouting/Routerlayout"
import Propsdrilling from "./concepts/propsdrilling/Propsdrilling"
import Contextapi from "./concepts/contextapi/Contextapi"
import HOC from "./concepts/HOC/HOC.JSX"
import Hoc from "./concepts/HOC/HOC.JSX"
import Reactoptimization from "./concepts/reactoptimization/Reactoptimization"




const App=()=>{
    return(
        <div className="app">
            {/* <Creationcomponent/> */}
            {/* <TernaryRender/> */}
            {/* <JsxExpression/> */}
            {/* <Propshome/> */}
            {/* <Iconimplementation/> */}
            <HooksHome/>
            {/* <UseStateHook/> */}

            {/* <LoadingOnly/> */}

            {/* <Card/> */}
            {/* <UseStateTask3/> */}

            {/* <Defaultprops/> */}

            {/* <Reactfragments/> */}

            {/* <Listandkeys/> */}

            {/* <Formhandling/> */}
            <ToastContainer />
            {/* <Axios/> */}
            {/* <Tailwindcss/> */}
            {/* <Routerlayout/> */}
            {/* <Propsdrilling/> */}
            {/* <Contextapi/> */}
            {/* <Hoc/> */}
            {/* <Reactoptimization/> */}


        </div>
    )
}
export default App