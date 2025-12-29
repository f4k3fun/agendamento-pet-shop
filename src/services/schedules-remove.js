import { api } from "./api-config.js"

export async function removeSchedule({id}){
  try{
    await fetch(`${api.key}/${id}`, {
      method: "DELETE"
    })

  } catch(err){
    console.log("Nao foi possivel remover erro: " + err)
  }
}