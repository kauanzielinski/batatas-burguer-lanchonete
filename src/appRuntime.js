const MENU = {
  "Lanches": [
    {n:"Beirutte", p:80.00},
    {n:"Combo", p:98.00, d:"2 X-Bacon com cheddar, mais uma porção de batata com frango, bacon e cheddar."},
    {n:"Hambúrguer assado", p:13.00},
    {n:"X - 4 Queijos", p:23.00, d:"Maionese, hambúrguer 190g, 4 queijos, presunto, mussarela, alface, tomate."},
    {n:"X - Alcatra", p:26.00, d:"Maionese, 200g de alcatra picada, presunto, mussarela, alface, tomate e cheddar."},
    {n:"X - Bacon", p:24.00, d:"Maionese, hambúrguer 190g, bacon, presunto, mussarela, alface, tomate."},
    {n:"X - Calabresa", p:23.00, d:"Maionese, hambúrguer 190g, calabresa, presunto, mussarela, alface, tomate."},
    {n:"X - Carga Pesada de Alcatra", p:128.00, d:"Pão, molho, presunto, alcatra, 8 hambúrgueres, cheddar, catupiry, alface, tomate e batata frita."},
    {n:"X - Carga Pesada Frango", p:98.00, d:"Maionese, alface, tomate, 8 presuntos, 8 mussarelas, 250g de frango, cheddar, catupiry e 4 hambúrgueres."},
    {n:"X - Cebola", p:24.00, d:"Maionese, hambúrguer 190g, cebola caramelizada, presunto, mussarela, alface, tomate."},
    {n:"X - Cheddar", p:23.00, d:"Maionese, hambúrguer 190g, cheddar, presunto, mussarela, alface, tomate."},
    {n:"X - Costela", p:21.00, d:"Maionese, hambúrguer 190g, presunto, mussarela, alface, tomate."},
    {n:"X - Costela com Alcatra", p:32.00, d:"Maionese, hambúrguer 190g, alcatra, presunto, mussarela, alface, tomate e cheddar."},
    {n:"X - Costela Duplo", p:32.00, d:"Maionese, 2 hambúrgueres 190g, presunto, mussarela, alface, tomate, cheddar, 4 queijos e bacon."},
    {n:"X - EGG", p:23.00, d:"Maionese, hambúrguer 190g, ovo, presunto, mussarela, alface, tomate."},
    {n:"X - Fit", p:25.00, d:"Frango, palmito, hambúrguer 190g, tomate, alface e ovos de codorna."},
    {n:"X - Frango", p:20.00, d:"Maionese, frango desfiado, mussarela, milho, alface, tomate."},
    {n:"X - Frango Especial", p:22.50, d:"Maionese, frango desfiado, mussarela, milho, bacon, calabresa, 4 queijos, alface, tomate."},
    {n:"X - Frango Especial c/ Hambúrguer", p:32.00, d:"Pão, molho, frango, calabresa, catupiry, hambúrguer 190g, alface e tomate."},
    {n:"X - Palmito", p:21.00, d:"Maionese, hambúrguer 190g, palmito, presunto, mussarela, alface, tomate."},
    {n:"X - Pepino", p:21.50, d:"Maionese, alface, tomate, pepino, hambúrguer 190g, mussarela."},
    {n:"X - Picante", p:22.00, d:"Maionese, alface, tomate, presunto, mussarela, hambúrguer 190g, molho de pimenta."},
    {n:"X - Strogonoff", p:24.00, d:"Pão, molho, strogonoff, batata palha, catupiry, alface e tomate."},
    {n:"X - Tudo c/ Alcatra", p:34.00, d:"Pão, molho, hambúrguer 190g, mussarela, presunto, alcatra, milho, calabresa, bacon, cheddar e ovo."},
    {n:"X - Tudo c/ Frango", p:30.00, d:"Maionese, alface, tomate, presunto, mussarela, bacon, calabresa, ovo, salsicha, cheddar e catupiry."},
    {n:"X - Burguer", p:21.00},
    {n:"X - Salada", p:21.00}
  ],
  "Hot Dogs": [
    {n:"Dog c/ Frango", p:18.00, d:"Maionese, milho, 2 salsichas, bacon, calabresa, alface, frango, batata palha, cheddar e farofa da casa."},
    {n:"Dog com Ovo", p:17.00, d:"Maionese, milho, 2 salsichas, bacon, calabresa, alface, batata palha, ovo, cheddar e farofa da casa."},
    {n:"Dog Doritos Duplo", p:20.00, d:"Maionese, milho, 2 salsichas, bacon, calabresa, alface, batata palha, cheddar, doritos e farofa da casa."},
    {n:"Dog Duplo", p:16.00, d:"Maionese, milho, 2 salsichas, bacon, calabresa, alface, batata palha, cheddar e farofa da casa."},
    {n:"Dog Simples", p:14.00, d:"Maionese, milho, 1 salsicha, bacon, calabresa, alface, batata palha, cheddar e farofa da casa."}
  ],
  "Porções": [
    {n:"Anel de Cebola", note:"inteira", p:40.00},
    {n:"Anel de Cebola", note:"meia", p:25.00},
    {n:"Batata", note:"200g", p:17.50},
    {n:"Batata c/ Bacon e Cheddar", note:"inteira · 800g", p:45.00},
    {n:"Batata c/ Bacon e Cheddar", note:"meia · 400g", p:35.00},
    {n:"Batata c/ Bacon e Mussarela", note:"inteira · 800g", p:48.00},
    {n:"Batata c/ Bacon e Mussarela", note:"meia · 400g", p:38.00},
    {n:"Batata", note:"inteira · 800g", p:42.00},
    {n:"Batata", note:"meia · 400g", p:35.00},
    {n:"Calabresa Acebolada", note:"inteira · 800g", p:30.00},
    {n:"Calabresa Acebolada", note:"meia · 400g", p:18.00},
    {n:"Filé de Tilápia", note:"inteira · 800g", p:60.00},
    {n:"Filé de Tilápia", note:"meia · 400g", p:30.00},
    {n:"Frango a Passarinho", note:"inteira · 1kg", p:35.00},
    {n:"Frango a Passarinho", note:"meia · 500g", p:25.00},
    {n:"Frios", note:"grande", p:35.00},
    {n:"Frios", note:"pequena", p:25.00},
    {n:"Macarrão ao Molho de Alcatra", note:"cenoura e pimentão", p:40.00},
    {n:"Macarrão ao Molho de Frango", note:"cenoura e pimentão", p:40.00},
    {n:"Mista", p:98.00, d:"Batata, polenta, frango à passarinho, filé de tilápia, anel de cebola, nuggets de frango e calabresa."},
    {n:"Nuggets", note:"inteira · 800g", p:35.00},
    {n:"Nuggets", note:"meia · 400g", p:20.00},
    {n:"P.02", note:"", p:70.00, d:"Alcatra, batata, polenta, linguiça e farofa."},
    {n:"P.10", note:"", p:60.00, d:"Filé de tilápia, batata, frango, bacon, cheddar e ovos de codorna."},
    {n:"Polenta", note:"inteira · 800g", p:30.00},
    {n:"Polenta", note:"meia · 400g", p:15.00},
    {n:"Porção Ivan", p:85.00}
  ],
  "Pizzas": {
    "Sabores Tradicionais": [
      {n:"Alho e Óleo", d:"Molho, mussarela, alho crocante, azeite de oliva e orégano."},
      {n:"Americana", d:"Molho, mussarela, bacon, ovo, milho, cebola, azeitona e orégano."},
      {n:"Atum", d:"Molho, mussarela, atum e orégano."},
      {n:"Atum Acebolado", d:"Molho, mussarela, cebola, atum e orégano."},
      {n:"Bacon", d:"Molho, mussarela, bacon e orégano."},
      {n:"Bacon 2", d:"Molho, mussarela, bacon, tomate, cebola e orégano."},
      {n:"Bacon à Crocante", d:"Molho, mussarela, bacon, batata palha e orégano."},
      {n:"Bacon ao Creme", d:"Molho, mussarela, bacon, creme de leite e orégano."},
      {n:"Bacon c/ Catupiry", d:"Molho, mussarela, bacon, catupiry e orégano."},
      {n:"Bacon c/ Cheddar", d:"Molho, mussarela, bacon, cheddar e orégano."},
      {n:"Baiana", d:"Molho, mussarela, molho de pimenta artesanal com calabresa e orégano."},
      {n:"Brasileirinha", d:"Molho, mussarela, bacon, ovo, milho, catupiry e orégano."},
      {n:"Brócolis com Bacon", d:"Molho, mussarela, bacon, brócolis, alho crocante e orégano."},
      {n:"Calabresa", d:"Molho, mussarela, calabresa e orégano."},
      {n:"Calabresa Acebolada", d:"Molho, mussarela, calabresa, cebola e orégano."},
      {n:"Calabresa ao Alho", d:"Molho, mussarela, calabresa, alho crocante e orégano."},
      {n:"Calabresa com Bacon", d:"Molho, mussarela, calabresa, bacon e orégano."},
      {n:"Calabresa Picante", d:"Molho, mussarela, calabresa, pimenta e orégano."},
      {n:"Canadense", d:"Molho, mussarela, lombo, champignon e orégano."},
      {n:"Carbonara", d:"Molho, mussarela, tomate, bacon, ovo, parmesão e orégano."},
      {n:"Crocante", d:"Molho, mussarela, milho, bacon, batata palha e orégano."},
      {n:"Ele e Ela", d:"Molho, mussarela, presunto e orégano."},
      {n:"Frango c/ Bacon", d:"Molho, mussarela, frango, bacon e orégano."},
      {n:"Frango c/ Catupiry", d:"Molho, mussarela, frango, catupiry e orégano."},
      {n:"Frango c/ Cheddar", d:"Molho, mussarela, frango, cheddar e orégano."},
      {n:"Frango c/ Cheddar e Bacon", d:"Molho, mussarela, frango, bacon, cheddar e orégano."},
      {n:"Frango c/ Palmito", d:"Molho, mussarela, frango, palmito e orégano."},
      {n:"Frango Caipira", d:"Molho, mussarela, frango, milho, ervilha e orégano."},
      {n:"Frango Cremoso", d:"Molho, mussarela, frango, bacon, milho, creme de leite e orégano."},
      {n:"Frango Crocante", d:"Molho, mussarela, frango, milho, batata palha e orégano."},
      {n:"Hot Dog", d:"Molho, mussarela, salsicha, milho, batata palha e orégano."},
      {n:"Italiana", d:"Molho, mussarela, tomate, cebola, pimentão, champignon, azeitona, catupiry e orégano."},
      {n:"Lombo c/ Abacaxi", d:"Molho, mussarela, lombo, abacaxi e orégano."},
      {n:"Lombo c/ Catupiry", d:"Molho, mussarela, lombo, catupiry e orégano."},
      {n:"Lombo c/ Creme", d:"Molho, mussarela, lombo, creme de leite e orégano."},
      {n:"Marguerita", d:"Molho, mussarela, tomate, parmesão, manjericão e orégano."},
      {n:"Milho", d:"Molho, mussarela, milho e orégano."},
      {n:"Milho c/ Bacon", d:"Molho, mussarela, milho, bacon e orégano."},
      {n:"Mineira", d:"Molho, mussarela, lombo, ovo, tomate, cebola e orégano."},
      {n:"Miscelânea", d:"Molho, mussarela, frango, bacon, milho, ervilha, presunto, tomate, ovo, catupiry e orégano."},
      {n:"Moda da Casa", d:"Molho, mussarela, calabresa, carne moída, bacon, azeitona, milho, ervilha, ovo, cebola, catupiry e orégano."},
      {n:"Mussarela", d:"Molho, mussarela e orégano."},
      {n:"Napolitana", d:"Molho, mussarela, tomate, azeitona e orégano."},
      {n:"Palmito", d:"Molho, mussarela, palmito e orégano."},
      {n:"Palmito c/ Bacon", d:"Molho, mussarela, palmito, bacon e orégano."},
      {n:"Paulista", d:"Molho, mussarela, frango, tomate, palmito e orégano."},
      {n:"Pizzaiolo", d:"Molho, mussarela, calabresa, bacon, cebola, azeitona e orégano."},
      {n:"Portuguesa", d:"Molho, mussarela, presunto, ovo, azeitona e orégano."},
      {n:"Purê à Bolonhesa", d:"Molho, mussarela, purê de batata e carne moída."},
      {n:"Quatro Queijos", d:"Molho, mussarela, parmesão, catupiry e cheddar."},
      {n:"Strogonoff de Frango", d:"Molho, mussarela, strogonoff de frango, batata palha e orégano."},
      {n:"Toscana", d:"Molho, mussarela, calabresa, tomate e cebola."}
    ],
    "Sabores Doces": [
      {n:"Abacaxi", d:"Mussarela, abacaxi, canela e leite condensado."},
      {n:"Banana c/ Canela", d:"Mussarela, banana, canela e leite condensado."},
      {n:"Banana Nevada", d:"Mussarela, banana e chocolate branco."},
      {n:"Beijinho", d:"Mussarela, chocolate branco e coco."},
      {n:"Brigadeiro", d:"Mussarela, chocolate preto e granulado."},
      {n:"Chocolate Branco", d:"Mussarela e chocolate branco."},
      {n:"Chocolate Preto", d:"Mussarela, chocolate preto e leite condensado."},
      {n:"Choconana", d:"Mussarela, banana e chocolate preto."},
      {n:"Dois Amores", d:"Mussarela, chocolate preto e chocolate branco."},
      {n:"Paçoca", d:"Mussarela, paçoca e leite condensado."},
      {n:"Prestígio", d:"Mussarela, chocolate preto e coco."},
      {n:"Romeu e Julieta", d:"Mussarela, goiabada e catupiry."}
    ],
    "Sabores Nobres": [
      {n:"Brócolis c/ Filé", d:"Molho, mussarela, brócolis, filé, alho crocante e orégano."},
      {n:"Cinco Queijos", d:"Molho, mussarela, parmesão, provolone, catupiry, cheddar e orégano."},
      {n:"Colonial", d:"Molho, mussarela, salame, queijo artesanal, requeijão e orégano."},
      {n:"Costela Acebolada", d:"Molho, mussarela, costela desfiada, cebola e orégano."},
      {n:"Costela ao Alho", d:"Molho, mussarela, costela desfiada, alho crocante e orégano."},
      {n:"Costela ao Barbecue", d:"Molho, mussarela, costela desfiada, barbecue e orégano."},
      {n:"Costela na Mostarda", d:"Molho, mussarela, costela desfiada, mostarda e orégano."},
      {n:"Do Cheff", d:"Molho, mussarela, carne moída, frango, milho, bacon e orégano."},
      {n:"Filé Acebolado", d:"Molho, mussarela, filé, cebola e orégano."},
      {n:"Filé ao Alho", d:"Molho, mussarela, filé, alho crocante e orégano."},
      {n:"Filé ao Barbecue", d:"Molho, mussarela, filé, barbecue e orégano."},
      {n:"Filé na Mostarda", d:"Molho, mussarela, filé, mostarda e orégano."},
      {n:"Francesa", d:"Molho, mussarela, frango, azeitona, bacon, creme de leite, batata palha e orégano."},
      {n:"Frango Premium", d:"Molho, mussarela, frango, bacon, cheddar, parmesão e orégano."},
      {n:"Mexicana", d:"Molho, mussarela, molho de pimenta artesanal com calabresa, bacon, ovos e doritos."},
      {n:"Nachos", d:"Molho, mussarela, carne moída, cebola, pimentão, molho picante, doritos e orégano."},
      {n:"Purê Especial", d:"Molho, mussarela, purê de batata, carne moída, cebola, bacon, catupiry e orégano."},
      {n:"Strogonoff de Carne", d:"Molho, mussarela, strogonoff de carne, batata palha e orégano."},
      {n:"Tomate Seco com Rúcula", d:"Molho, mussarela, tomate seco, rúcula e orégano."}
    ],
    "Sabores Doces Nobres": [
      {n:"Leite Ninho com Nutella", d:"Mussarela, leite em pó e nutella."},
      {n:"M&M'S", d:"Mussarela, chocolate preto e confete."},
      {n:"Sedução", d:"Mussarela, chocolate branco, morango e leite condensado."},
      {n:"Sensação", d:"Mussarela, chocolate preto, morango e leite condensado."}
    ]
  },
  "Cervejas": [
    {n:"Antarctica Pinguim", p:12.00},
    {n:"Antarctica Sub Zero", p:13.00},
    {n:"Brahma 600ml", p:13.00},
    {n:"Brahma Lata", p:7.00},
    {n:"Brahma Zero Lata", p:8.00},
    {n:"Corona 600ml", p:18.00},
    {n:"Heineken 600ml", p:17.00},
    {n:"Heineken Zero Long Neck", p:10.00},
    {n:"Original 600ml", p:16.00},
    {n:"Original Lata", p:7.00},
    {n:"Skol 600ml", p:13.00},
    {n:"Skol Lata", p:7.00},
    {n:"Stella Artois Long Neck", p:10.00}
  ],
  "Bebidas": [
    {n:"Água com Gás", p:4.00},
    {n:"Água Saborizada Limão", p:7.00},
    {n:"Água sem Gás", p:4.00},
    {n:"Água Tônica", p:6.00},
    {n:"Brahma Lata", p:6.00},
    {n:"Coca-Cola 1L Vidro", p:9.00},
    {n:"Coca-Cola 2L Zero", p:16.00},
    {n:"Coca-Cola 2 Litros", p:16.00},
    {n:"Coca-Cola Lata", p:6.00},
    {n:"Coca-Cola Zero Lata", p:6.00},
    {n:"Fanta Laranja 2 Litros", p:12.00},
    {n:"Fanta Laranja Lata", p:6.00},
    {n:"Fanta Uva 2 Litros", p:12.00},
    {n:"Fanta Uva Lata", p:6.00},
    {n:"Guaraná 1 Litro", p:8.00},
    {n:"Guaraná 2 Litros", p:12.00},
    {n:"Guaraná Lata", p:6.00},
    {n:"Kuat 2L", p:12.00},
    {n:"Monster Lata", p:13.00},
    {n:"Schweppes Citrus", p:5.00},
    {n:"Soda 2 Litros", p:12.00},
    {n:"Sprite 2 Litros", p:12.00},
    {n:"Sprite Lata", p:6.00},
    {n:"Suco Del Valle Pêssego Lata", p:6.00},
    {n:"Suco Del Valle Uva Lata", p:6.00},
    {n:"Suco Prats 1,7 Litros", p:35.00},
    {n:"Suco Prats 350ml", p:7.00},
    {n:"Suco Prats 900ml", p:15.00},
    {n:"Sukita 2 Litros", p:12.00},
    {n:"Tubaína 600ml", p:7.00}
  ],
  "Sucos": [
    {n:"Suco Cremoso", p:11.00, sabores:["Abacaxi","Morango","Maracujá","Coco","Manga"]},
    {n:"Suco Natural", p:10.00, sabores:["Laranja","Abacaxi","Morango","Maracujá","Melancia","Limão"]}
  ]
};

