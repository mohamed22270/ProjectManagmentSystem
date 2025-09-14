// عناصر
const title = document.getElementById("title");
const price = document.getElementById("price");
const taxes = document.getElementById("taxes");
const ads = document.getElementById("ads");
const discount = document.getElementById("discount");
const total = document.getElementById("total");
const count = document.getElementById("count");
const category = document.getElementById("category");
const create = document.getElementById("create");
const search = document.getElementById("search");
const tbody  = document.getElementById("tbody");
const modeBtn = document.getElementById("mode");

let mood = "create";
let tmpIndex;
let dataPro = localStorage.product ? JSON.parse(localStorage.product) : [];

// إجمالي (Total)
function getTotal(){
  if(price.value){
    const result = (+price.value||0) + (+taxes.value||0) + (+ads.value||0) - (+discount.value||0);
    total.textContent = "Total: " + result;
  }else{
    total.textContent = "Total:";
  }
}
[price,taxes,ads,discount].forEach(el=>el.addEventListener("input",getTotal));

// إنشاء/تحديث
create.addEventListener("click", ()=>{
  const obj = {
    title: title.value.trim(),
    price: price.value.trim(),
    taxes: taxes.value.trim(),
    ads: ads.value.trim(),
    discount: discount.value.trim(),
    total: total.textContent.replace("Total: ","").trim(),
    count: +count.value || 1,
    category: category.value.trim()
  };
  if(obj.title && obj.price && obj.category){
    if(mood==="create"){
      for(let i=0;i<obj.count;i++) dataPro.push({...obj});
    }else{
      dataPro[tmpIndex] = {...obj};
      mood="create"; create.textContent="Create";
      count.style.display="block";
    }
    clear();
    localStorage.product = JSON.stringify(dataPro);
    render();
  }
});

function clear(){
  [title,price,taxes,ads,discount,count,category].forEach(el=>el.value="");
  getTotal();
}

function render(){
  getTotal();
  tbody.innerHTML = dataPro.map((p,i)=>`
    <tr>
      <td>${i+1}</td>
      <td>${escapeHTML(p.title)}</td>
      <td>${p.price}</td>
      <td>${p.taxes}</td>
      <td>${p.ads}</td>
      <td>${p.discount}</td>
      <td>${p.total}</td>
      <td>${escapeHTML(p.category)}</td>
      <td><button onclick="updateData(${i})">Update</button></td>
      <td><button onclick="deleteData(${i})">Delete</button></td>
    </tr>
  `).join("");
}
render();

window.deleteData = (i)=>{
  dataPro.splice(i,1);
  localStorage.product = JSON.stringify(dataPro);
  render();
};

window.updateData = (i)=>{
  const p = dataPro[i];
  title.value = p.title; price.value = p.price;
  taxes.value = p.taxes; ads.value = p.ads;
  discount.value = p.discount; category.value = p.category;
  count.style.display="none"; getTotal();
  create.textContent="Update"; mood="update"; tmpIndex=i;
};

// بحث
window.searchData = (key)=>{
  const v = search.value.toLowerCase();
  tbody.innerHTML = dataPro
  .map((p,i)=>({p,i}))
  .filter(({p})=> String(p[key]||"").toLowerCase().includes(v))
  .map(({p,i})=>`
    <tr>
      <td>${i+1}</td>
      <td>${escapeHTML(p.title)}</td>
      <td>${p.price}</td>
      <td>${p.taxes}</td>
      <td>${p.ads}</td>
      <td>${p.discount}</td>
      <td>${p.total}</td>
      <td>${escapeHTML(p.category)}</td>
      <td><button onclick="updateData(${i})">Update</button></td>
      <td><button onclick="deleteData(${i})">Delete</button></td>
    </tr>`).join("");
};

// زر Mode (مجرد تأثير بصري بسيط هنا)
modeBtn.addEventListener("click", ()=>{
  document.querySelector(".wrap").classList.toggle("pulse");
});

// فلتر أمان نصي بسيط
function escapeHTML(s){return String(s).replace(/[&<>"']/g,m=>({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m]))}