import { loadSchedules } from "../schedules/load.js";
const selectDate = document.getElementById("dateForm");

const selectDateSchedules = document.getElementById("dateSchedules");


  selectDate.value = new Date().toISOString().split("T")[0];
  selectDate.min = new Date().toISOString().split("T")[0]

  selectDateSchedules.value = new Date().toISOString().split("T")[0];



selectDate.addEventListener("change", () =>{
      loadSchedules({date: selectDate.value, dateScheduless: selectDateSchedules.value})

})


selectDateSchedules.addEventListener("change", () => {
  loadSchedules({ date: selectDate.value, dateScheduless: selectDateSchedules.value})
})