const PIZZA_PRICE = 60.00;
const PIZZA_GROUP_PRICE = { "Sabores Tradicionais": 60.00, "Sabores Doces": 60.00, "Sabores Nobres": 70.00, "Sabores Doces Nobres": 70.00 };
const pizzaState = { max: 1, selected: [], group: "Sabores Tradicionais" };
const flavorChoice = {}; // id -> sabor escolhido (itens simples com lista de sabores, ex: sucos)

function flavorGroup(name){
  for(const g of Object.keys(MENU.Pizzas)){
    if(MENU.Pizzas[g].some(i => i.n === name)) return g;
  }
  return null;
}
function flavorPrice(name){
  const g = flavorGroup(name);
  return g ? PIZZA_GROUP_PRICE[g] : PIZZA_PRICE;
}

function money(v){
  if(v === null || v === undefined) return "consulte";
  return "R$ " + v.toFixed(2).replace('.', ',');
}

function updateMenuSearchVisibility(){
  const searchEl = document.querySelector('.menu-search');
  const searchInput = document.getElementById('menuSearch');
  const clearButton = document.getElementById('menuSearchClear');
  const hideSearch = currentCat === 'Pizzas' || currentCat === 'Sucos';

  if(searchEl){
    searchEl.hidden = hideSearch;
    searchEl.setAttribute('aria-hidden', hideSearch ? 'true' : 'false');
  }
  if(searchInput){
    searchInput.disabled = hideSearch;
  }
  if(clearButton){
    clearButton.hidden = hideSearch || !getMenuSearchQuery();
  }

  if(hideSearch && menuSearchState.query){
    menuSearchState.query = '';
    if(searchInput) searchInput.value = '';
  }
}

