const piloti = ["Fernando Alonso","Lando Norris","Lewis Hamilton","Isack Hadjar","Max Verstappen","Carlos Sainz","Kimi Antonelli","Oscar Piastri","Charles Leclerc","Nico Hulkenberg","George Russell"];
const tempi = [80.220,78.774,78.710,79.103,78.452,79.650,78.215,79.002,78.891,79.002,78.603];


//bottone
let bottone = document.getElementById("btn");
bottone.addEventListener("click", function(){
    scrivi();
})

function scrivi(){
    //piloti
    let nPilota = document.getElementById("nPilota");
    nPilota.classList.toggle("d-none");
    nPilota.innerHTML=piloti.length + " Piloti in gara";
    //tempo
    let tempo = document.getElementById("tempo");
    let medio = media();
    tempo.innerHTML="TEMPO MEDIO: "+ medio.toFixed(3) + " s";
    tempo.classList.toggle("d-none");
    //velocita
    let velocita = document.getElementById("velocita");
    let indicePilota = pilotaVeloce();
    velocita.innerHTML=" Il pilota più veloce è "+ piloti[indicePilota] + ", con tempo: " + tempi[indicePilota] + "s";
    velocita.classList.toggle("d-none");
    

}


function media(){
    let media = 0;
    let somma=0;

    for(let i=0; i< tempi.length; i++){
        somma += tempi[i];
        }
    return media=somma/tempi.length;
}

function pilotaVeloce(){
    let minimo = tempi[0];
    let indice = 0;

    for(let i=0; i< tempi.length; i++){
        if(minimo > tempi[i]){
            minimo = tempi[i];
            indice = i;
        }
    }
    return indice;
}
    


