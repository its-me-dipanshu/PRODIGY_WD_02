let seconds = 0;

let minutes = 0;

let hours = 0;

let timer = null;

const display =
document.getElementById("display");

const laps =
document.getElementById("laps");

function stopwatch(){

    seconds++;

    if(seconds == 60){

        seconds = 0;

        minutes++;

    }

    if(minutes == 60){

        minutes = 0;

        hours++;

    }

    let h =
    hours < 10
    ? "0" + hours
    : hours;

    let m =
    minutes < 10
    ? "0" + minutes
    : minutes;

    let s =
    seconds < 10
    ? "0" + seconds
    : seconds;

    display.innerHTML =
    `${h} : ${m} : ${s}`;

}

document
.getElementById("start")
.addEventListener("click", ()=>{

    if(timer !== null){

        clearInterval(timer);

    }

    timer =
    setInterval(stopwatch,1000);

});

document
.getElementById("pause")
.addEventListener("click", ()=>{

    clearInterval(timer);

});

document
.getElementById("reset")
.addEventListener("click", ()=>{

    clearInterval(timer);

    seconds = 0;

    minutes = 0;

    hours = 0;

    display.innerHTML =
    "00 : 00 : 00";

    laps.innerHTML = "";

});

document
.getElementById("lap")
.addEventListener("click", ()=>{

    let li =
    document.createElement("li");

    li.innerHTML =
    display.innerHTML;

    laps.appendChild(li);

});