function renderTabs(){
  const tabsEl = document.getElementById('menuTabs');
  if(!tabsEl) return;

  const cats = Object.keys(MENU);
  tabsEl.innerHTML = cats.map((cat, index) =>
    '<button class="menu-tab' + (currentCat === cat ? ' active' : '') + '" data-cat="' + escapeHtml(cat) + '">' +
      escapeHtml(translatedCategory(cat)) +
    '</button>'
  ).join('');

  tabsEl.querySelectorAll('.menu-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      tabsEl.querySelectorAll('.menu-tab').forEach(tab => tab.classList.remove('active'));
      btn.classList.add('active');
      currentCat = btn.dataset.cat;
      updateMenuSearchVisibility();
      renderList(currentCat);
    });
  });
}

function escapeHtml(value){
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

const menuSearchState = {
  query: ''
};

function normalizeSearchText(value){
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function compactSearchText(value){
  return normalizeSearchText(value).replace(/\s+/g, '');
}

function levenshteinDistance(a, b){
  const previous = Array.from({length: b.length + 1}, (_, index) => index);

  for(let i = 1; i <= a.length; i++){
    const current = [i];
    for(let j = 1; j <= b.length; j++){
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + cost
      );
    }
    for(let j = 0; j < current.length; j++) previous[j] = current[j];
  }

  return previous[b.length];
}

/**
 * Pesquisa SOMENTE no nome do produto.
 * Descrição, ingredientes, observações e sabores nunca participam da busca.
 * Espaços, hífens e acentos são normalizados para aceitar:
 * "X - Bacon", "X bacon", "X-bacon" e "xbacon".
 */
function matchesMenuSearch(item, rawQuery = menuSearchState.query){
  const query = compactSearchText(rawQuery);
  if(!query) return true;

  const itemName = compactSearchText(item?.n);
  if(!itemName) return false;

  // Correspondência direta: é a regra principal e mais previsível.
  if(itemName.includes(query)) return true;

  // Tolerância pequena para erros apenas quando a busca já é suficientemente específica.
  if(query.length >= 4){
    const maxDistance = query.length >= 8 ? 2 : 1;
    if(Math.abs(itemName.length - query.length) <= maxDistance &&
       levenshteinDistance(query, itemName) <= maxDistance){
      return true;
    }
  }

  return false;
}

function getMenuSearchQuery(){
  return normalizeSearchText(menuSearchState.query);
}

function filterMenuItems(items){
  const query = getMenuSearchQuery();
  if(!query || !Array.isArray(items)) return items;
  return items.filter(item => matchesMenuSearch(item));
}

function updateMenuSearchUI(){
  const input = document.getElementById('menuSearch');
  const clearButton = document.getElementById('menuSearchClear');
  const hasQuery = Boolean(getMenuSearchQuery());

  updateMenuSearchVisibility();

  if(input && input.value !== menuSearchState.query){
    input.value = menuSearchState.query;
  }
  if(clearButton) clearButton.hidden = !hasQuery;
}

function clearMenuSearch(){
  menuSearchState.query = '';
  updateMenuSearchUI();
  renderList(currentCat);
  document.getElementById('menuSearch')?.focus();
}

function initMenuSearch(){
  const input = document.getElementById('menuSearch');
  const clearButton = document.getElementById('menuSearchClear');
  if(!input) return;

  input.addEventListener('input', event => {
    menuSearchState.query = event.currentTarget.value;
    updateMenuSearchUI();
    renderList(currentCat);
  });

  clearButton?.addEventListener('click', clearMenuSearch);
  updateMenuSearchUI();
}

function renderList(cat){
  const items = MENU[cat];
  const query = getMenuSearchQuery();
  const filteredItems = filterMenuItems(items);

  if(cat === "Pizzas"){
    const total = Object.values(MENU.Pizzas).reduce((s, arr) => s + arr.length, 0);
    document.getElementById('menuCount').textContent = total + ' ' + tr('menuAvailable');
    renderPizzaBuilder(MENU.Pizzas);
    return;
  }

  const count = filteredItems.length;
  const countLabel = count === 1 ? tr('menuCountItem') : tr('menuCountItems');
  document.getElementById('menuCount').textContent = query
    ? count + ' ' + countLabel + ' ' + tr('menuSearchIn') + ' ' + translatedCategory(cat).toLowerCase()
    : count + ' ' + countLabel + ' ' + tr('menuIn') + ' ' + translatedCategory(cat).toLowerCase();
  const listEl = document.getElementById('menuList');

  if(query && count === 0){
    listEl.innerHTML = '<div class="menu-no-results"><strong>' + tr('menuNoResults') + '</strong><span>' + tr('menuNoResultsHint') + '</span></div>';
    return;
  }

  listEl.innerHTML = filteredItems.map(item => {
    const note = item.note ? '<span class="note">' + escapeHtml(translatedNote(item.note)) + '</span>' : '';
    const desc = item.d ? '<div class="menu-row-desc">' + escapeHtml(translateFoodText(item.d)) + '</div>' : '';

    if(item.sabores){
      // Itens com sabor selecionável (ex: sucos) — cada sabor vira uma linha própria no carrinho.
      const baseId = itemId(cat, item);
      const chosen = flavorChoice[baseId];

      const chipsHtml = '<div class="flavor-chips" data-flavor-for="' + baseId + '">' +
        item.sabores.map(s =>
          '<button class="flavor-chip' + (chosen === s ? ' active' : '') + '" data-flavor-id="' + baseId + '" data-flavor-name="' + s + '">' + s + '</button>'
        ).join('') +
      '</div>';

      const addBtn = '<button class="btn-add-flavor" data-base-id="' + baseId + '" data-base-name="' + item.n.replace(/"/g,'&quot;') + '" data-price="' + item.p + '">' +
        '+ Adicionar' + (chosen ? ' — ' + chosen : ' (escolha o sabor)') +
      '</button>';

      const addedLines = Object.values(cart)
        .filter(c => c.id.indexOf(baseId + '::') === 0 && c.qty > 0)
        .map(c => {
          const flavorName = c.id.slice((baseId + '::').length);
          return '<div class="suco-line">' +
            '<span class="suco-line-name">' + flavorName + '</span>' +
            '<span class="qty-stepper">' +
              '<button class="qty-btn" data-action="dec" data-id="' + c.id + '" aria-label="Tirar um">−</button>' +
              '<span class="qty-num">' + c.qty + '</span>' +
              '<button class="qty-btn add" data-action="inc" data-id="' + c.id + '" data-name="' + item.n.replace(/"/g,'&quot;') + ' — ' + flavorName + '" data-price="' + item.p + '" aria-label="Adicionar mais um">+</button>' +
            '</span>' +
          '</div>';
        }).join('');

      const totalQty = Object.values(cart).filter(c => c.id.indexOf(baseId + '::') === 0).reduce((s,c) => s + c.qty, 0);

      return '<div class="menu-row has-flavors' + (totalQty > 0 ? ' in-cart' : '') + '">' +
        '<div class="menu-row-top">' +
          '<div class="menu-row-name">' + item.n + note + '</div>' +
          '<div class="menu-row-price">' + money(item.p) + '</div>' +
        '</div>' +
        desc +
        chipsHtml +
        addBtn +
        addedLines +
      '</div>';
    }

    // Itens normais: botão fixo +/- sempre visível.
    const id = itemId(cat, item);
    const qty = cart[id] ? cart[id].qty : 0;
    const name = itemLabel(item).replace(/"/g,'&quot;');
    const stepper = '<span class="qty-stepper">' +
      (qty > 0
        ? '<button class="qty-btn" data-action="dec" data-id="' + id + '" aria-label="Tirar um">−</button><span class="qty-num">' + qty + '</span>'
        : '') +
      '<button class="qty-btn add" data-action="inc" data-id="' + id + '" data-name="' + name + '" data-price="' + item.p + '" aria-label="Adicionar">+</button>' +
    '</span>';

    return '<div class="menu-row' + (qty > 0 ? ' in-cart' : '') + '">' +
      '<div class="menu-row-top">' +
        '<div class="menu-row-name">' + item.n + note + '</div>' +
        '<div class="menu-row-right">' + stepper + '<div class="menu-row-price">' + money(item.p) + '</div></div>' +
      '</div>' +
      desc +
    '</div>';
  }).join('');
}

function buildPizzaVisual(selected, max){
  const n = max;
  const tones = ['#FBF8F0', '#F3ECD8', '#EBE0C4'];

  if(n === 1 && !selected[0]){
    return '<div class="pizza-visual empty" id="pizzaVisual">' +
      '<button class="pizza-visual-hit" data-slot="0" aria-label="Selecionar sabor"></button>' +
      '<span class="pizza-visual-text">CLIQUE PARA<br>SELECIONAR<br>O SABOR</span>' +
    '</div>';
  }

  const stops = [];
  for(let i = 0; i < n; i++){
    const from = (100 / n) * i;
    const to = (100 / n) * (i + 1);
    stops.push(tones[i % tones.length] + ' ' + from + '% ' + to + '%');
  }
  const gradient = n > 1 ? 'conic-gradient(from 0deg, ' + stops.join(', ') + ')' : tones[0];

  let labels = '';
  for(let i = 0; i < n; i++){
    const mid = (360 / n) * i + (360 / n) / 2;
    const rad = mid * Math.PI / 180;
    const x = 50 + 33 * Math.sin(rad);
    const y = 50 - 33 * Math.cos(rad);
    const flavor = selected[i];
    labels += '<button class="pizza-visual-label' + (flavor ? ' filled' : ' empty-slot') + '" data-slot="' + i + '" style="left:' + x + '%; top:' + y + '%;">' +
      (flavor ? flavor : 'Sabor ' + (i + 1)) +
    '</button>';
  }

  let dividers = '';
  if(n > 1){
    for(let i = 0; i < n; i++){
      const angle = (360 / n) * i;
      dividers += '<span class="pizza-visual-divider" style="transform:rotate(' + angle + 'deg);"></span>';
    }
  }

  return '<div class="pizza-visual" id="pizzaVisual" style="background:' + gradient + ';">' +
    dividers + labels +
  '</div>';
}


function renderPizzaBuilder(groups){
  const listEl = document.getElementById('menuList');
  const groupNames = Object.keys(groups);
  const items = groups[pizzaState.group];
  const groupPrice = PIZZA_GROUP_PRICE[pizzaState.group];

  const selectedPrices = pizzaState.selected.map(flavorPrice);
  const currentPrice = selectedPrices.length ? Math.max(...selectedPrices) : null;

  const groupTabsHtml = groupNames.map(g =>
    '<button class="menu-tab' + (pizzaState.group === g ? ' active' : '') + '" data-group="' + g + '">' +
      escapeHtml(PIZZA_GROUP_TRANSLATIONS[currentLang()]?.[g] || g) + ' <span style="opacity:.6">(' + groups[g].length + ')</span>' +
    '</button>'
  ).join('');

  const saborTabsHtml = [1,2,3].map(n =>
    '<button class="sabor-tab' + (pizzaState.max === n ? ' active' : '') + '" data-max="' + n + '">' +
      n + ' ' + (n > 1 ? tr('pizzaFlavors') : tr('pizzaFlavor')) +
    '</button>'
  ).join('');

  const summaryHtml = pizzaState.selected.length
    ? pizzaState.selected.map(name =>
        '<span class="pizza-pill">' + escapeHtml(name) + ' · ' + money(flavorPrice(name)) + '<button data-remove="' + escapeHtml(name) + '" aria-label="' + tr('remove') + ' ' + escapeHtml(name) + '">&times;</button></span>'
      ).join('')
    : '<span class="placeholder">' + tr('pizzaNone') + ' ' + pizzaState.max + '.</span>';

  const addPizzaBtn = '<button class="btn-primary" id="addPizzaBtn" style="margin-top:16px;"' +
    (pizzaState.selected.length === 0 ? ' disabled' : '') + '>' +
    tr('addPizza') +
    (currentPrice !== null ? ' — ' + money(currentPrice) : '') +
    '</button>';

  const rowsHtml = items.map(item => {
    const isSelected = pizzaState.selected.includes(item.n);
    return '<button class="pizza-row' + (isSelected ? ' selected' : '') + '" data-flavor="' + item.n.replace(/"/g,'&quot;') + '">' +
      '<span class="pizza-check"><svg width="10" height="8" viewBox="0 0 10 8" fill="none"><path d="M1 4L3.5 6.5L9 1" stroke="var(--cream)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
      '<span class="pizza-row-text">' +
        '<span class="pizza-row-name">' + item.n + '</span>' +
        '<div class="pizza-row-desc">' + escapeHtml(translateFoodText(item.d)) + '</div>' +
      '</span>' +
      '<span class="pizza-row-price">' + money(groupPrice) + '</span>' +
    '</button>';
  }).join('');

  const priceLabel = currentPrice !== null ? money(currentPrice) : 'R$ 60,00–70,00';
  const priceSub = currentPrice !== null ? tr('pizzaPriceSub') : tr('pizzaPriceFrom');

  const pizzaVisualHtml = buildPizzaVisual(pizzaState.selected, pizzaState.max);

  listEl.innerHTML =
    '<div class="pizza-builder">' +
      '<div class="pizza-intro">' +
        '<div>' +
          '<h3>' + tr('pizzaTitle') + '</h3>' +
          '<p>' + tr('pizzaIntro') + '</p>' +
        '</div>' +
        '<div class="pizza-price">' + priceLabel + '<span>' + priceSub + '</span></div>' +
      '</div>' +

      '<div class="menu-tabs" id="groupTabs" style="margin-top:26px;">' + groupTabsHtml + '</div>' +

      '<div class="sabor-tabs" id="saborTabs">' + saborTabsHtml + '</div>' +
      '<div class="sabor-hint">' + tr('selectHint') + ' ' + pizzaState.max + ' ' + (pizzaState.max > 1 ? tr('pizzaFlavors').toLowerCase() : tr('pizzaFlavor').toLowerCase()) + ' ' + tr('perPizza') + '</div>' +

      pizzaVisualHtml +

      '<div class="pizza-summary" id="pizzaSummary">' + summaryHtml + '</div>' +
      addPizzaBtn +

      '<div class="pizza-grid" id="pizzaGrid" style="margin-top:30px;">' + rowsHtml + '</div>' +
    '</div>';

  document.querySelectorAll('.pizza-visual-hit, .pizza-visual-label').forEach(btn => {
    btn.addEventListener('click', () => {
      const slot = parseInt(btn.dataset.slot, 10);
      if(btn.classList.contains('filled')){
        pizzaState.selected.splice(slot, 1);
        renderPizzaBuilder(groups);
      } else {
        document.getElementById('pizzaGrid').scrollIntoView({ behavior:'smooth', block:'start' });
      }
    });
  });

  document.getElementById('groupTabs').querySelectorAll('.menu-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      // Trocar de grupo NÃO apaga os sabores já escolhidos.
      // Isso permite, por exemplo, 2 sabores tradicionais + 1 sabor nobre.
      pizzaState.group = btn.dataset.group;
      renderPizzaBuilder(groups);
    });
  });

  document.getElementById('saborTabs').querySelectorAll('.sabor-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const max = parseInt(btn.dataset.max, 10);
      pizzaState.max = max;
      if(pizzaState.selected.length > max){
        pizzaState.selected = pizzaState.selected.slice(pizzaState.selected.length - max);
      }
      renderPizzaBuilder(groups);
    });
  });

  listEl.querySelectorAll('.pizza-row').forEach(row => {
    row.addEventListener('click', () => {
      const flavor = row.dataset.flavor;
      const idx = pizzaState.selected.indexOf(flavor);
      if(idx > -1){
        pizzaState.selected.splice(idx, 1);
      } else {
        if(pizzaState.selected.length >= pizzaState.max){
          pizzaState.selected.shift();
        }
        pizzaState.selected.push(flavor);
      }
      renderPizzaBuilder(groups);
    });
  });

  listEl.querySelectorAll('[data-remove]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const flavor = btn.dataset.remove;
      pizzaState.selected = pizzaState.selected.filter(f => f !== flavor);
      renderPizzaBuilder(groups);
    });
  });

  const addBtn = document.getElementById('addPizzaBtn');
  if(addBtn){
    addBtn.addEventListener('click', () => {
      if(pizzaState.selected.length === 0) return;
      const names = pizzaState.selected.slice();
      const price = Math.max(...names.map(flavorPrice));
      const label = 'Pizza Grande — ' + names.join(' + ');
      const id = 'pizza::' + names.slice().sort().join('|');
      addToCart(id, label, price, 1);
      pizzaState.selected = [];
      renderPizzaBuilder(groups);
    });
  }
}

