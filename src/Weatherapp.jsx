import Searchbox from "./Searchbox";
import Infobox from "./Infobox";
import { useState } from "react";


export default function Weatherapp(){
    let [weatherinfo, setweatherinfo] = useState({
            city:"Delhi",
            feelslike: 25,
            grndlevel: 127,
            humidity: 65,
            pressure:   25,
            sealevel: 124,
            temp: 26,
            temp_max: 26,
            temp_min: 26,
            description:"Haze"
    })

    let updateinfo = (result)=>{
        setweatherinfo(result)
    }






    return(
        <>
        <h1>Weather App</h1>
        <Searchbox updateinfo={updateinfo}/>
        <Infobox weatherdta={weatherinfo}/>
        </>
    )
}