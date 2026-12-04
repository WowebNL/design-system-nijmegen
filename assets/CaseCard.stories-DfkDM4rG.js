import{j as e}from"./jsx-runtime-CKrituN3.js";import{s as D,r as T,p as V}from"./server.browser-rAMDWieH.js";/* empty css                  */const k={title:{name:"Title",control:"text"},subtitle:{name:"Subtitle",control:"text"},href:{name:"URL",control:"text"},archived:{name:"Archived",control:"boolean"},state:{name:"State",control:{type:"select"},options:["default","hover","focus-visible","active"]}},m=({title:r,subtitle:s,href:l,archived:d,state:t="default"})=>{const A=["nijmegen-case-card",d&&"nijmegen-case-card--archived",t!=="default"&&`nijmegen-case-card--${t}`].filter(Boolean).join(" ");return e.jsx("div",{className:A,children:e.jsxs("div",{className:"nijmegen-case-card__wrapper",children:[e.jsx("div",{className:"nijmegen-case-card__background"}),e.jsxs("div",{children:[e.jsx("p",{className:"nl-paragraph nijmegen-case-card__title",children:r}),e.jsx("p",{className:"nl-paragraph nijmegen-case-card__subtitle",children:s})]}),e.jsxs("div",{className:"nijmegen-case-card__footer",children:[e.jsx("div",{className:"nijmegen-case-card__context"}),e.jsx("a",{className:"nl-link nijmegen-case-card__action",href:l,"aria-label":r,children:e.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",width:"1em",height:"1em",fill:"none",viewBox:"0 0 24 24",className:"nijmegen-icon nijmegen-case-card__arrow",focusable:"false","aria-hidden":"true",shapeRendering:"auto",children:e.jsx("path",{fill:"currentColor",d:"M12.293 5.293a1 1 0 0 1 1.414 0l6 6a1 1 0 0 1 0 1.414l-6 6a1 1 0 0 1-1.414-1.414L16.586 13H5a1 1 0 1 1 0-2h11.586l-4.293-4.293a1 1 0 0 1 0-1.414"})})})]})]})})};try{m.displayName="CaseCardStory",m.__docgenInfo={description:"",displayName:"CaseCardStory",props:{title:{defaultValue:null,description:"",name:"title",required:!1,type:{name:"string"}},subtitle:{defaultValue:null,description:"",name:"subtitle",required:!1,type:{name:"string"}},href:{defaultValue:null,description:"",name:"href",required:!1,type:{name:"string"}},archived:{defaultValue:null,description:"",name:"archived",required:!1,type:{name:"boolean"}},state:{defaultValue:{value:"default"},description:"",name:"state",required:!1,type:{name:"enum",value:[{value:'"default"'},{value:'"hover"'},{value:'"focus-visible"'},{value:'"active"'}]}}}}}catch{}const q={title:"Components/Case card/Html Implementation",id:"html-case-card",argTypes:k,component:m,args:{},decorators:[r=>e.jsx("div",{style:{maxWidth:"360px"},children:e.jsx(r,{})})],parameters:{status:{type:"BETA"},docs:{source:{transform:(r,s)=>{var d,t;const l=typeof s.component=="function"?s.component:typeof((d=s.component)==null?void 0:d.render)=="function"?(t=s.component)==null?void 0:t.render:null;return l?D.format(T(l(s.args)),{parser:"babel",plugins:[V]}):r}}}}},a={args:{title:"Shrimp and Chorizo Paella",subtitle:"This impressive paella is a perfect party dish and a fun meal to cook.",href:"#",archived:!1,state:"default"}},n={args:{...a.args,archived:!0}},c={args:{...a.args,state:"hover"}},o={args:{...a.args,state:"focus-visible"}},i={args:{...a.args,state:"active"}};var u,p,f;a.parameters={...a.parameters,docs:{...(u=a.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    title: 'Shrimp and Chorizo Paella',
    subtitle: 'This impressive paella is a perfect party dish and a fun meal to cook.',
    href: '#',
    archived: false,
    state: 'default'
  }
}`,...(f=(p=a.parameters)==null?void 0:p.docs)==null?void 0:f.source}}};var g,h,v;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    archived: true
  }
}`,...(v=(h=n.parameters)==null?void 0:h.docs)==null?void 0:v.source}}};var j,_,b;c.parameters={...c.parameters,docs:{...(j=c.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    state: 'hover'
  }
}`,...(b=(_=c.parameters)==null?void 0:_.docs)==null?void 0:b.source}}};var x,y,S;o.parameters={...o.parameters,docs:{...(x=o.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    state: 'focus-visible'
  }
}`,...(S=(y=o.parameters)==null?void 0:y.docs)==null?void 0:S.source}}};var N,C,w;i.parameters={...i.parameters,docs:{...(N=i.parameters)==null?void 0:N.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    state: 'active'
  }
}`,...(w=(C=i.parameters)==null?void 0:C.docs)==null?void 0:w.source}}};const H=["Default","Archived","Hover","FocusVisible","Active"],F=Object.freeze(Object.defineProperty({__proto__:null,Active:i,Archived:n,Default:a,FocusVisible:o,Hover:c,__namedExportsOrder:H,default:q},Symbol.toStringTag,{value:"Module"}));export{n as A,F as C,a as D,o as F,c as H,i as a};