function renderMarquee(){
  const lang = localStorage.getItem('batatas-lang') || 'pt';
  const marqueeTranslations = {
    pt: ['-Lanches artesanais-', '-Porções fartas-', '-Hot dogs recheados-', '-Pizza no forno-', '-Cerveja gelada-', '-Entrega rápida-'],
    en: ['-Artisan burgers-', '-Loaded portions-', '-Stuffed hot dogs-', '-Oven-baked pizza-', '-Ice-cold beer-', '-Fast delivery-'],
    es: ['-Hamburguesas artesanales-', '-Porciones abundantes-', '-Hot dogs rellenos-', '-Pizza al horno-', '-Cerveza helada-', '-Entrega rápida-']
  };
  const items = marqueeTranslations[lang] || marqueeTranslations.pt;
  const track = document.getElementById('marqueeTrack');
  if(!track) return;
  const html = items.map(t => '<div class="marquee-item">' + t + '</div>').join('');
  track.innerHTML = html + html;
}

/* ---------- CARRINHO ---------- */
// Dados fictícios utilizados apenas para demonstração.
const STORE_CONFIG = Object.freeze({
  whatsappNumber: "5500000000000",
  pixKey: "4500000000",
  pixName: "BATATAS BURGUER PIZZARIA",
  pixCity: "Curitiba-PR"
});

const { whatsappNumber: WHATSAPP_NUMBER, pixKey: PIX_KEY, pixName: PIX_NAME, pixCity: PIX_CITY } = STORE_CONFIG;

const cart = {}; // id -> {id, name, price, qty}
let paymentMethod = "pix";
let orderType = "delivery";
let deliveryAddress = { recipient: "", address: "", number: "", complement: "", neighborhood: "" };

function itemId(cat, item){
  return cat + '::' + item.n + (item.note ? '::' + item.note : '');
}
function itemLabel(item){
  return item.n + (item.note ? ' (' + item.note + ')' : '');
}

function addToCart(id, name, price, delta){
  if(!cart[id]){
    if(delta <= 0) return;
    cart[id] = { id: id, name: name, price: price, qty: 0 };
  }
  cart[id].qty += delta;
  const removed = cart[id].qty <= 0;
  if(removed) delete cart[id];

  renderCart();
  if(currentCat && currentCat !== 'Pizzas'){
    renderList(currentCat);
  }

  if(name){
    if(removed){
      announce(name + ' removido do carrinho. Total: ' + money(cartTotal()) + '.');
    } else {
      announce(name + (delta > 0 ? ' adicionado' : ' atualizado') + ', quantidade ' + cart[id].qty + '. Total: ' + money(cartTotal()) + '.');
    }
  }
}

function cartCount(){
  return Object.values(cart).reduce((s, i) => s + i.qty, 0);
}
function cartTotal(){
  return Object.values(cart).reduce((s, i) => s + i.qty * i.price, 0);
}

/* ---------- PIX (BR Code) ---------- */
function crc16(payload){
  let crc = 0xFFFF;
  for(let c = 0; c < payload.length; c++){
    crc ^= (payload.charCodeAt(c) << 8);
    for(let i = 0; i < 8; i++){
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
      crc &= 0xFFFF;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}
function emv(id, value){
  return id + value.length.toString().padStart(2, '0') + value;
}
function buildPixPayload(amount){
  const merchantAccount = emv('00','BR.GOV.BCB.PIX') + emv('01', PIX_KEY);
  let payload =
    emv('00','01') +
    emv('26', merchantAccount) +
    emv('52','0000') +
    emv('53','986') +
    emv('54', amount.toFixed(2)) +
    emv('58','BR') +
    emv('59', PIX_NAME.substring(0,25)) +
    emv('60', PIX_CITY.substring(0,15)) +
    emv('62', emv('05','***')) +
    '6304';
  return payload + crc16(payload);
}

function getDeliveryData(){
  return {
    recipient: document.getElementById('deliveryRecipient')?.value.trim() || deliveryAddress.recipient,
    address: document.getElementById('deliveryAddress')?.value.trim() || deliveryAddress.address,
    number: document.getElementById('deliveryNumber')?.value.trim() || deliveryAddress.number,
    complement: document.getElementById('deliveryComplement')?.value.trim() || deliveryAddress.complement,
    neighborhood: document.getElementById('deliveryNeighborhood')?.value.trim() || deliveryAddress.neighborhood
  };
}

function saveDeliveryData(){
  deliveryAddress = getDeliveryData();
}

function isDeliveryAddressValid(){
  if(orderType !== 'delivery') return true;
  saveDeliveryData();
  return Boolean(
    deliveryAddress.recipient &&
    deliveryAddress.address &&
    deliveryAddress.number &&
    deliveryAddress.neighborhood
  );
}

function updateDeliveryFieldsVisibility(){
  const fields = document.getElementById('deliveryFields');
  if(fields) fields.hidden = orderType !== 'delivery';

  document.querySelectorAll('.order-type-tab').forEach(btn => {
    const active = btn.dataset.orderType === orderType;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-checked', active ? 'true' : 'false');
  });
}

function initOrderType(){
  document.querySelectorAll('.order-type-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      saveDeliveryData();
      orderType = btn.dataset.orderType;
      updateDeliveryFieldsVisibility();
      renderCart();
    });
  });

  ['deliveryRecipient','deliveryAddress','deliveryNumber','deliveryComplement','deliveryNeighborhood'].forEach(id => {
    const input = document.getElementById(id);
    input?.addEventListener('input', () => {
      deliveryAddress = getDeliveryData();
    });
  });

  updateDeliveryFieldsVisibility();
}

