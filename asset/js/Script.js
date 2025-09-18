function horas() {
  var display = document.querySelector(".display")
  var agora = new Date()
  var horario = atualizarHorario(agora.getHours()) + ":" + atualizarHorario(agora.getMinutes()) + ":" + atualizarHorario(agora.getSeconds())

  display.textContent = horario
}

setInterval(horas)

function atualizarHorario(numero) {
  if (numero < 10) {
    numero = "0" + numero
  } return numero
}

 