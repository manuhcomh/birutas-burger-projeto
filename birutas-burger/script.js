const WHATSAPP_NUMBER = "5582988099705";

// A taxa não foi informada. Não inventamos valores: ela será confirmada no WhatsApp.
const TAXA_ENTREGA = null;

const produtos = [
  {id:1,nome:"Queijo Quente",categoria:"Clássicos",preco:11.99,descricao:"Pão bola e queijo mussarela."},
  {id:2,nome:"Misto",categoria:"Clássicos",preco:12.99,descricao:"Pão bola, queijo mussarela e presunto."},
  {id:3,nome:"Bauru",categoria:"Clássicos",preco:13.99,descricao:"Pão bola, hambúrguer, presunto, queijo, ovo, salada e molho."},
  {id:4,nome:"X-Burguer",categoria:"Clássicos",preco:13.99,descricao:"Pão bola, hambúrguer, presunto, queijo, salada e molho."},
  {id:5,nome:"3 Queijos",categoria:"Clássicos",preco:17.99,descricao:"Pão bola, queijo mussarela, cheddar e queijo."},
  {id:6,nome:"Americano",categoria:"Clássicos",preco:17.99,descricao:"Pão bola, ovo, queijo, presunto, salada e molho."},
  {id:7,nome:"Minuano",categoria:"Clássicos",preco:23.00,descricao:"Pão bola, hambúrguer, salsicha, mussarela, salada e molho."},
  {id:8,nome:"X-Cheddar",categoria:"Clássicos",preco:23.99,descricao:"Pão bola, hambúrguer, presunto, queijo mussarela, cheddar, salada e molho."},
  {id:9,nome:"X-Bacon",categoria:"Clássicos",preco:31.99,descricao:"Pão bola, hambúrguer, presunto, queijo mussarela, bacon, salada e molho."},
  {id:10,nome:"Passaporte de Carne",categoria:"Menu Birutas",preco:14.99,descricao:"Pão, carne moída, salsicha com molho de tomate, verdura, queijo, maionese, ketchup, batata palha e queijo ralado."},
  {id:11,nome:"Passaporte de Frango",categoria:"Menu Birutas",preco:14.99,descricao:"Pão, frango desfiado, salsicha com molho de tomate, verdura, milho verde e ervilha, maionese, ketchup, batata palha e queijo ralado."},
  {id:12,nome:"Passaporte de Charque",categoria:"Menu Birutas",preco:24.99,descricao:"Pão, charque, salsicha com molho de tomate, verdura, milho verde e ervilha, maionese, ketchup, batata palha e queijo ralado."},
  {id:13,nome:"X Calabresa",categoria:"Menu Birutas",preco:29.99,descricao:"Pão bola, hambúrguer, presunto, queijo mussarela, ovo, calabresa, maionese, ketchup, salada e milho."},
  {id:14,nome:"Calabacon",categoria:"Menu Birutas",preco:35.99,descricao:"Pão bola, hambúrguer, presunto, ovo, queijo mussarela, bacon, calabresa, maionese, ketchup, salada e milho."},
  {id:15,nome:"Cheddar Supremo",categoria:"Menu Birutas",preco:37.99,descricao:"Pão bola, frango, presunto, queijo mussarela, cheddar duplo, bacon, maionese, ketchup, salada e milho."},
  {id:16,nome:"X Duplo Cheddar",categoria:"Menu Birutas",preco:38.99,descricao:"Pão bola, hambúrguer duplo, presunto duplo, queijo mussarela, cheddar duplo, bacon, salada e milho."},
  {id:17,nome:"X Frango",categoria:"Menu Birutas",preco:37.99,descricao:"Pão bola, frango, presunto, queijo mussarela, bacon, ovo, salada e milho."},
  {id:18,nome:"Cheddar Mister",categoria:"Menu Birutas",preco:37.99,descricao:"Pão bola, hambúrguer, presunto, queijo mussarela, cheddar, calabresa, bacon, ovo, salada e milho."},
  {id:19,nome:"X Biruta Duplo",categoria:"Menu Birutas",preco:37.99,descricao:"Pão bola, hambúrguer duplo, queijo mussarela, presunto, cheddar, salada e milho."},
  {id:20,nome:"Birutão",categoria:"Menu Birutas",preco:45.99,descricao:"Pão bola, hambúrguer duplo, queijo mussarela, presunto, cheddar, calabresa, bacon, ovo, salada e milho."},
  {id:21,nome:"X Alcatra",categoria:"Especiais",preco:31.99,descricao:"Pão bola, hambúrguer artesanal, alcatra, presunto, queijo mussarela, salada e milho."},
  {id:22,nome:"Alcatra Cheese",categoria:"Especiais",preco:32.99,descricao:"Pão bola, hambúrguer artesanal, alcatra, queijo cheddar, presunto, salada e milho."},
  {id:23,nome:"Frango Cheese",categoria:"Especiais",preco:32.99,descricao:"Pão bola, hambúrguer artesanal, frango desfiado, presunto, queijo mussarela, salada e milho."},
  {id:24,nome:"X Coração",categoria:"Especiais",preco:33.99,descricao:"Pão bola, coração duplo, presunto, queijo mussarela, salada e milho."},
  {id:25,nome:"X Grego",categoria:"Especiais",preco:35.99,descricao:"Pão bola, hambúrguer, queijo duplo, presunto, salada e milho."},
  {id:26,nome:"Bifão de Charque",categoria:"Especiais",preco:34.99,descricao:"Pão bola, charque, presunto, queijo, salada e milho."}
];