function renderCart(){
  const badge = document.getElementById('cartBadge');
  const count = cartCount();
  badge.textContent = count;
  badge.hidden = count === 0;

  const body = document.getElementById('cartBody');
  const items = Object.values(cart);

  if(items.length === 0){
    body.innerHTML = '<div class="cart-empty">' +
      '<svg width="40" height="40" viewBox="0 0 24 24" fill="none"><path d="M3 4h2l1.6 9.6a2 2 0 002 1.6h8.4a2 2 0 002-1.9L20 8H6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="19.5" r="1.4" fill="currentColor"/><circle cx="17" cy="19.5" r="1.4" fill="currentColor"/></svg>' +
      '<p>' + tr('cartEmpty') + '<br>' + tr('cartEmptyHint') + '</p>' +
    '</div>';
  } else {
    body.innerHTML = items.map(i => {
      const safeName = i.name.replace(/"/g,'&quot;');
      return '<div class="cart-item">' +
        '<div>' +
          '<div class="cart-item-name">' + i.name + '</div>' +
          '<div class="cart-item-unit">' + money(i.price) + ' ' + tr('each') + '</div>' +
          '<div class="cart-item-controls">' +
            '<button class="cart-qty-btn" data-cart-id="' + i.id + '" data-delta="-1" aria-label="Diminuir quantidade de ' + safeName + '">−</button>' +
            '<span class="cart-qty-num" aria-hidden="true">' + i.qty + '</span>' +
            '<span class="sr-only">' + i.qty + ' ' + (i.qty === 1 ? tr('unit') : tr('units')) + ' de ' + i.name + '</span>' +
            '<button class="cart-qty-btn" data-cart-id="' + i.id + '" data-delta="1" aria-label="Aumentar quantidade de ' + safeName + '">+</button>' +
          '</div>' +
        '</div>' +
        '<div class="cart-item-right">' +
          '<div class="cart-item-total">' + money(i.qty * i.price) + '</div>' +
          '<button class="cart-item-remove" data-cart-remove="' + i.id + '" aria-label="' + tr('removeItem') + ' ' + safeName + '">' + tr('removeItem') + '</button>' +
        '</div>' +
      '</div>';
    }).join('');
  }

  document.getElementById('cartSubtotal').textContent = money(cartTotal());
  updateDeliveryFieldsVisibility();
  ['deliveryRecipient','deliveryAddress','deliveryNumber','deliveryComplement','deliveryNeighborhood'].forEach(id => {
    const input = document.getElementById(id);
    const keyMap = { deliveryRecipient: 'recipient', deliveryAddress: 'address', deliveryNumber: 'number', deliveryComplement: 'complement', deliveryNeighborhood: 'neighborhood' };
    const key = keyMap[id] || id.replace('delivery','').toLowerCase();
    if(input && document.activeElement !== input){
      input.value = deliveryAddress[key] || '';
    }
  });
  document.getElementById('cartCheckout').disabled = items.length === 0;
  renderPayArea();

  body.querySelectorAll('[data-cart-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.cartId;
      const delta = parseInt(btn.dataset.delta, 10);
      addToCart(id, cart[id] ? cart[id].name : null, cart[id] ? cart[id].price : null, delta);
    });
  });
  body.querySelectorAll('[data-cart-remove]').forEach(btn => {
    btn.addEventListener('click', () => {
      delete cart[btn.dataset.cartRemove];
      renderCart();
      if(currentCat && currentCat !== 'Pizzas') renderList(currentCat);
    });
  });
}

/* ---------- ACESSIBILIDADE: FOCO DO CARRINHO ---------- */
let lastFocusedBeforeCart = null;

function announce(msg){
  const region = document.getElementById('a11yStatus');
  if(!region) return;
  region.textContent = '';
  // pequeno atraso garante que leitores de tela percebam a mudança mesmo com o mesmo texto
  setTimeout(() => { region.textContent = msg; }, 50);
}

function getFocusableEls(container){
  const selector = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
  return Array.from(container.querySelectorAll(selector)).filter(el => el.offsetParent !== null);
}

function handleCartKeydown(e){
  if(e.key === 'Escape'){
    e.stopPropagation();
    closeCart();
    return;
  }
  if(e.key !== 'Tab') return;
  const drawer = document.getElementById('cartDrawer');
  const focusable = getFocusableEls(drawer);
  if(focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if(e.shiftKey && document.activeElement === first){
    e.preventDefault();
    last.focus();
  } else if(!e.shiftKey && document.activeElement === last){
    e.preventDefault();
    first.focus();
  }
}

function openCart(){
  lastFocusedBeforeCart = document.activeElement;
  document.getElementById('cartDrawer').classList.add('open');
  document.getElementById('cartOverlay').classList.add('open');
  document.getElementById('cartToggle').setAttribute('aria-expanded', 'true');
  document.addEventListener('keydown', handleCartKeydown);

  // move o foco para dentro do carrinho assim que ele abrir
  requestAnimationFrame(() => {
    const closeBtn = document.getElementById('cartClose');
    const drawer = document.getElementById('cartDrawer');
    (closeBtn || drawer).focus();
  });
}
function closeCart(){
  document.getElementById('cartDrawer').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('open');
  document.getElementById('cartToggle').setAttribute('aria-expanded', 'false');
  document.removeEventListener('keydown', handleCartKeydown);

  // devolve o foco para quem abriu o carrinho
  if(lastFocusedBeforeCart && typeof lastFocusedBeforeCart.focus === 'function'){
    lastFocusedBeforeCart.focus();
  }
  lastFocusedBeforeCart = null;
}

function renderPayArea(){
  document.querySelectorAll('.pay-tab').forEach(b => {
    const active = b.dataset.pay === paymentMethod;
    b.classList.toggle('active', active);
    b.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  const area = document.getElementById('payArea');
  const total = cartTotal();

  if(paymentMethod === 'pix'){
    if(total <= 0){
      area.innerHTML = '<div class="pay-note">' + tr('pixAddItems') + '</div>';
      return;
    }
    const payload = buildPixPayload(total);
    area.innerHTML =
      '<div class="pix-box">' +
        '<div class="pix-amount">' + money(total) + '</div>' +
        '<div id="pixQr"></div>' +
        '<div class="pix-code">' +
          '<input type="text" id="pixCode" value="' + payload + '" readonly>' +
          '<button class="pix-copy" id="pixCopyBtn">' + tr('copy') + '</button>' +
        '</div>' +
        '<div class="pix-hint">' + tr('pixHint') + '</div>' +
      '</div>';

    if(window.QRCode){
      new QRCode(document.getElementById('pixQr'), {
        text: payload, width: 168, height: 168,
        colorDark: '#17140F', colorLight: '#FBF8F0',
        correctLevel: QRCode.CorrectLevel.M
      });
    }

    document.getElementById('pixCopyBtn').addEventListener('click', () => {
      const input = document.getElementById('pixCode');
      input.select();
      input.setSelectionRange(0, 99999);
      if (navigator.clipboard) {
        navigator.clipboard.writeText(payload).catch(() => {});
      }
      const btn = document.getElementById('pixCopyBtn');
      btn.textContent = tr('copied');
      setTimeout(() => { btn.textContent = tr('copy'); }, 1800);
    });
  } else if(paymentMethod === 'cartao'){
    area.innerHTML = '<div class="pay-note">' + tr('cardNote') + '</div>';
  } else {
    area.innerHTML = '<div class="pay-note">' + tr('cashNote') + '</div>';
  }
}

document.getElementById('payTabs').querySelectorAll('.pay-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    paymentMethod = btn.dataset.pay;
    renderPayArea();
  });
});

function buildWhatsAppMessage(){
  const items = Object.values(cart);
  const payLabel = {
    pix: 'Pix',
    cartao: 'Cartão (na entrega/retirada)',
    dinheiro: 'Dinheiro (na entrega/retirada)'
  }[paymentMethod];

  let msg = "Olá! Gostaria de fazer o seguinte pedido:\n\n";
  msg += "Tipo de pedido: " + (orderType === 'delivery' ? 'Delivery' : 'Retirada no local') + "\n";

  if(orderType === 'delivery'){
    saveDeliveryData();
    msg += "Nome de quem vai receber: " + deliveryAddress.recipient + "\n";
    msg += "Endereço: " + deliveryAddress.address + "\n";
    msg += "Número: " + deliveryAddress.number + "\n";
    if(deliveryAddress.complement){
      msg += "Complemento: " + deliveryAddress.complement + "\n";
    }
    msg += "Bairro: " + deliveryAddress.neighborhood + "\n";
  }

  msg += "\nProdutos:\n";
  items.forEach(i => {
    msg += i.qty + "x " + i.name + " — " + money(i.qty * i.price) + "\n";
  });
  msg += "\nTotal: " + money(cartTotal());
  msg += "\nForma de pagamento: " + payLabel;
  return msg;
}

document.getElementById('cartToggle').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('cartOverlay').addEventListener('click', closeCart);
document.getElementById('ctaOpenCart').addEventListener('click', (e) => { e.preventDefault(); openCart(); });
document.getElementById('cartCheckout').addEventListener('click', () => {
  if(cartCount() === 0) return;

  if(!isDeliveryAddressValid()){
    const firstInvalid = [
      document.getElementById('deliveryRecipient'),
      document.getElementById('deliveryAddress'),
      document.getElementById('deliveryNumber'),
      document.getElementById('deliveryNeighborhood')
    ].find(input => input && !input.value.trim());

    firstInvalid?.focus();
    firstInvalid?.reportValidity?.();
    announce('Preencha nome, endereço, número e bairro para continuar.');
    return;
  }

  const text = encodeURIComponent(buildWhatsAppMessage());
  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + text, '_blank', 'noopener,noreferrer');
});

