import{s as F,r as N,p as O}from"./server.browser-rAMDWieH.js";import{j as $}from"./jsx-runtime-CKrituN3.js";/* empty css                  */import"./index-Chmavs8-.js";const M={id:{control:"text",description:"Unique identifier to associate it with a form field label"},checked:{control:"boolean",description:"Show the checkbox as checked"},indeterminate:{control:"boolean",description:"Show the checkbox as indeterminate"},state:{control:{type:"select"},options:["default","hover","focus-visible","disabled","invalid"],description:"Show the checkbox in a specific state"}},p=({id:l,checked:a,indeterminate:s,state:r="default"})=>{const u=["nijmegen-checkbox",r!=="default"&&`nijmegen-checkbox--${r}`].filter(Boolean).join(" ");return $.jsx("input",{ref:m=>{m&&(m.indeterminate=!!s)},type:"checkbox",id:l,className:u,defaultChecked:a,disabled:r==="disabled"||void 0,"aria-invalid":r==="invalid"||void 0},`${a}-${s}`)};try{p.displayName="CheckboxStory",p.__docgenInfo={description:"",displayName:"CheckboxStory",props:{id:{defaultValue:null,description:"",name:"id",required:!1,type:{name:"string"}},checked:{defaultValue:null,description:"",name:"checked",required:!1,type:{name:"boolean"}},indeterminate:{defaultValue:null,description:"",name:"indeterminate",required:!1,type:{name:"boolean"}},state:{defaultValue:{value:"default"},description:"",name:"state",required:!1,type:{name:"enum",value:[{value:'"disabled"'},{value:'"default"'},{value:'"hover"'},{value:'"focus-visible"'},{value:'"invalid"'}]}}}}}catch{}const z={title:"Components/Checkbox/Html Implementation",id:"html-checkbox",component:p,argTypes:M,args:{},parameters:{status:{type:"BETA"},docs:{source:{transform:(l,a)=>{var r,u;const s=typeof a.component=="function"?a.component:typeof((r=a.component)==null?void 0:r.render)=="function"?(u=a.component)==null?void 0:u.render:null;return s?F.format(N(s(a.args)),{parser:"babel",plugins:[O]}):l}}}}},e={args:{id:"9b9c09db-940b-4637-bf23-e9219faf8e53",checked:!1,indeterminate:!1,state:"default"}},t={args:{...e.args,checked:!0}},o={args:{...e.args,indeterminate:!0}},n={args:{...e.args,state:"hover"}},c={args:{...e.args,state:"focus-visible"}},i={args:{...e.args,state:"disabled"}},d={args:{...e.args,state:"invalid"}};var f,b,g;e.parameters={...e.parameters,docs:{...(f=e.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: {
    id: '9b9c09db-940b-4637-bf23-e9219faf8e53',
    checked: false,
    indeterminate: false,
    state: 'default'
  }
}`,...(g=(b=e.parameters)==null?void 0:b.docs)==null?void 0:g.source}}};var h,v,k;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    checked: true
  }
}`,...(k=(v=t.parameters)==null?void 0:v.docs)==null?void 0:k.source}}};var S,x,y;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    indeterminate: true
  }
}`,...(y=(x=o.parameters)==null?void 0:x.docs)==null?void 0:y.source}}};var _,D,j;n.parameters={...n.parameters,docs:{...(_=n.parameters)==null?void 0:_.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    state: 'hover'
  }
}`,...(j=(D=n.parameters)==null?void 0:D.docs)==null?void 0:j.source}}};var I,C,V;c.parameters={...c.parameters,docs:{...(I=c.parameters)==null?void 0:I.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    state: 'focus-visible'
  }
}`,...(V=(C=c.parameters)==null?void 0:C.docs)==null?void 0:V.source}}};var q,w,B;i.parameters={...i.parameters,docs:{...(q=i.parameters)==null?void 0:q.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    state: 'disabled'
  }
}`,...(B=(w=i.parameters)==null?void 0:w.docs)==null?void 0:B.source}}};var E,H,T;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    state: 'invalid'
  }
}`,...(T=(H=d.parameters)==null?void 0:H.docs)==null?void 0:T.source}}};const A=["Default","Checked","Indeterminate","Hover","FocusVisible","Disabled","Invalid"],J=Object.freeze(Object.defineProperty({__proto__:null,Checked:t,Default:e,Disabled:i,FocusVisible:c,Hover:n,Indeterminate:o,Invalid:d,__namedExportsOrder:A,default:z},Symbol.toStringTag,{value:"Module"}));export{t as C,e as D,c as F,n as H,o as I,i as a,d as b,J as c};
