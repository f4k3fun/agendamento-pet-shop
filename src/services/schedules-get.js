import { api } from "./api-config.js";

export async function getSechedules({date}){
  
  try{
    
    const response = await fetch(api.key)
    
    const data = await response.json();
    
    
    const schedules = data.filter((schedule) => schedule.data === date);

    
    
    return schedules
    
  } catch(err){
    console.log("nao foi possivel consultar: " + err);
  }

}