// clique nos itens normais do cardápio (delegação de evento)
document.getElementById('menuList').addEventListener('click', (e) => {
  const chip = e.target.closest('.flavor-chip');
  if(chip){
    e.stopPropagation();
    flavorChoice[chip.dataset.flavorId] = chip.dataset.flavorName;
    renderList(currentCat);
    return;
  }

  const addFlavorBtn = e.target.closest('.btn-add-flavor');
  if(addFlavorBtn){
    e.stopPropagation();
    const baseId = addFlavorBtn.dataset.baseId;
    const flavor = flavorChoice[baseId];
    if(!flavor){
      addFlavorBtn.classList.add('shake');
      setTimeout(() => addFlavorBtn.classList.remove('shake'), 400);
      return;
    }
    const name = addFlavorBtn.dataset.baseName + ' — ' + flavor;
    const price = parseFloat(addFlavorBtn.dataset.price);
    addToCart(baseId + '::' + flavor, name, price, 1);
    return;
  }

  const qtyBtn = e.target.closest('.qty-btn');
  if(qtyBtn){
    e.stopPropagation();
    const id = qtyBtn.dataset.id;
    const delta = qtyBtn.dataset.action === 'inc' ? 1 : -1;
    const name = qtyBtn.dataset.name || (cart[id] ? cart[id].name : null);
    const price = qtyBtn.dataset.price ? parseFloat(qtyBtn.dataset.price) : (cart[id] ? cart[id].price : null);
    addToCart(id, name, price, delta);
    return;
  }
});

let currentCat = Object.keys(MENU)[0];

/* ---------- STATUS ABERTO/FECHADO ---------- */
/* ---------- IDIOMA ---------- */
const UI_TRANSLATIONS = {
  pt:{
    navMenu:'Cardápio',navHow:'Como pedir',navAbout:'Sobre',orderNow:'Pedir agora',cart:'Carrinho',yourOrder:'Seu pedido',subtotal:'Subtotal',checkout:'Finalizar pelo WhatsApp',viewCart:'Ver meu carrinho e pedir',orderType:'Tipo de pedido',delivery:'Delivery',pickup:'Retirada no local',recipientName:'Nome de quem vai receber',recipientPlaceholder:'Nome do cliente',address:'Endereço',number:'Número',complement:'Complemento',neighborhood:'Bairro',optional:'opcional',addressPlaceholder:'Rua, avenida...',numberPlaceholder:'Ex.: 123',complementPlaceholder:'Apto, casa, referência...',neighborhoodPlaceholder:'Seu bairro',
    menuWord:'Cardápio',menuEyebrow:"Cardápio digital · Batata's Burguer",menuTitle:'Escolha a categoria e monte seu pedido.',menuDesc:'Preços conforme cardápio atual — porções indicam peso quando aplicável.',
    howTitle:'Do cardápio até a sua porta.',step1:'Escolha os itens',step1Desc:'Navegue pelas categorias, monte sua combinação de lanche, porção, pizza e bebida.',step2:'Confirme o endereço',step2Desc:'Informe onde entregar e escolha a forma de pagamento — Pix, cartão ou dinheiro na entrega.',step3:'Acompanhe o pedido',step3Desc:'Receba a confirmação e o tempo estimado direto no celular, do preparo até a chegada do motoboy.',aboutTitle1:'Receita de bairro,',aboutTitle2:'ritmo de delivery.',aboutDesc:'Do X-Bacon clássico à Carga Pesada de Alcatra, das porções fartas às pizzas e cervejas geladas — um cardápio grande, pensado para quem quer pedir rápido e comer bem, sem abrir mão da fartura.',statItems:'Itens no cardápio',statCategories:'Categorias completas',statDeliveryTime:'Tempo médio de entrega',statOpenDays:'Abertos por semana',ctaTitle:'Bateu a fome?',ctaEm:'Faça seu pedido em segundos.',orderNowLabel:'Peça agora',howLabel:'Como pedir',aboutLabel:'Sobre a casa',
    statusChecking:'Verificando...',statusOpen:'Aberto agora',statusClosed:'Fechado no momento',statusHours:'Horário',statusHoursValue:'TER–DOM · 18H ÀS 23H30 · FECHADO ÀS SEGUNDAS',statusDelivery:'Delivery',statusDeliveryValue:'~1h30',statusPickup:'Retirada no local',statusPickupValue:'~1h00',statusPayment:'Pagamento',statusPaymentValue:'Pix (QR Code) · Cartão · Dinheiro',
    menuCountItem:'item',menuCountItems:'itens',menuIn:'em',menuSearchIn:'encontrado(s) em',menuNoResults:'Nenhum item encontrado',menuNoResultsHint:'Tente outro nome de lanche.',menuSearchPlaceholder:'Pesquisar no cardápio...',menuSearchClear:'Limpar pesquisa',menuAvailable:'sabores disponíveis no total',pizzaTitle:'Monte sua pizza grande',pizzaIntro:'Escolha até 3 sabores — você pode misturar tradicionais, doces e nobres na mesma pizza. Se houver um sabor nobre, a pizza passa para R$ 70,00.',pizzaPriceFrom:'a partir de, conforme sabores',pizzaPriceSub:'pizza grande · sabor mais caro',pizzaNone:'Nenhum sabor selecionado ainda — escolha',pizzaFlavor:'Sabor',pizzaFlavors:'Sabores',addPizza:'Adicionar pizza ao carrinho',selectHint:'Selecionando',perPizza:'por pizza — a pizza abaixo já mostra as divisões',remove:'Remover',closeCart:'Fechar carrinho',paymentMethod:'Forma de pagamento',card:'Cartão',cash:'Dinheiro',each:'cada',unit:'unidade',units:'unidades',removeItem:'Remover',cartEmpty:'Seu carrinho está vazio.',cartEmptyHint:'Adicione itens do cardápio para começar.',cartNote:'Delivery ~1h30 · Retirada no local ~1h00. A confirmação final do pedido é feita no WhatsApp.',pixAddItems:'Adicione itens ao carrinho para gerar o QR Code Pix.',pixHint:'Escaneie o QR Code ou copie o código Pix “copia e cola” no app do seu banco. Depois, confirme o pagamento pelo WhatsApp.',copy:'Copiar',copied:'Copiado!',cardNote:'Pagamento com cartão (débito ou crédito) direto com o entregador ou na retirada.',cashNote:'Pagamento em dinheiro na entrega ou na retirada. Se precisar de troco, avise no WhatsApp.',themeToDark:'Ativar modo escuro',themeToLight:'Ativar modo claro'
  },
  en:{
    navMenu:'Menu',navHow:'How to order',navAbout:'About',orderNow:'Order now',cart:'Cart',yourOrder:'Your order',subtotal:'Subtotal',checkout:'Finish on WhatsApp',viewCart:'View cart and order',orderType:'Order type',delivery:'Delivery',pickup:'Local pickup',recipientName:'Recipient name',recipientPlaceholder:'Customer name',address:'Address',number:'Number',complement:'Complement',neighborhood:'Neighborhood',optional:'optional',addressPlaceholder:'Street, avenue...',numberPlaceholder:'e.g. 123',complementPlaceholder:'Apt, house, reference...',neighborhoodPlaceholder:'Your neighborhood',
    menuWord:'Menu',menuEyebrow:"Digital menu · Batata's Burguer",menuTitle:'Choose a category and build your order.',menuDesc:'Current menu prices — portions show weight when applicable.',
    howTitle:'From the menu to your door.',step1:'Choose your items',step1Desc:'Browse the categories and build your combination of burger, portion, pizza and drink.',step2:'Confirm your address',step2Desc:'Tell us where to deliver and choose your payment method — Pix, card or cash on delivery.',step3:'Track your order',step3Desc:'Receive confirmation and the estimated time directly on your phone, from preparation to the courier arrival.',aboutTitle1:'Neighborhood flavor,',aboutTitle2:'delivery pace.',aboutDesc:'From the classic X-Bacon to the Alcatra Loaded Burger, generous portions, pizzas and ice-cold beers — a big menu made for those who want to order fast and eat well, without giving up generous portions.',statItems:'Items on the menu',statCategories:'Complete categories',statDeliveryTime:'Average delivery time',statOpenDays:'Open days per week',ctaTitle:'Feeling hungry?',ctaEm:'Place your order in seconds.',orderNowLabel:'Order now',howLabel:'How to order',aboutLabel:'About us',
    statusChecking:'Checking...',statusOpen:'Open now',statusClosed:'Closed right now',statusHours:'Hours',statusHoursValue:'TUE–SUN · 6PM TO 11:30PM · CLOSED ON MONDAYS',statusDelivery:'Delivery',statusDeliveryValue:'~1h30',statusPickup:'Local pickup',statusPickupValue:'~1h00',statusPayment:'Payment',statusPaymentValue:'Pix (QR Code) · Card · Cash',
    menuCountItem:'item',menuCountItems:'items',menuIn:'in',menuSearchIn:'found in',menuNoResults:'No items found',menuNoResultsHint:'Try another snack name.',menuSearchPlaceholder:'Search the menu...',menuSearchClear:'Clear search',menuAvailable:'flavors available in total',pizzaTitle:'Build your large pizza',pizzaIntro:'Choose up to 3 flavors — you can mix traditional, sweet and premium flavors on the same pizza. If there is a premium flavor, the pizza costs R$ 70.00.',pizzaPriceFrom:'starting price, depending on flavors',pizzaPriceSub:'large pizza · highest-priced flavor',pizzaNone:'No flavor selected yet — choose',pizzaFlavor:'Flavor',pizzaFlavors:'Flavors',addPizza:'Add pizza to cart',selectHint:'Selecting',perPizza:'per pizza — the pizza below shows the divisions',remove:'Remove',closeCart:'Close cart',paymentMethod:'Payment method',card:'Card',cash:'Cash',each:'each',unit:'unit',units:'units',removeItem:'Remove',cartEmpty:'Your cart is empty.',cartEmptyHint:'Add items from the menu to get started.',cartNote:'Delivery ~1h30 · Local pickup ~1h00. Final order confirmation is made on WhatsApp.',pixAddItems:'Add items to the cart to generate the Pix QR Code.',pixHint:'Scan the QR Code or copy the Pix code into your bank app. Then confirm the payment via WhatsApp.',copy:'Copy',copied:'Copied!',cardNote:'Pay by debit or credit card directly with the delivery person or at pickup.',cashNote:'Pay in cash at delivery or pickup. If you need change, let us know on WhatsApp.',themeToDark:'Turn on dark mode',themeToLight:'Turn on light mode'
  },
  es:{
    navMenu:'Menú',navHow:'Cómo pedir',navAbout:'Sobre nosotros',orderNow:'Pedir ahora',cart:'Carrito',yourOrder:'Tu pedido',subtotal:'Subtotal',checkout:'Finalizar por WhatsApp',viewCart:'Ver carrito y pedir',orderType:'Tipo de pedido',delivery:'Delivery',pickup:'Retiro en el local',recipientName:'Nombre de quien recibe',recipientPlaceholder:'Nombre del cliente',address:'Dirección',number:'Número',complement:'Complemento',neighborhood:'Barrio',optional:'opcional',addressPlaceholder:'Calle, avenida...',numberPlaceholder:'Ej.: 123',complementPlaceholder:'Apto, casa, referencia...',neighborhoodPlaceholder:'Tu barrio',
    menuWord:'Menú',menuEyebrow:"Menú digital · Batata's Burguer",menuTitle:'Elige una categoría y arma tu pedido.',menuDesc:'Precios del menú actual — las porciones indican el peso cuando corresponde.',
    howTitle:'Del menú hasta tu puerta.',step1:'Elige los productos',step1Desc:'Navega por las categorías y arma tu combinación de hamburguesa, porción, pizza y bebida.',step2:'Confirma la dirección',step2Desc:'Indica dónde entregar y elige la forma de pago — Pix, tarjeta o efectivo en la entrega.',step3:'Sigue tu pedido',step3Desc:'Recibe la confirmación y el tiempo estimado directamente en tu celular, desde la preparación hasta la llegada del repartidor.',aboutTitle1:'Sabor de barrio,',aboutTitle2:'ritmo de delivery.',aboutDesc:'Desde el clásico X-Bacon hasta la Carga Pesada de Alcatra, pasando por porciones abundantes, pizzas y cervezas heladas — un menú grande para quienes quieren pedir rápido y comer bien, sin renunciar a la abundancia.',statItems:'Artículos en el menú',statCategories:'Categorías completas',statDeliveryTime:'Tiempo promedio de entrega',statOpenDays:'Días abiertos por semana',ctaTitle:'¿Te dio hambre?',ctaEm:'Haz tu pedido en segundos.',orderNowLabel:'Pedir ahora',howLabel:'Cómo pedir',aboutLabel:'Sobre nosotros',
    statusChecking:'Verificando...',statusOpen:'Abierto ahora',statusClosed:'Cerrado en este momento',statusHours:'Horario',statusHoursValue:'MAR–DOM · 18:00 A 23:30 · CERRADO LOS LUNES',statusDelivery:'Delivery',statusDeliveryValue:'~1h30',statusPickup:'Retiro en el local',statusPickupValue:'~1h00',statusPayment:'Pago',statusPaymentValue:'Pix (QR Code) · Tarjeta · Efectivo',
    menuCountItem:'artículo',menuCountItems:'artículos',menuIn:'en',menuSearchIn:'encontrado(s) en',menuNoResults:'No se encontraron artículos',menuNoResultsHint:'Prueba con otro nombre de producto.',menuSearchPlaceholder:'Buscar en el menú...',menuSearchClear:'Limpiar búsqueda',menuAvailable:'sabores disponibles en total',pizzaTitle:'Arma tu pizza grande',pizzaIntro:'Elige hasta 3 sabores — puedes mezclar tradicionales, dulces y nobles en la misma pizza. Si hay un sabor noble, la pizza cuesta R$ 70,00.',pizzaPriceFrom:'precio inicial según los sabores',pizzaPriceSub:'pizza grande · sabor más caro',pizzaNone:'Ningún sabor seleccionado — elige',pizzaFlavor:'Sabor',pizzaFlavors:'Sabores',addPizza:'Agregar pizza al carrito',selectHint:'Seleccionando',perPizza:'por pizza — la pizza de abajo muestra las divisiones',remove:'Quitar',closeCart:'Cerrar carrito',paymentMethod:'Forma de pago',card:'Tarjeta',cash:'Efectivo',each:'cada uno',unit:'unidad',units:'unidades',removeItem:'Quitar',cartEmpty:'Tu carrito está vacío.',cartEmptyHint:'Agrega productos del menú para comenzar.',cartNote:'Delivery ~1h30 · Retiro en el local ~1h00. La confirmación final del pedido se realiza por WhatsApp.',pixAddItems:'Agrega productos al carrito para generar el código QR de Pix.',pixHint:'Escanea el código QR o copia el código Pix en la app de tu banco. Luego confirma el pago por WhatsApp.',copy:'Copiar',copied:'¡Copiado!',cardNote:'Pago con tarjeta de débito o crédito directamente con el repartidor o al retirar.',cashNote:'Pago en efectivo en la entrega o al retirar. Si necesitas cambio, avisa por WhatsApp.',themeToDark:'Activar modo oscuro',themeToLight:'Activar modo claro'
  }
};
const PIZZA_GROUP_TRANSLATIONS={pt:{'Sabores Tradicionais':'Sabores Tradicionais','Sabores Doces':'Sabores Doces','Sabores Nobres':'Sabores Nobres','Sabores Doces Nobres':'Sabores Doces Nobres'},en:{'Sabores Tradicionais':'Traditional','Sabores Doces':'Sweet','Sabores Nobres':'Premium','Sabores Doces Nobres':'Premium Sweet'},es:{'Sabores Tradicionais':'Tradicionales','Sabores Doces':'Dulces','Sabores Nobres':'Nobles','Sabores Doces Nobres':'Nobles Dulces'}};
const CATEGORY_TRANSLATIONS={pt:{},en:{'Lanches':'Burgers','Hot Dogs':'Hot Dogs','Porções':'Portions','Pizzas':'Pizzas','Cervejas':'Beers','Bebidas':'Drinks','Sucos':'Juices'},es:{'Lanches':'Hamburguesas','Hot Dogs':'Hot Dogs','Porções':'Porciones','Pizzas':'Pizzas','Cervejas':'Cervezas','Bebidas':'Bebidas','Sucos':'Jugos'}};
function currentLang(){return localStorage.getItem('batatas-lang')||'pt';}
function tr(key){const lang=currentLang();return (UI_TRANSLATIONS[lang]&&UI_TRANSLATIONS[lang][key])||UI_TRANSLATIONS.pt[key]||key;}
function translatedCategory(cat){return CATEGORY_TRANSLATIONS[currentLang()]?.[cat]||cat;}


