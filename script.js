// ARRAYS
let codigos = [];
let quantidades = [];
let valores = [];
let nomes = [];

// PRODUTOS
const produtos = {
  1: { nome: "Hambúrguer", preco: 10 },
  2: { nome: "Cheeseburger", preco: 12 },
  3: { nome: "Refrigerante", preco: 6 },
  4: { nome: "Batata Frita", preco: 8 },
  5: { nome: "Milkshake", preco: 15 }
};

// PROCEDIMENTO
function adicionarPedido() {

  let codigo = Number(document.getElementById("codigo").value);
  let quantidade = Number(document.getElementById("quantidade").value);

  // VALIDAÇÃO
  if (!produtos[codigo]) {
    alert("Código inválido!");
    return;
  }

  // CONDIÇÃO RELACIONAL
  if (quantidade <= 0) {
    alert("Quantidade deve ser maior que 0");
    return;
  }

  let produto = produtos[codigo];
  let valorTotal = produto.preco * quantidade;

  // ARRAYS
  codigos.push(codigo);
  quantidades.push(quantidade);
  valores.push(valorTotal);
  nomes.push(produto.nome);

  atualizarTela();
}

// PROCEDIMENTO
function removerUltimo() {

  if (codigos.length > 0) {

    codigos.pop();
    quantidades.pop();
    valores.pop();
    nomes.pop();

    atualizarTela();

  } else {
    alert("Nenhum item para remover");
  }
}

// FUNÇÃO
function calcularTotal() {

  let total = 0;

  // LOOP FOR
  for (let i = 0; i < valores.length; i++) {
    total += valores[i];
  }

  return total;
}

function atualizarTela() {

  let lista = document.getElementById("listaPedidos");
  lista.innerHTML = "";

  // LOOP FOR
  for (let i = 0; i < codigos.length; i++) {

    let li = document.createElement("li");

    li.innerHTML =
      nomes[i] +
      " | Quantidade: " +
      quantidades[i] +
      " | Valor: R$" +
      valores[i];

    lista.appendChild(li);
  }

  let total = calcularTotal();

  let desconto = 0;

  // IF / ELSE IF
  if (total >= 100) {

    desconto = total * 0.20;

  } else if (total >= 50 && total < 100) {

    // OPERADOR LÓGICO
    desconto = total * 0.10;

  } else {

    desconto = 0;
  }

  // TAXA SERVIÇO
  let taxa = total * 0.10;

  let totalFinal = total - desconto + taxa;

  // MÉDIA
  let media = 0;

  if (valores.length > 0) {
    media = total / valores.length;
  }

  // ITEM MAIS CARO
  let maiorValor = 0;
  let itemMaisCaro = "Nenhum";

  // LOOP FOR
  for (let i = 0; i < valores.length; i++) {

    // IF ANINHADO
    if (valores[i] > maiorValor) {

      maiorValor = valores[i];

      if (nomes[i]) {
        itemMaisCaro = nomes[i];
      }
    }
  }

  document.getElementById("totalBruto").innerText =
    total.toFixed(2);

  document.getElementById("desconto").innerText =
    desconto.toFixed(2);

  document.getElementById("taxa").innerText =
    taxa.toFixed(2);

  document.getElementById("totalFinal").innerText =
    totalFinal.toFixed(2);

  document.getElementById("media").innerText =
    media.toFixed(2);

  document.getElementById("maisCaro").innerText =
    itemMaisCaro;
}