const $ = id => document.getElementById(id);
const labels = {
  en:['Language','Currency','Campaign Start','Campaign End','Total Revenue','Avg. Order Value','Lead Response Rate','Prospect Response Rate','Prospects','Leads','Customers','Month','people','Check the dates, amounts and rates. Order value and rates must be positive.'],
  bg:['Език','Валута','Начало на кампанията','Край на кампанията','Общ оборот','Средна поръчка','Процент отговори от потенциални клиенти','Процент отговори от контакти','Контакти','Потенциални клиенти','Клиенти','Месец','души','Проверете датите, сумите и процентите. Средната поръчка и процентите трябва да са над нула.']
};
const icons = ['M2 5h8l2 2h10v3H2z M2 12h20v8H2z','M12 2a5 5 0 1 0 .01 10A5 5 0 0 0 12 2M3 22v-3c0-8 18-8 18 0v3z','M6 3h12v2h5q0 10-8 10l-2 2v2h5v3H6v-3h5v-2l-2-2Q1 15 1 5h5zM6 7H3q1 5 4 5zM18 7l-1 5q3 0 4-5z'];
function render(){
  const locale = $('lang').value;
  document.documentElement.lang = locale;
  const t = labels[locale];
  document.querySelectorAll('label span').forEach((el,i)=>el.textContent=t[i]);
  document.querySelectorAll('i').forEach(el=>el.textContent={USD:'$',EUR:'€',GBP:'£',BGN:'лв.'}[$('money').value]);
  document.querySelectorAll('output').forEach(el=>el.value=Number(el.previousElementSibling.value).toFixed(2)+'%');
  document.querySelectorAll('input[type=range]').forEach(el=>el.style.background=`linear-gradient(to right,#b5bfce ${el.value}%,#4b586a ${el.value}%)`);
  const data = forecast(...['target','order','lead','prospect'].map(id=>$(id).valueAsNumber));
  const months = duration($('start').value,$('end').value);
  $('cards').replaceChildren();
  $('chart').replaceChildren();
  if (!data || !months) {
    $('chart').textContent=t[13];
    return;
  }
  $('cards').innerHTML=data.map((n,i)=>{
    const pct = data[0] ? +(100*n/data[0]).toFixed(2) : 0;
    return `<article><div><svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="${icons[i]}"/></svg>${t[i+8]}<strong>${pct}%</strong></div><b>${n.toLocaleString(locale)}</b><meter min="0" max="100" value="${pct}" aria-label="${t[i+8]}"></meter></article>`;
  }).join('');
  draw(data,months,t,locale);
}
document.querySelector('main').addEventListener('input',render);
render();

function draw(data,months,t,locale){
  const count=Math.min(12,months);
  const max=data[0] || 1;
  let rows='';
  for(let i=1;i<=count;i++){
    const m=Math.ceil(months*i/count);
    const values=data.map(n=>Math.round(n*m/months));
    const details=[t[11]+' #'+m,...values.map((n,j)=>t[8+j]+': '+n.toLocaleString(locale))].join('\n');
    rows+=`<button aria-label="${details}" data-tip="${details}"><small>${m}</small>${values.map(n=>`<em style="width:${100*n/max}%"></em>`).join('')}</button>`;
  }
  const step=10**Math.floor(Math.log10(max/5));
  const tick=Math.max(1,Math.round(max/6/step)*step);
  let axis='';
  for(let n=0;n<=max;n+=tick){
    axis+=`<small style="left:${100*n/max}%">${Intl.NumberFormat(locale,{notation:'compact'}).format(n)} <span>${t[12]}</span></small>`;
  }
  $('chart').innerHTML=`<aside>${t[11]}</aside><div class="plot" style="--step:${100*tick/max}%">${rows}<footer>${axis}</footer></div>`;
}
