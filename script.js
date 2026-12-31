const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});

document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(item=>item.classList.remove('active'));
  button.classList.add('active');
  const filter=button.dataset.filter;
  document.querySelectorAll('.product').forEach(product=>{product.hidden=filter!=='all'&&product.dataset.category!==filter;});
}));

const toast=document.querySelector('.toast');
document.querySelectorAll('.add-button').forEach(button=>button.addEventListener('click',()=>{
  const product=button.dataset.product;
  toast.textContent=`${product}: connect your checkout or replace this button with your shop link.`;
  toast.classList.add('show');
  window.clearTimeout(window.__toastTimer);
  window.__toastTimer=window.setTimeout(()=>toast.classList.remove('show'),3500);
}));
