(()=>{
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)];
const {cases,services}={"services":[["Лендинги","На одной странице расскажу об услуге и покажу примеры, чтобы клиенту было проще оставить заявку.","ivan","Иван Захаров  /  Сайт ведущего"],["Интернет-магазины","Соберу каталог с фильтрами, карточки товаров и корзину. Подключу оплату и доставку.","serum","Интернет-магазин косметики  /  Каталог и заказ"],["Платформы для обучения","Настрою продажу курса и личный кабинет. После оплаты ученику автоматически откроются уроки.","brows","Brow Room  /  От оплаты до первого урока"],["SEO-продвижение","Соберу поисковые запросы и подготовлю страницы, на которые смогут прийти ваши клиенты.","auto","Пример для автоподбора  /  Структура страниц"]],"cases":[["Brow Room","Платформа для обучения","Автоматизировать продажу курса и выдачу доступа к урокам.","Связали выбор тарифа, оплату и личный кабинет ученика.","После оплаты можно сразу перейти к урокам. Автору курса больше не нужно выдавать доступ вручную."],["Ирина Шафеева","Многостраничный сайт","Объединить частные консультации и обучение на одном сайте.","Отдельно показали форматы работы с Ириной и программу курса. Уроки собрали в личном кабинете.","Новый посетитель может выбрать консультацию или курс. Ученик возвращается к занятиям через свой кабинет."],["Магазин косметики","Интернет-магазин","Дать покупателю возможность выбрать средство и оформить заказ на сайте.","Собрали каталог, карточки товаров и корзину. В одном месте показали, как выбрать и заказать товар.","Покупателю доступен весь путь от знакомства со средством до заказа. Владелец может обновлять ассортимент."],["Иван Захаров","Лендинг ведущего","Помочь заказчикам понять, подходит ли им стиль ведущего.","Сделали фотографии с реальных мероприятий основой сайта. Показали, как Иван работает с разными форматами.","Клиенты могут заранее увидеть атмосферу праздника. Сайт вошёл в подборку Made on Tilda."]]}
;
const dock=$('#dock'), panel=$('#panel'),toggle=$('#toggle');
function menu(open){
 panel.inert=!open;
 toggle.setAttribute('aria-expanded',String(open));
 toggle.querySelector('span').textContent=open?'Закрыть':'Меню';
}
toggle.addEventListener('click',()=>menu(panel.inert));
document.addEventListener('pointerdown',e=>{if(!dock.contains(e.target))menu(false)});
panel.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.inert){menu(false);toggle.focus()}});
toggle.addEventListener('keydown',e=>{if(e.key==='Tab'&&!panel.inert&&!e.shiftKey){e.preventDefault();panel.querySelector('a').focus()}});
dock.addEventListener('focusout',e=>{if(e.relatedTarget&&!dock.contains(e.relatedTarget))menu(false)});
const story=$('.story'),intro=$('.intro'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=0,goal=0,last=0,frame=0;
const clamp=t=>Math.max(0,Math.min(1,t));
function smooth(a,b,v){let x=clamp((v-a)/(b-a));return x*x*(3-2*x)}
function tick(time){
 const f=1-Math.exp(-Math.min((time-last)||16,55)*.018);last=time;
 current+=(goal-current)*f;
 if(Math.abs(goal-current)<.0002)current=goal;
 let p=smooth(.04,.96,current);
 story.style.setProperty('--p',p);
 story.style.setProperty('--a',1-smooth(.09,.56,p));
 story.style.setProperty('--b',smooth(.39,.92,p));
 intro.inert=!reduced.matches&&p>.52;
 frame=current===goal?0:requestAnimationFrame(tick);
}
function scroll(){
 goal=reduced.matches?0:clamp(-story.getBoundingClientRect().top/Math.max(1,story.offsetHeight-$('.pin').offsetHeight));
 if(!frame&&goal!==current)frame=requestAnimationFrame(tick);
}
window.addEventListener('scroll',scroll,{passive:true});
window.addEventListener('resize',scroll);reduced.addEventListener('change',scroll);scroll();
const controls=all('.service-list button'),examples=all('.sample');
function select(i){
 $('.service-list').style.setProperty('--index',i);
 $('#desc').textContent=services[i][1];
 controls.forEach((b,j)=>{b.setAttribute('aria-pressed',String(i===j));examples[j].classList.toggle('active',i===j);examples[j].inert=i!==j});
}
controls.forEach((el,i)=>{
 el.onclick=()=>select(i);
 el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select(i)});
 el.onkeydown=e=>{if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();let next=(i+(e.key==='ArrowDown'?1:3))%4;controls[next].focus();select(next)}}
});
const view=$('#case-view'),box=$('#case-body');
function openCase(i){
 let [name,kind,goal,work,result]=cases[i],next=(i+1)%cases.length;
 box.innerHTML='<small>'+kind+' &nbsp; / &nbsp; 0'+(i+1)+' из 04</small><h2>'+name+'</h2>'+
 '<img src="assets/'+['brows','rod','serum','ivan'][i]+'.webp" alt="'+name+'">'+
 [goal,work,result].map((str,k)=>'<article><h3>'+['Задача','Что сделали','Результат'][k]+'</h3><p>'+str+'</p></article>').join('')+
 '<button class="next-case">Следующий проект <span>'+cases[next][0]+' →</span></button><a href="#contact" class="cta">Обсудить похожий проект</a>';
 box.querySelector('.next-case').onclick=()=>openCase(next);
 box.querySelector('a').onclick=()=>view.close();
 if(!view.open)view.showModal();view.scrollTop=0;view.querySelector('button').focus({preventScroll:true});
}
all('.project').forEach((el,i)=>el.onclick=()=>openCase(i));
$('#all').onclick=()=>{box.innerHTML='<small>Портфолио</small><h2>Все проекты</h2>'+cases.map(([a,b],i)=>'<button class="next-case" data-k="'+i+'">'+a+' <span>↗</span></button>').join('')+'<button class="next-case" data-k="4">SEVUDM Auto <span>↗</span></button>';
 all('[data-k]').forEach((b,i)=>b.onclick=()=>{if(i===4){box.innerHTML='<small>Каталог автомобилей</small><h2>SEVUDM Auto</h2><img src="assets/auto.webp" alt="Каталог автомобилей"><article><h3>Задача</h3><p>Упростить выбор автомобиля для покупателей и управление каталогом для сотрудников.</p></article><button class="next-case">Следующий проект <span>Brow Room →</span></button>';box.querySelector('button').onclick=()=>openCase(0);view.scrollTop=0}else openCase(i)});
 view.showModal();view.scrollTop=0;
};
view.querySelector('.close-case').onclick=()=>view.close();
view.addEventListener('click',e=>{if(e.target===view){let r=view.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)view.close()}});
all('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open&&!reduced.matches)d.querySelector('p').animate([{opacity:0,transform:'translateY(-5px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'})}));
})();
