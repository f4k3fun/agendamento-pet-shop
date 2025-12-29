import { openingHors } from "../utils/hors-opening.js";

const selectHors = document.querySelector("#hor");

const agora = new Date();

export function avaliableHors({date, schedules}){

  const schedulesUnavaliable = schedules.map((schedule) => {
    const [hour] = schedule.hour.split(":");
    
    return hour
  })

  selectHors.innerHTML ="";

  const hors = openingHors.map((openHors) => {

    const [openHor] = openHors.split(":")


    const dataComHora = new Date(`${date}T12:00:00`)

    dataComHora.setHours(openHor, 0 , 0 ,0)



    const isValid = !schedulesUnavaliable.includes(openHor) && dataComHora > agora ;

    return({
      hor: openHors,
      isValid: isValid
    })


  })



  
  hors.forEach((hor) => {

    if(hor.isValid){
      const option = document.createElement("option");

      option.setAttribute("value", hor.hor);

      option.textContent = hor.hor;

      selectHors.append(option)
    }
    

    
  })
}

