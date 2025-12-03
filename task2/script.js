
document.addEventListener('DOMContentLoaded', function(){
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(function(a){
    var href = a.getAttribute('href') || '';
    if(href === path){
      a.classList.add('current');
    }
  });

  var shopList = document.getElementById('shop-list');
  if(shopList){
    var products = [
      {name:'Классический', price:80, weight:60, kcal:240, img:'assets/gal-classic-100x66.jpg'},
      {name:'Сырный', price:95, weight:65, kcal:260, img:'assets/gal-cheese-100x66.jpg'},
      {name:'Шоколадный', price:100, weight:70, kcal:280, img:'assets/gal-choco-100x66.jpg'},
      {name:'С кремом', price:110, weight:75, kcal:300, img:'assets/gal-cream-100x66.jpg'},
      {name:'Миндальный', price:120, weight:75, kcal:310, img:'assets/gal-classic-100x66.jpg'},
      {name:'Ванильный', price:105, weight:68, kcal:290, img:'assets/gal-cheese-100x66.jpg'},
      {name:'С шоколадной крошкой', price:115, weight:72, kcal:305, img:'assets/gal-choco-100x66.jpg'},
      {name:'С изюмом', price:90, weight:66, kcal:265, img:'assets/gal-cream-100x66.jpg'}
    ];
    products.forEach(function(p){
      var card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = '<img src="'+p.img+'" alt="'+p.name+'"><div class="card-body"><h4>'+p.name+'</h4><p>Цена: '+p.price+' ₽<br>Вес: '+p.weight+' г, '+p.kcal+' ккал</p><p><a class="btn" href="shop.html#order">Заказать</a></p></div>';
      shopList.appendChild(card);
    });
  }
});
