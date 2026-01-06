const API_URL = "http://localhost:3000";


function listarReservas() {
  fetch(API_URL)
    .then(res => res.json())
    .then(reservas => {
      const lista = document.getElementById("lista");
      lista.innerHTML = "";

      reservas.forEach(r => {
        lista.innerHTML += `
          <div class="js">
            <strong>${r.nome}</strong><br> |
            ${r.qtde} pessoas<br> |
            ${new Date(r.data).toLocaleDateString()}<br> |
            ${r.hora}<br> |
            ${r.area}<br>
            <div id="editar-${r._id}" style="display:none; margin-top:10px;"></div>
            <div class="texto-reserva">
              <div class="itemjs">  
                <br>
                <button onclick="campoEdicao('${r._id}', '${r.nome}', ${r.qtde}, '${r.data}', '${r.hora}', '${r.area}')">Editar</button>
              </div>
              <br>
              <button onclick="excluirReserva('${r._id}')"> Excluir </button>
            </div>  
        `;
      });
    });
};

function criarReserva() {
  const reserva = {
    nome: document.getElementById("nome").value,
    qtde: Number (document.getElementById("qtde").value),
    data: new Date (document.getElementById("data").value),
    hora: document.getElementById("hora").value,
    area: document.getElementById("area").value,
  };

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(reserva)
  })
  .then(() => listarReservas());
};

function excluirReserva(id) {
  fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  })
  .then(() => listarReservas());
}; 


function editarReserva(){
  const reserva = {
    nome: document.getElementById("nome").value,
    qtde: document.getElementById("qtde").value,
    data: document.getElementById("data").value,
    hora: document.getElementById("hora").value,
    area: document.getElementById("hora").value
  }

  fetch (API_URL, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    }, 
    body: JSON.stringify(reserva)
  })
  .then(() => listarReservas());
};

function campoEdicao(id, nome, qtde, data, hora, area) {
  const div = document.getElementById(`editar-${id}`);

  div.style.display = "block";

  div.innerHTML = `
    <input id="nome-${id}" value="${nome}">
    <input id="qtde-${id}" type="number" value="${qtde}">
    <input id="data-${id}" type="date" value="${data.split('T')[0]}">
    <input id="hora-${id}" type="time" value="${hora}">
    <input id="area-${id}" value="${area}">

    <button onclick="salvarEdicao('${id}')">Salvar</button>
  `;
}

function salvarEdicao(id) {
  const reserva = {
    nome: document.getElementById(`nome-${id}`).value,
    qtde: Number(document.getElementById(`qtde-${id}`).value),
    data: document.getElementById(`data-${id}`).value,
    hora: document.getElementById(`hora-${id}`).value,
    area: document.getElementById(`area-${id}`).value,
  };

  fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(reserva)
  })
  .then(() => listarReservas());
}

listarReservas();