import { api } from "./api-config.js";

export async function newSchedules({id,tutor, pet,tel,description, date, hour}) {
  try{
    
    await fetch(api.key, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        id: id,
        tutor: tutor,
        pet: pet,
        tel: tel,
        description: description,
        data: date,
        hour: hour
      })
    })


  } catch (error){
    console.log("Erro ao fazer cadastro na agenda " + error);
  }
}