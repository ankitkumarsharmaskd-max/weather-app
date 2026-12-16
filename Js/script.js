async function check(){

    // alert("hello");

let a= document.getElementById("cityname").value;



const key='d843d24f0c60888c0d17b2dc4f5d40bd';
 const url =`https://api.openweathermap.org/data/2.5/weather?q=${a}&appid=${key}&units=metric`;

const response= await fetch(url);
const data= await response.json(); 



document.querySelector("h1").innerHTML=data.name;
document.querySelector("h2").innerHTML= "Temp: " + data.main.temp +"°C";
document.querySelector("#humi").innerHTML= "Humidity: " + data.main.humidity +"%";
document.querySelector("#pressure").innerHTML= "pressure: " + data.main.pressure +"atm";
document.querySelector("#windspeed").innerHTML= "Wind Speed: " + data.wind.speed +"km/h";


document.getElementById("cityname").value = "";


}

