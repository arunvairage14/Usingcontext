import { useContext } from "react";
import { SubjectContext } from "./ContextData";

function Subjec(){
    const subject=useContext(SubjectContext)
    return(
        <div style={{backgroundColor:"red"}}>
<h2>Subject is: {subject}</h2>

        </div>
    )

}
export default Subjec;