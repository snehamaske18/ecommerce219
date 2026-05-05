import { createContext } from "react";

 export let NameContext=createContext();


function NameProvider(props){

    let name="Virat"

    return (

        <NameContext.Provider  value={name}>

            {props.children}
        </NameContext.Provider>
    )

}

export default NameProvider;