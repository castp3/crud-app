// Variável de controle
var selectedRow = null;

// Alterna entre seções
function showSection(sectionId) {
  document.querySelectorAll(".page-section").forEach(sec => sec.style.display = "none");
  document.getElementById(sectionId).style.display = "block";
}

// Captura submissão do formulário
function onFormSubmit() {
  event.preventDefault();
  var formData = readFormData();
  if (selectedRow == null) {
    insertNewRecord(formData);
  } else {
    updateRecord(formData);
  }
  resetForm();
}

// Lê dados do formulário
function readFormData() {
  var formData = {};
  formData["productCode"] = document.getElementById("productCode").value;
  formData["product"] = document.getElementById("product").value;
  formData["qty"] = document.getElementById("qty").value;
  formData["perPrice"] = document.getElementById("perPrice").value;
  return formData;
}

// Insere um novo item na tabela
function insertNewRecord(data) {
  var table = document.getElementById("storeList").getElementsByTagName("tbody")[0];
  var newRow = table.insertRow(table.length);
  newRow.insertCell(0).innerHTML = data.productCode;
  newRow.insertCell(1).innerHTML = data.product;
  newRow.insertCell(2).innerHTML = data.qty;
  newRow.insertCell(3).innerHTML = data.perPrice;
  newRow.insertCell(4).innerHTML = `
    <button onclick="onEdit(this)">Editar</button>
    <button onclick="onDelete(this)">Excluir</button>
  `;
}

// Editar
function onEdit(td) {
  selectedRow = td.parentElement.parentElement;
  document.getElementById("productCode").value = selectedRow.cells[0].innerHTML;
  document.getElementById("product").value = selectedRow.cells[1].innerHTML;
  document.getElementById("qty").value = selectedRow.cells[2].innerHTML;
  document.getElementById("perPrice").value = selectedRow.cells[3].innerHTML;
}

// Atualizar
function updateRecord(formData) {
  selectedRow.cells[0].innerHTML = formData.productCode;
  selectedRow.cells[1].innerHTML = formData.product;
  selectedRow.cells[2].innerHTML = formData.qty;
  selectedRow.cells[3].innerHTML = formData.perPrice;
}

// Excluir
function onDelete(td) {
  if (confirm("Tem certeza que deseja excluir este item?")) {
    row = td.parentElement.parentElement;
    document.getElementById("storeList").deleteRow(row.rowIndex);
    resetForm();
  }
}

// Resetar formulário
function resetForm() {
  document.getElementById("productCode").value = "";
  document.getElementById("product").value = "";
  document.getElementById("qty").value = "";
  document.getElementById("perPrice").value = "";
  selectedRow = null;
}
