const sectionMorning = document.querySelector("#morning ul")
const sectionAfternoon = document.querySelector("#afternoon ul")
const sectionNight = document.querySelector("#night ul")


export function showSchedules({schedules}){

  sectionMorning.innerHTML = "";
  sectionAfternoon.innerHTML = "";
  sectionNight.innerHTML = "";

  schedules.forEach((schedule) => {
    const [hour] = schedule.hour.split(":");

    const hora = Number(hour)

    
    const li = document.createElement("li");

    li.setAttribute("data-id", schedule.id);

   


    li.classList.add("scheduling")

    const div = document.createElement("div");
    const strongHour = document.createElement("strong");
    const strongName = document.createElement("strong");
    const span = document.createElement("span");

    const p = document.createElement("p");

    const spanRemove = document.createElement("span");
    spanRemove.classList.add("remove-scheduling")

    strongHour.textContent = schedule.hour;
    strongName.textContent = schedule.pet;
    span.textContent = `/ ${schedule.tutor}`

    p.textContent = schedule.description;

    spanRemove.textContent = "Remover agendamento";

    div.append(strongHour, strongName, span)

    li.append(div, p, spanRemove);



    if(hora <= 12){
      sectionMorning.appendChild(li)
    }else if(hora >= 13 && hora <= 18){
      sectionAfternoon.appendChild(li)
    } else {
      sectionNight.appendChild(li)
    }





  })

}