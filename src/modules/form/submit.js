import { newSchedules } from "../../services/schedules-post.js";
import { loadSchedules } from "../schedules/load.js";

const form = document.querySelector("form");
const tutorName = document.getElementById("name");
const petName = document.getElementById("namePet");
const tel = document.getElementById("tel");
const description = document.getElementById("description");
const dateForm = document.getElementById("dateForm");
const hour = document.getElementById("hor");





form.addEventListener("submit", async (e) => {
  e.preventDefault();


  try{
    if(!tutorName.value){
      return alert("Preencher o nome do tutor")
    }
    if (!petName.value) {
      return alert("Preencher o nome do pet")
    }
    if (!tel.value) {
      return alert("Preencher o telefone")
    }
    if (!description.value) {
      return alert("Preencher a descricao do servico")
    }
    if (!dateForm.value) {
      return alert("Preencher a data do servico")
    }
    if (!hour.value) {
      return alert("Preencher a hora")
    }
  




     await newSchedules({
      id: new Date().getTime(),
      tutor: tutorName.value,
      pet: petName.value,
      tel: tel.value,
      description:description.value,
       date: dateForm.value,
      hour: hour.value,
    })

    console.log("Informacoes enviadas!")

    const dataSelecionada = dateForm.value


    loadSchedules({ date: dataSelecionada, dateScheduless: dataSelecionada })
    

  }catch(error){
    console.log("Nao foi possivel enviar! ")
  }
})

