let bagItems;

 
onLoad();
function onLoad(){
let  bagItemsstr = localStorage.getItem("bagItems");
bagItems = bagItemsstr ? JSON.parse(bagItemsstr) : [];
displayItemsOnHomePage();
displayBagIconCount()
}
function addtoBag(itemid) {

  bagItems.push(itemid);
  localStorage.setItem("bagItems", JSON.stringify(bagItems));
  displayBagIconCount();
}
 

function displayBagIconCount() {
  let bagIconCountElement = document.querySelector(".bag-item-count");
  if(bagItems.length >0){
     bagIconCountElement.style.visibility = 'visible';
  bagIconCountElement.innerText = bagItems.length;
}else{
  bagIconCountElement.style.visibility = 'hidden';
}
}





function displayItemsOnHomePage() {
  let itemsContainerElement = document.querySelector(".items-container");
  

 
 innerHtml = '';
 items.forEach(item => {
  innerHtml += ` <div class="item-container">
  <img class="item-image" src="${item.image}" alt="item1">
  <div class="rating">
                    ${item.rating.stars} ⭐ | ${item.rating.count}
                </div>
                <div class="company-name">
                    ${item.company}
                </div>
  <div class="item-name">${item.item_name}</div>
                <div class="price">
                    <span class="current-price">RS ${item.current_price}</span>
                    <span class="original-price">RS ${item.original_price}</span>
                    <span class="discount-percentage">(${item. discount_percentage}% OFF)</span>

</div>
<button class="btn-add-bag" onclick="addtoBag(${item.id})">ADD TO BAG</button>

</div>`
 });

itemsContainerElement.innerHTML = innerHtml;
}
