const removeText = document.querySelectorAll(".schedules-period");
import { removeSchedule } from "../../services/schedules-remove.js";
import { loadSchedules } from "./load.js";


const inputDate = document.querySelector("#dateSchedules")


removeText.forEach((remove)=> {

  remove.addEventListener("click", async (e) => {

    if (e.target.classList.contains("remove-scheduling")){

      const li = e.target.closest("li");

      
      const {id} = li.dataset
      
      await removeSchedule({id: id})

      loadSchedules({date: inputDate.value})

    }
  })
  
})