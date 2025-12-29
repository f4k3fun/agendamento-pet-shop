import { getSechedules } from "../../services/schedules-get.js";
import { avaliableHors } from "../hors/avaliable-hors.js";
import { showSchedules } from "./show-schedules.js";


export async function loadSchedules({date, dateScheduless}){
  
  console.log("Ola passou")

  const schedules = await getSechedules({date: date})

  const dateSchedules = await getSechedules({date: dateScheduless })


  avaliableHors({ date: date, schedules: schedules })


  showSchedules({ schedules: dateSchedules})

}