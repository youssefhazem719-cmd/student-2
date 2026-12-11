
const sidebar=document.getElementById('sidebar');
const menuToggle=document.getElementById('menuToggle');
if(menuToggle) menuToggle.addEventListener('click',()=>sidebar.classList.toggle('open'));
document.addEventListener('click',e=>{if(sidebar&&sidebar.classList.contains('open')&&!sidebar.contains(e.target)&&!e.target.closest('#menuToggle'))sidebar.classList.remove('open')});

const dateEl=document.getElementById('todayDate');
if(dateEl) dateEl.textContent=new Intl.DateTimeFormat('ar-EG',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());

let toastTimer;
function showToast(message){const toast=document.getElementById('toast');if(!toast)return;toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2600)}
document.querySelectorAll('[data-toast]').forEach(btn=>btn.addEventListener('click',()=>showToast(btn.dataset.toast)));
document.querySelectorAll('.icon-btn').forEach(btn=>btn.addEventListener('click',()=>showToast('أضف رابط الملف الحقيقي لتفعيل التنزيل.')));

document.querySelectorAll('[data-filter]').forEach(input=>{
 const selector=input.dataset.filter;
 input.addEventListener('input',()=>{
  const query=input.value.trim().toLowerCase();
  document.querySelectorAll(selector).forEach(item=>item.style.display=item.textContent.toLowerCase().includes(query)?'':'none');
 });
});
function filterCards(selectId, selector, dataKey){
 const select=document.getElementById(selectId);if(!select)return;
 select.addEventListener('change',()=>document.querySelectorAll(selector).forEach(card=>card.style.display=select.value==='all'||card.dataset[dataKey]===select.value?'':'none'));
}
filterCards('courseFilter','.course-card','status');
filterCards('materialFilter','.material-row','type');
filterCards('lectureFilter','.lecture-card','status');

const postForm=document.getElementById('postForm');
if(postForm)postForm.addEventListener('submit',e=>{
 e.preventDefault();const field=document.getElementById('postText');const value=field.value.trim();if(!value)return;
 const article=document.createElement('article');article.className='panel post';
 const author=document.createElement('div');author.className='post-author';
 const avatar=document.createElement('div');avatar.className='avatar';avatar.textContent='Y';
 const who=document.createElement('div');const name=document.createElement('b');name.textContent='Youssef Hazem';const time=document.createElement('small');time.textContent='طالب · الآن';who.append(name,time);author.append(avatar,who);
 const paragraph=document.createElement('p');paragraph.textContent=value;
 const actions=document.createElement('div');actions.className='post-actions';actions.innerHTML='<button class="like-btn">♡ إعجاب <span>0</span></button><button class="comment-btn">◌ تعليق</button>';
 article.append(author,paragraph,actions);document.getElementById('posts').prepend(article);field.value='';showToast('تمت إضافة المشاركة في العرض التجريبي.');
});
document.querySelectorAll('.like-btn').forEach(btn=>btn.addEventListener('click',()=>{const count=btn.querySelector('span');if(count)count.textContent=Number(count.textContent)+1;btn.style.color='#58d9e4'}));
const upload=document.getElementById('uploadDemo');if(upload)upload.addEventListener('click',()=>showToast('واجهة تجريبية: اربط زر الإضافة برفع الملفات في الخلفية.'));
const globalSearch=document.getElementById('globalSearch');if(globalSearch)globalSearch.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.value.trim())showToast('استخدم مربع البحث داخل الصفحة للبحث في محتواها.')});
