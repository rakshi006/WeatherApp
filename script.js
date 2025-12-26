const apiKey="b8ff320ae4b37d81fa6b42b0b965e2ce";

let city=document.querySelector(".cityInput");

let card=document.querySelector(".card");

console.log(city.value);

document.querySelector(".weatherForm").addEventListener("submit", async event=>{

    try{
        event.preventDefault();
        let cityvalue=city.value;

        const fetching=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityvalue}&appid=${apiKey}`);
        if(!fetching.ok){
            throw new Error("Invalid Input");
        }
        const data= await fetching.json();
        displayInfo(data);
        console.log(data);
    }
    catch(error){
        console.error(error);
        displayError(error);
    }

})


function displayInfo(data){
    card.textContent="";
    const{name ,main:{temp:temperature,humidity:humidity},weather:[{description,id}]}=data;

    let h1=document.createElement("h1");
    h1.textContent=name;
    h1.classList.add("cityName");
    card.appendChild(h1);

    let temp=document.createElement("p");
    temp.innerHTML=(temperature-273).toFixed(1)+"&deg;c";
    temp.classList.add("temperature");
    card.appendChild(temp);

    let humid=document.createElement("p");
    humid.textContent=`Humidity:${humidity}%`;
    humid.classList.add("humidity");
    card.appendChild(humid);

    let desc=document.createElement("p");
    desc.textContent=description;
    desc.classList.add("descDisplay");
    card.appendChild(desc);

    let emoji=document.createElement("p");
    emoji.textContent=emojio(id);
    emoji.classList.add("emoji");
    card.appendChild(emoji);
    card.style.display="block";

}

function emojio(id){
    switch(true){
        case(id>=200&&id<300):return "⛈️"; break;
        case(id>=300&&id<400):return "🌦️"; break;
        case(id>=500&&id<600):return "🌧️"; break;
        case(id>=600&&id<700):return "❄️"; break;
        case(id>700&&id<800):return "💨"; break;
        case(id==800):return "🌞"; break;
        case(id>800&&id<900):return"☁️"; break;
    }

}


function displayError(error){
    card.textContent="";

    let h1=document.createElement("h1");
    h1.textContent=error;
    h1.classList.add("cityName");
    card.appendChild(h1);
    card.style.display="block";
}
