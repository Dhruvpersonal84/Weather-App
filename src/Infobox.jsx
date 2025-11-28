import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './Weatherinfo.css'





export default function Infobox({weatherdta}){
    return(
        <div className='infobox'>
            <div className='cardcontainer'>
                <Card sx={{ maxWidth: 345 }}>
                <CardMedia sx={{ height: 140 }} image="https://scx2.b-cdn.net/gfx/news/hires/2019/airqualitysi.jpg" title="image"/>
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                        {weatherdta.city}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        <span>Temperature: {weatherdta.temp}</span>
                        <br/>
                        <br></br>
                        <span>Humidity: {weatherdta.humidity} </span>
                        <br/>
                        <br></br>
                        <span>Min Temp: {weatherdta.temp_min} </span>
                        <br/>
                        <br></br>
                        <span>Max Temp: {weatherdta.temp_max} </span>
                    </Typography>
                </CardContent>
                </Card>
            </div>
        </div>
    )
}