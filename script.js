const hourEl = document.querySelector("#hours");
const minuteEl = document.querySelector("#minutes");
const secondsEl = document.querySelector("#seconds");
const ampmEl = document.querySelector("#ampm")


function digitalClock(){
    let h = new Date().getHours();
    let m = new Date().getMinutes();
    let s = new Date().getSeconds();


    hourEl.innerText = h
    minuteEl.innerText = m
    secondsEl.innerText =s

    if(hourEl.innerText >=12){
        ampmEl.innerText = "PM"
    }

    if(hourEl.innerText==13){
        hourEl.innerText = "0"+1
    }else if(hourEl.innerText==14){
         hourEl.innerText ="0"+2

    }else if(hourEl.innerText==15){
         hourEl.innerText = "0"+3

    }else if(hourEl.innerText==16){
         hourEl.innerText = "0"+4

    }else if(hourEl.innerText==17){
         hourEl.innerText = "0"+5

    }else if(hourEl.innerText==18){
         hourEl.innerText = "0"+6

    }else if(hourEl.innerText==19){
         hourEl.innerText = "0"+7

    }else if(hourEl.innerText==20){
         hourEl.innerText = "0"+8

    }else if(hourEl.innerText==21){
         hourEl.innerText = "0"+9

    }else if(hourEl.innerText==22){
         hourEl.innerText = 10

    }else if(hourEl.innerText==23){
         hourEl.innerText = 11

    }else if(hourEl.innerText==24){
         hourEl.innerText = 00

    }

    setTimeout(()=>{
       digitalClock() 
    },1000)
}

digitalClock()