let carrinho = [];
let categoriaAtual = "Todos";
const moeda = valor => valor.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const el = id => document.getElementById(id);

function mostrarToast(mensagem){
  const toast=el("toast"); toast.textContent=mensagem; toast.classList.add("show");
  clearTimeout(mostrarToast.timer); mostrarToast.timer=setTimeout(()=>toast.classList.remove("show"),2200);
}

function renderizarProdutos(){
  const lista=produtos.filter(p=>categoriaAtual==="Todos"||p.categoria===categoriaAtual);
  el("products-grid").innerHTML=lista.map(p=>`
    <article class="product-card">
      <div class="product-top"><span class="product-category">${p.categoria}</span><span class="product-emoji">🍔</span></div>
      <h3>${p.nome}</h3><p>${p.descricao}</p>
      <div class="product-bottom"><strong class="product-price">${moeda(p.preco)}</strong>
      <button class="add-button" type="button" data-add="${p.id}">+ ADICIONAR</button></div>
    </article>`).join("");
}

function adicionarProduto(id){
  const produto=produtos.find(p=>p.id===id); if(!produto)return;
  const item=carrinho.find(i=>i.id===id);
  if(item)item.quantidade++; else carrinho.push({...produto,quantidade:1});
  atualizarCarrinho(); mostrarToast(`${produto.nome} adicionado!`);
}
function alterarQuantidade(id,delta){
  const item=carrinho.find(i=>i.id===id); if(!item)return;
  item.quantidade+=delta;
  if(item.quantidade<=0)carrinho=carrinho.filter(i=>i.id!==id);
  atualizarCarrinho();
}
function removerProduto(id){carrinho=carrinho.filter(i=>i.id!==id);atualizarCarrinho();}
function subtotal(){return carrinho.reduce((s,i)=>s+i.preco*i.quantidade,0);}
function atualizarCarrinho(){
  const quantidade=carrinho.reduce((s,i)=>s+i.quantidade,0);
  el("cart-count").textContent=quantidade;
  if(!carrinho.length){
    el("cart-items").innerHTML='<div class="empty-cart"><span>🛒</span><h3>Seu carrinho está vazio</h3><p>Escolha seus lanches favoritos no cardápio.</p></div>';
  }else{
    el("cart-items").innerHTML=carrinho.map(i=>`
      <div class="cart-item">
        <div><h3>${i.nome}</h3><div class="unit-price">${moeda(i.preco)} cada</div>
          <div class="qty-controls"><button type="button" data-minus="${i.id}" aria-label="Diminuir">−</button><b>${i.quantidade}</b><button type="button" data-plus="${i.id}" aria-label="Aumentar">+</button><button class="remove-item" type="button" data-remove="${i.id}">Remover</button></div>
        </div><strong class="cart-item-total">${moeda(i.preco*i.quantidade)}</strong>
      </div>`).join("");
  }
  const sub=subtotal();
  el("cart-subtotal").textContent=moeda(sub);
  el("cart-delivery").textContent=TAXA_ENTREGA===null?"A confirmar":moeda(TAXA_ENTREGA);
  el("cart-total").textContent=TAXA_ENTREGA===null?moeda(sub)+" + entrega":moeda(sub+TAXA_ENTREGA);
  el("checkout-subtotal").textContent=moeda(sub);
}

