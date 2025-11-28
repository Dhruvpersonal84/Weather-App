import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import { useState } from 'react';



export default function Searchbox({updateinfo}){
    //let URL = "https://api.openweathermap.org/data/2.5/weather";
    let API_key = "67b53c886a390ec81355d1ab7ea14dca";

    let getweatherinfo = async() =>{
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_key}`)
        let data = await response.json();
        let resdata = {
            city: data.name,
            feelslike: data.main.feels_like,
            grndlevel: data.main.grnd_level,
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            sealevel: data.main.sea_level,
            temp: data.main.temp,
            temp_max: data.main.temp_max,
            temp_min: data.main.temp_min,
            weather: data.weather[0].description
        }
        console.log(resdata);
        return resdata;
    }





    let [city,setcity] = useState("")
    let input = (event) =>{
        setcity(event.target.value)
    }




    let showresult = async(event) =>{
        event.preventDefault()
        console.log(city)
        setcity("")
        let newdata = await getweatherinfo();
        updateinfo(newdata)

    }





    return(
        <>    
        <div className="search">
            <form onSubmit={showresult}>
                <TextField required id="City" label="Search city" variant="outlined" value={city} onChange={input}/>
                <br></br>
                <br></br>
                <Button variant="outlined" type='submit'>Submit</Button>
            </form>
        </div>
        </>
    )
}