/* ---------- INGREDIENTES / DESCRIÇÕES DO CARDÁPIO ----------
 * Os nomes dos produtos continuam sempre no idioma original.
 * Apenas descrições, ingredientes e observações descritivas são traduzidos.
 */
const INGREDIENT_TRANSLATIONS = {
  en: [
    ['mais uma porção de', 'plus one portion of'],
    ['uma porção de', 'one portion of'],
    ['porções', 'portions'],
    ['porção', 'portion'],
    ['mais uma', 'plus one'],
    ['mais', 'plus'],
    ['molho de pimenta artesanal', 'artisanal hot sauce'],
    ['molho de pimenta', 'hot sauce'],
    ['molho especial', 'special sauce'],
    ['molho picante', 'spicy sauce'],
    ['creme de leite', 'heavy cream'],
    ['leite condensado', 'condensed milk'],
    ['leite em pó', 'powdered milk'],
    ['chocolate branco', 'white chocolate'],
    ['chocolate preto', 'dark chocolate'],
    ['chocolate', 'chocolate'],
    ['batata palha', 'shoestring potatoes'],
    ['batata frita', 'french fries'],
    ['batata', 'potato'],
    ['carne moída', 'ground beef'],
    ['carne', 'beef'],
    ['frango desfiado', 'shredded chicken'],
    ['frango à passarinho', 'fried chicken pieces'],
    ['frango', 'chicken'],
    ['hambúrgueres', 'burgers'],
    ['hambúrguer', 'burger'],
    ['alcatra picada', 'chopped rump steak'],
    ['alcatra', 'rump steak'],
    ['filé de tilápia', 'tilapia fillet'],
    ['filé', 'steak'],
    ['costela desfiada', 'shredded beef rib'],
    ['costela', 'beef rib'],
    ['calabresa', 'Brazilian sausage'],
    ['salsichas', 'sausages'],
    ['salsicha', 'sausage'],
    ['presunto', 'ham'],
    ['mussarela', 'mozzarella'],
    ['parmesão', 'parmesan'],
    ['provolone', 'provolone'],
    ['queijo artesanal', 'artisan cheese'],
    ['4 queijos', 'four cheeses'],
    ['cinco queijos', 'five cheeses'],
    ['catupiry', 'Catupiry'],
    ['cheddar', 'cheddar'],
    ['bacon', 'bacon'],
    ['ovo de codorna', 'quail egg'],
    ['ovos de codorna', 'quail eggs'],
    ['ovo', 'egg'],
    ['milho', 'corn'],
    ['ervilha', 'peas'],
    ['cebola caramelizada', 'caramelized onion'],
    ['cebola', 'onion'],
    ['alho crocante', 'crispy garlic'],
    ['alho', 'garlic'],
    ['azeite de oliva', 'olive oil'],
    ['azeitona', 'olive'],
    ['alface', 'lettuce'],
    ['tomate seco', 'sun-dried tomato'],
    ['tomate', 'tomato'],
    ['palmito', 'heart of palm'],
    ['pimentão', 'bell pepper'],
    ['pepino', 'cucumber'],
    ['brócolis', 'broccoli'],
    ['champignon', 'mushroom'],
    ['rúcula', 'arugula'],
    ['abacaxi', 'pineapple'],
    ['banana', 'banana'],
    ['morango', 'strawberry'],
    ['manga', 'mango'],
    ['maracujá', 'passion fruit'],
    ['melancia', 'watermelon'],
    ['limão', 'lime'],
    ['coco', 'coconut'],
    ['canela', 'cinnamon'],
    ['goiabada', 'guava paste'],
    ['paçoca', 'peanut candy'],
    ['nutella', 'Nutella'],
    ['granulado', 'sprinkles'],
    ['confete', 'candy sprinkles'],
    ['polenta', 'polenta'],
    ['nuggets de frango', 'chicken nuggets'],
    ['nuggets', 'nuggets'],
    ['linguiça', 'sausage'],
    ['farofa da casa', 'house farofa'],
    ['farofa', 'farofa'],
    ['macarrão', 'pasta'],
    ['cenoura', 'carrot'],
    ['pimentão', 'bell pepper'],
    ['mostarda', 'mustard'],
    ['barbecue', 'barbecue sauce'],
    ['strogonoff de frango', 'chicken stroganoff'],
    ['strogonoff de carne', 'beef stroganoff'],
    ['strogonoff', 'stroganoff'],
    ['purê de batata', 'mashed potato'],
    ['purê', 'mashed potato'],
    ['orégano', 'oregano'],
    ['manjericão', 'basil'],
    ['pimenta', 'pepper'],
    ['azeite', 'olive oil'],
    ['requeijão', 'cream cheese'],
    ['salame', 'salami'],
    ['lombo', 'pork loin'],
    ['pão', 'bun'],
    ['molho', 'sauce'],
    ['e', 'and'],
    ['com', 'with'],
    ['de', 'of'],
    ['c/', 'with ']
  ],
  es: [
    ['mais uma porção de', 'más una porción de'],
    ['uma porção de', 'una porción de'],
    ['porções', 'porciones'],
    ['porção', 'porción'],
    ['mais uma', 'más una'],
    ['mais', 'más'],
    ['molho de pimenta artesanal', 'salsa picante artesanal'],
    ['molho de pimenta', 'salsa picante'],
    ['molho especial', 'salsa especial'],
    ['molho picante', 'salsa picante'],
    ['creme de leite', 'crema de leche'],
    ['leite condensado', 'leche condensada'],
    ['leite em pó', 'leche en polvo'],
    ['chocolate branco', 'chocolate blanco'],
    ['chocolate preto', 'chocolate negro'],
    ['chocolate', 'chocolate'],
    ['batata palha', 'papas paja'],
    ['batata frita', 'papas fritas'],
    ['batata', 'papa'],
    ['carne moída', 'carne molida'],
    ['carne', 'carne de res'],
    ['frango desfiado', 'pollo desmenuzado'],
    ['frango à passarinho', 'pollo frito en trozos'],
    ['frango', 'pollo'],
    ['hambúrgueres', 'hamburguesas'],
    ['hambúrguer', 'hamburguesa'],
    ['alcatra picada', 'alcatra picada'],
    ['alcatra', 'alcatra'],
    ['filé de tilápia', 'filete de tilapia'],
    ['filé', 'filete'],
    ['costela desfiada', 'costilla desmenuzada'],
    ['costela', 'costilla'],
    ['calabresa', 'salchicha calabresa'],
    ['salsichas', 'salchichas'],
    ['salsicha', 'salchicha'],
    ['presunto', 'jamón'],
    ['mussarela', 'mozzarella'],
    ['parmesão', 'parmesano'],
    ['provolone', 'provolone'],
    ['queijo artesanal', 'queso artesanal'],
    ['4 queijos', 'cuatro quesos'],
    ['cinco queijos', 'cinco quesos'],
    ['catupiry', 'Catupiry'],
    ['cheddar', 'cheddar'],
    ['bacon', 'bacon'],
    ['ovo de codorna', 'huevo de codorniz'],
    ['ovos de codorna', 'huevos de codorniz'],
    ['ovo', 'huevo'],
    ['milho', 'maíz'],
    ['ervilha', 'guisantes'],
    ['cebola caramelizada', 'cebolla caramelizada'],
    ['cebola', 'cebolla'],
    ['alho crocante', 'ajo crujiente'],
    ['alho', 'ajo'],
    ['azeite de oliva', 'aceite de oliva'],
    ['azeitona', 'aceituna'],
    ['alface', 'lechuga'],
    ['tomate seco', 'tomate seco'],
    ['tomate', 'tomate'],
    ['palmito', 'palmito'],
    ['pimentão', 'pimiento'],
    ['pepino', 'pepino'],
    ['brócolis', 'brócoli'],
    ['champignon', 'champiñón'],
    ['rúcula', 'rúcula'],
    ['abacaxi', 'piña'],
    ['banana', 'banana'],
    ['morango', 'fresa'],
    ['manga', 'mango'],
    ['maracujá', 'maracuyá'],
    ['melancia', 'sandía'],
    ['limão', 'limón'],
    ['coco', 'coco'],
    ['canela', 'canela'],
    ['goiabada', 'dulce de guayaba'],
    ['paçoca', 'dulce de maní'],
    ['nutella', 'Nutella'],
    ['granulado', 'grageas'],
    ['confete', 'confites'],
    ['polenta', 'polenta'],
    ['nuggets de frango', 'nuggets de pollo'],
    ['nuggets', 'nuggets'],
    ['linguiça', 'salchicha'],
    ['farofa da casa', 'farofa de la casa'],
    ['farofa', 'farofa'],
    ['macarrão', 'pasta'],
    ['cenoura', 'zanahoria'],
    ['mostarda', 'mostaza'],
    ['barbecue', 'salsa barbacoa'],
    ['strogonoff de frango', 'strogonoff de pollo'],
    ['strogonoff de carne', 'strogonoff de carne'],
    ['strogonoff', 'strogonoff'],
    ['purê de batata', 'puré de papa'],
    ['purê', 'puré'],
    ['orégano', 'orégano'],
    ['manjericão', 'albahaca'],
    ['pimenta', 'pimienta'],
    ['azeite', 'aceite de oliva'],
    ['requeijão', 'queso cremoso'],
    ['salame', 'salami'],
    ['lombo', 'lomo de cerdo'],
    ['pão', 'pan'],
    ['molho', 'salsa'],
    ['e', 'y'],
    ['com', 'con'],
    ['de', 'de'],
    ['c/', 'con ']
  ]
};