function abrirOverlay(id){el(id).classList.add("open");el(id).setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function fecharOverlay(id){el(id).classList.remove("open");el(id).setAttribute("aria-hidden","true");document.body.style.overflow="";}
function abrirCarrinho(){atualizarCarrinho();abrirOverlay("cart-overlay");}
function irCheckout(){
  if(!carrinho.length){mostrarToast("Adicione pelo menos um produto.");return;}
  fecharOverlay("cart-overlay");el("checkout-subtotal").textContent=moeda(subtotal());abrirOverlay("checkout-overlay");
}

el("products-grid").addEventListener("click",e=>{
  const b=e.target.closest("[data-add]");if(b)adicionarProduto(Number(b.dataset.add));
});
el("cart-items").addEventListener("click",e=>{
  const plus=e.target.closest("[data-plus]"),minus=e.target.closest("[data-minus]"),remove=e.target.closest("[data-remove]");
  if(plus)alterarQuantidade(Number(plus.dataset.plus),1);
  if(minus)alterarQuantidade(Number(minus.dataset.minus),-1);
  if(remove)removerProduto(Number(remove.dataset.remove));
});
el("category-tabs").addEventListener("click",e=>{
  const b=e.target.closest("[data-category]");if(!b)return;
  categoriaAtual=b.dataset.category;
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t===b));
  renderizarProdutos();
});
el("open-cart").addEventListener("click",abrirCarrinho);
el("close-cart").addEventListener("click",()=>fecharOverlay("cart-overlay"));
el("cart-overlay").addEventListener("click",e=>{if(e.target===el("cart-overlay"))fecharOverlay("cart-overlay");});
el("go-checkout").addEventListener("click",irCheckout);
el("close-checkout").addEventListener("click",()=>fecharOverlay("checkout-overlay"));
el("checkout-overlay").addEventListener("click",e=>{if(e.target===el("checkout-overlay"))fecharOverlay("checkout-overlay");});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){fecharOverlay("cart-overlay");fecharOverlay("checkout-overlay");}});
el("payment-method").addEventListener("change",e=>el("change-field").classList.toggle("hidden",e.target.value!=="Dinheiro"));
el("menu-toggle").addEventListener("click",()=>el("nav").classList.toggle("show"));
document.querySelectorAll(".nav a").forEach(a=>a.addEventListener("click",()=>el("nav").classList.remove("show")));

el("checkout-form").addEventListener("submit",e=>{
  e.preventDefault();
  if(!carrinho.length){mostrarToast("Seu carrinho está vazio.");fecharOverlay("checkout-overlay");return;}
  const dados=Object.fromEntries(new FormData(e.currentTarget).entries());
  const linhas=carrinho.map(i=>`• ${i.quantidade}x ${i.nome} — ${moeda(i.preco*i.quantidade)}`);
  const sub=subtotal();
  const total=TAXA_ENTREGA===null?"A confirmar com a lanchonete":moeda(sub+TAXA_ENTREGA);
  const msg=[
    "🍔 *NOVO PEDIDO — BIRUTAS BURGER*","",
    "*DADOS DO CLIENTE*",
    `Nome: ${dados.nome}`,`Telefone: ${dados.telefone}`,
    `Endereço: ${dados.endereco}`,`Bairro: ${dados.bairro}`,
    `Referência: ${dados.referencia||"Não informado"}`,"",
    "*ITENS DO PEDIDO*",...linhas,"",
    `Subtotal: ${moeda(sub)}`,`Entrega: ${TAXA_ENTREGA===null?"A confirmar":moeda(TAXA_ENTREGA)}`,`*Total: ${total}*`,"",
    `Pagamento: ${dados.pagamento}`,
    ...(dados.pagamento==="Dinheiro"?[`Troco: ${dados.troco||"Não informado"}`]:[]),
    "", "Por favor, confirme a taxa de entrega e o prazo. Obrigado!"
  ].join("\n");
  const url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url,"_blank","noopener,noreferrer");
});

el("year").textContent=new Date().getFullYear();
renderizarProdutos();
atualizarCarrinho();
