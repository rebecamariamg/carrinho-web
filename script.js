const produtos = [
  {codigo: 1, nome: "Camisa", preco: 50},
  {codigo: 2, nome: "Calça", preco: 100},
  {codigo: 3, nome: "Tênis", preco: 200},
  {codigo: 4, nome: "Boné", preco: 30}
];
let carrinho = [];
let usuarioLogado = false;

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "admin" && pass === "123") {
    usuarioLogado = true;
    document.getElementById("login-section").style.display = "none";
    document.getElementById("cart-section").style.display = "block";
  } else {
    document.getElementById("login-feedback").textContent = "Usuário ou senha inválidos!";
  }
}


function buscarProduto() {
  const termo = document.getElementById("search").value.toLowerCase();
  const resultado = produtos.find(p => p.nome.toLowerCase().includes(termo));

  if (resultado) {
    document.getElementById("search-result").innerHTML =
      `Encontrado: ${resultado.nome} - R$${resultado.preco}
       <button onclick="adicionarProduto(${resultado.codigo})">Adicionar</button>`;
  } else {
    document.getElementById("search-result").textContent = "Produto não encontrado.";
  }
}

function adicionarProduto(codigo) {
  const produto = produtos.find(p => p.codigo === codigo);

  const itemExistente = carrinho.find(i => i.codigo === codigo);
  if (itemExistente) {
    itemExistente.quantidade++;
  } else {
    carrinho.push({...produto, quantidade: 1});
  }

  listarCarrinho();
}

function removerProduto(codigo) {
  carrinho = carrinho.filter(item => item.codigo !== codigo);
  listarCarrinho();
}

function listarCarrinho() {
  const lista = document.getElementById("cart-list");
  lista.innerHTML = "";

  let total = 0;
  carrinho.forEach(item => {
    total += item.preco * item.quantidade;
    const li = document.createElement("li");
    li.innerHTML = `${item.nome} - Quantidade: ${item.quantidade} - Total: R$${item.preco * item.quantidade} 
      <button onclick="removerProduto(${item.codigo})">Remover</button>`;
    lista.appendChild(li);
  });

  document.getElementById("cart-total").textContent = "Valor total: R$" + total;
}

function finalizarCompra() {
  if (carrinho.length === 0) {
    document.getElementById("order-summary").textContent = "Carrinho vazio!";
    return;
  }

  let resumo = "Resumo do pedido:\n";
  let total = 0;
  carrinho.forEach(item => {
    resumo += `${item.nome} (x${item.quantidade}) - R$${item.preco * item.quantidade}\n`;
    total += item.preco * item.quantidade;
  });

  resumo += `\nTotal da compra: R$${total}`;
  document.getElementById("order-summary").textContent = resumo;

  carrinho = [];
  listarCarrinho();
}
