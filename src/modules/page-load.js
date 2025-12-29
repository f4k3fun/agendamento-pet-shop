import { loadSchedules } from "./schedules/load.js";

const selectDate = document.getElementById("dateForm");
const selectDateSchedules = document.getElementById("dateSchedules")



document.addEventListener("DOMContentLoaded", ()=>{

  const date = selectDate.value

  const dateSchedules = selectDateSchedules.value

  loadSchedules({date: date, dateScheduless: dateSchedules })
})