function translateFoodText(text){
  if(!text || currentLang() === 'pt') return text || '';
  let result = String(text);
  const replacements = INGREDIENT_TRANSLATIONS[currentLang()] || [];
  // Frases maiores primeiro; palavras curtas por último.
  for(const [from, to] of [...replacements].sort((a,b)=>b[0].length-a[0].length)){
    if(from === 'e' || from === 'de' || from === 'com'){
      result = result.replace(new RegExp('\\b' + from + '\\b', 'gi'), to);
    }else{
      result = result.replace(new RegExp(from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), to);
    }
  }
  return result.replace(/\s+/g, ' ').trim();
}

function translatedNote(note){
  if(!note) return '';
  if(currentLang() === 'pt') return note;
  const exact = {
    en:{'inteira':'whole','meia':'half','grande':'large','pequena':'small'},
    es:{'inteira':'entera','meia':'media','grande':'grande','pequena':'pequeña'}
  };
  const lang=currentLang();
  return note.split(' · ').map(part => exact[lang]?.[part] || translateFoodText(part)).join(' · ');
}

// O status também é atualizado quando o idioma muda.
function updateStatus(){
  const now = new Date();
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const open = day !== 1 && minutes >= 18 * 60 && minutes <= 23 * 60 + 30;
  const badge = document.getElementById('statusBadge');
  const text = document.getElementById('statusText');
  if(badge) badge.classList.toggle('closed', !open);
  if(text) text.textContent = open ? tr('statusOpen') : tr('statusClosed');
}

function setLanguage(lang){
  if(!UI_TRANSLATIONS[lang]) lang='pt';
  localStorage.setItem('batatas-lang',lang);
  document.documentElement.lang=lang==='pt'?'pt-BR':lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key=el.dataset.i18n;
    if(UI_TRANSLATIONS[lang][key]) el.textContent=UI_TRANSLATIONS[lang][key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>{
    const key=el.dataset.i18nAria;
    if(UI_TRANSLATIONS[lang][key]) el.setAttribute('aria-label', UI_TRANSLATIONS[lang][key]);
  });
  const searchEl=document.getElementById('menuSearch');
  const clearEl=document.getElementById('menuSearchClear');
  if(searchEl){ searchEl.placeholder=tr('menuSearchPlaceholder'); searchEl.setAttribute('aria-label',tr('menuSearchPlaceholder')); }
  if(clearEl){
    clearEl.setAttribute('aria-label',tr('menuSearchClear'));
    clearEl.title=tr('menuSearchClear');
  }
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if(UI_TRANSLATIONS[lang][key]) el.placeholder = UI_TRANSLATIONS[lang][key];
  });
  updateMenuSearchUI();
  const info={pt:['PT','br'],en:['EN','us'],es:['ES','es']}[lang]||['PT','br'];
  const code=document.getElementById('languageCode');
  const flag=document.getElementById('languageFlag');
  if(code) code.textContent=info[0];
  if(flag) flag.className='fi fi-'+info[1];
  document.querySelectorAll('.language-option').forEach(btn=>btn.classList.toggle('active',btn.dataset.lang===lang));
  renderTabs();
  renderList(currentCat);
  renderCart();
  renderMarquee();
  updateStatus();
}

/* ---------- TEMA (CLARO / ESCURO) ---------- */
function currentTheme(){
  const saved = localStorage.getItem('batatas-theme');
  // Primeira visita: sempre começa no tema claro, independentemente
  // da preferência de tema do sistema operacional/navegador.
  if(saved === 'dark' || saved === 'light') return saved;
  return 'light';
}
function setTheme(theme){
  theme = theme === 'dark' ? 'dark' : 'light';
  localStorage.setItem('batatas-theme', theme);
  if(theme === 'dark'){
    document.documentElement.setAttribute('data-theme','dark');
  }else{
    document.documentElement.removeAttribute('data-theme');
  }
  const btn = document.getElementById('themeToggle');
  if(btn){
    btn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    btn.setAttribute('aria-label', tr(theme === 'dark' ? 'themeToLight' : 'themeToDark'));
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if(metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#241F17' : '#17140F');
}

function initBatatasApp(){
  if(window.__batatasAppInitialized) return;
  window.__batatasAppInitialized = true;

  const dropdown=document.getElementById('languageSelect');
  const trigger=document.getElementById('languageTrigger');
  trigger?.addEventListener('click',()=>{const open=dropdown.classList.toggle('open');trigger.setAttribute('aria-expanded',open?'true':'false');});
  document.querySelectorAll('.language-option').forEach(btn=>btn.addEventListener('click',()=>{setLanguage(btn.dataset.lang);dropdown.classList.remove('open');trigger.setAttribute('aria-expanded','false');}));
  document.addEventListener('click',e=>{if(dropdown&&!dropdown.contains(e.target)){dropdown.classList.remove('open');trigger?.setAttribute('aria-expanded','false');}});
  document.getElementById('themeToggle')?.addEventListener('click',()=>{
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next);
  });
  initMenuSearch();
  initOrderType();
  setLanguage(currentLang());
  setTheme(currentTheme());
  updateStatus();
  window.__batatasStatusInterval = setInterval(updateStatus,60000);
}

initBatatasApp();
export { initBatatasApp };
