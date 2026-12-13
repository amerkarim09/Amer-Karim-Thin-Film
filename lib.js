(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.FilmLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
const MIN=380,MAX=750;
function colour(l){
  if(l<450)return 'بنفسجي';
  if(l<495)return 'أزرق';
  if(l<570)return 'أخضر';
  if(l<590)return 'أصفر';
  if(l<620)return 'برتقالي';
  return 'أحمر';
}
function thickness(index,lambda){
  const N=num(index,'معامل انكسار الفيلم'),L=num(lambda,'طول الموجة');
  if(N<=1)throw Error('معامل انكسار الفيلم يجب أن يكون أكبر من واحد، فهو فيلم في الهواء.');
  if(L<=0)throw Error('طول الموجة يجب أن يكون أكبر من صفر.');
  const orders=[0,1,2].map(m=>({m,t:(m+0.5)*L/(2*N)}));
  return {orders,first:orders[0].t,optical:2*N*orders[0].t};
}
function colours(index,thick){
  const N=num(index,'معامل انكسار الفيلم'),T=num(thick,'سمك الفيلم');
  if(N<=1)throw Error('معامل انكسار الفيلم يجب أن يكون أكبر من واحد، فهو فيلم في الهواء.');
  if(T<=0)throw Error('سمك الفيلم يجب أن يكون أكبر من صفر.');
  const path=2*N*T,constructive=[],destructive=[];
  for(let m=0;m<12;m++){const l=path/(m+0.5);if(l>=MIN&&l<=MAX)constructive.push({m,lambda:l,colour:colour(l)});}
  for(let m=1;m<12;m++){const l=path/m;if(l>=MIN&&l<=MAX)destructive.push({m,lambda:l,colour:colour(l)});}
  return {path,constructive,destructive};
}
function coating(glass,coat,lambda){
  const G=num(glass,'معامل انكسار الزجاج'),C=num(coat,'معامل انكسار الطلاء'),L=num(lambda,'طول الموجة');
  if(G<=1)throw Error('معامل انكسار الزجاج يجب أن يكون أكبر من واحد.');
  if(C<=1)throw Error('معامل انكسار الطلاء يجب أن يكون أكبر من واحد.');
  if(L<=0)throw Error('طول الموجة يجب أن يكون أكبر من صفر.');
  const ideal=Math.sqrt(G),quarter=L/(4*C),c2=C*C,reflectance=((c2-G)/(c2+G))**2;
  return {ideal,quarter,reflectance,percent:reflectance*100,gap:Math.abs(C-ideal)};
}
return {thickness,colours,coating,fmt};
}));
