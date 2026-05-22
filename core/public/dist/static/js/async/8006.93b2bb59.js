"use strict";(self.webpackChunkfrontend=self.webpackChunkfrontend||[]).push([["8006"],{47399(e,t,a){a.d(t,{FI:()=>k,GA:()=>m,MX:()=>s,VP:()=>p,XZ:()=>c,_S:()=>h,lC:()=>u,oc:()=>v,p0:()=>f,pS:()=>o,u3:()=>l,vq:()=>d});var r=a(53626),n=a(12189);let{t:i}=r.Ru.global;function l(e){return n.K.get("/batch_mail/task/list",{params:e})}function o(e){return n.K.get("/batch_mail/task/stat_chart",{params:e})}function s(e){return n.K.get("/batch_mail/task/find",{params:e})}function c(e){return n.K.post("/batch_mail/task/create",e,{fetchOptions:{loading:i("market.task.loading.creating"),successMessage:!0}})}function u(e){return n.K.post("/batch_mail/task/update",e,{fetchOptions:{loading:i("market.task.loading.updating"),successMessage:!0}})}function d(e){return n.K.post("/batch_mail/task/delete",e,{fetchOptions:{loading:i("market.task.loading.deleting"),successMessage:!0}})}function m(e){return n.K.post("/batch_mail/task/pause",e,{fetchOptions:{loading:i("market.task.loading.pausing"),successMessage:!0}})}function p(e){return n.K.post("/batch_mail/task/resume",e,{fetchOptions:{loading:i("market.task.loading.resuming"),successMessage:!0}})}function k(e){return n.K.post("/batch_mail/task/send_test",e,{fetchOptions:{loading:i("market.task.loading.sendingTest"),successMessage:!0}})}function f(e){return n.K.get("/batch_mail/tracking/mail_provider",{params:e})}function v(e){return n.K.get("/batch_mail/tracking/logs",{params:e})}function h(e){return n.K.get("/batch_mail/tracking/recipients",{params:e})}},67605(e,t,a){a.r(t),a.d(t,{default:()=>C});var r=a(90655),n=a(12539),i=a(80867),l=a(58994),o=a(48209),s=a(25719),c=a(8167),u=a(20923),d=a(67083),m=a(32184),p=a(18123),k=a(4303),f=a(71076),v=a(47399),h=a(10783),g=a(71360);let b={class:"p-20px"},_={class:"flex justify-between items-center mb-20px"},y={class:"font-bold text-basic"},x={class:"flex items-center gap-12px mb-16px"},w={class:"flex justify-end mt-16px"},C=(0,p.defineComponent)({__name:"tracking",setup(e){let t=(0,h.t)(),{t:a}=(0,g.s9)(),C=(0,p.computed)(()=>Number(t.params.id)||0),V=(0,p.ref)(""),N=(0,p.ref)(!1),A=(0,p.ref)([]),z=(0,p.ref)(0),$=(0,p.ref)(1),B=(0,p.ref)(20),E=(0,p.ref)("all"),K=(0,p.ref)(""),R=(0,p.computed)(()=>[{label:a("market.task.tracking.statusAll"),value:"all"},{label:a("market.task.tracking.statusOpened"),value:"opened"},{label:a("market.task.tracking.statusClicked"),value:"clicked"},{label:a("market.task.tracking.statusUnopened"),value:"unopened"}]),S=(0,p.computed)(()=>[{key:"recipient",title:a("market.task.tracking.columns.recipient"),minWidth:200,ellipsis:{tooltip:!0}},{key:"sent_time",title:a("market.task.tracking.columns.sentTime"),width:170,render:e=>(0,f.fU)(e.sent_time)},{key:"is_opened",title:a("market.task.tracking.columns.opened"),width:120,render:e=>(0,p.createVNode)(k.Ay,{size:"small",bordered:!1,type:e.is_opened?"success":"default"},{default:()=>[e.is_opened?`${a("market.task.tracking.yes")} (${e.open_count})`:a("market.task.tracking.no")]})},{key:"first_open_time",title:a("market.task.tracking.columns.openTime"),width:170,render:e=>e.first_open_time?(0,f.fU)(e.first_open_time):"--"},{key:"is_clicked",title:a("market.task.tracking.columns.clicked"),width:120,render:e=>(0,p.createVNode)(k.Ay,{size:"small",bordered:!1,type:e.is_clicked?"info":"default"},{default:()=>[e.is_clicked?`${a("market.task.tracking.yes")} (${e.click_count})`:a("market.task.tracking.no")]})},{key:"first_click_time",title:a("market.task.tracking.columns.clickTime"),width:170,render:e=>e.first_click_time?(0,f.fU)(e.first_click_time):"--"}]);async function M(){N.value=!0;try{let e=await (0,v._S)({task_id:C.value,status:E.value,recipient:K.value,page:$.value,page_size:B.value});(0,f.Gv)(e)&&(A.value=(0,f.cy)(e.list)?e.list:[],z.value=e.total||0)}finally{N.value=!1}}function O(){$.value=1,M()}function U(){$.value=1,M()}return async function(){let e=await (0,v.MX)({id:C.value});(0,f.Gv)(e)&&(V.value=e.subject)}(),M(),(e,t)=>{let a=(0,p.resolveComponent)("router-link"),k=m.A,f=d.Ay,v=u.Ay,h=c.A,g=s.A,C=o.Ay,j=l.A,T=i.A,D=n.A,L=r.Ay;return(0,p.openBlock)(),(0,p.createElementBlock)("div",b,[(0,p.createElementVNode)("div",_,[(0,p.createVNode)(v,null,{default:(0,p.withCtx)(()=>[(0,p.createVNode)(k,null,{default:(0,p.withCtx)(()=>[(0,p.createVNode)(a,{to:"/market/task"},{default:(0,p.withCtx)(()=>[(0,p.createTextVNode)((0,p.toDisplayString)(e.$t("market.task.title")),1)]),_:1})]),_:1}),(0,p.createVNode)(k,null,{default:(0,p.withCtx)(()=>[(0,p.createTextVNode)((0,p.toDisplayString)(e.$t("market.task.tracking.title")),1)]),_:1}),(0,p.createVNode)(k,null,{default:(0,p.withCtx)(()=>[(0,p.createVNode)(f,{style:{"max-width":"300px"}},{default:(0,p.withCtx)(()=>[(0,p.createElementVNode)("span",y,(0,p.toDisplayString)((0,p.unref)(V)||"--"),1)]),_:1})]),_:1})]),_:1})]),(0,p.createVNode)(L,null,{default:(0,p.withCtx)(()=>[(0,p.createElementVNode)("div",x,[(0,p.createVNode)(h,{value:(0,p.unref)(E),"onUpdate:value":[t[0]||(t[0]=e=>(0,p.isRef)(E)?E.value=e:null),O],options:(0,p.unref)(R),style:{width:"160px"}},null,8,["value","options"]),(0,p.createVNode)(g,{value:(0,p.unref)(K),"onUpdate:value":t[1]||(t[1]=e=>(0,p.isRef)(K)?K.value=e:null),placeholder:e.$t("market.task.tracking.searchPlaceholder"),clearable:"",style:{width:"260px"},onKeyup:(0,p.withKeys)(O,["enter"]),onClear:O},null,8,["value","placeholder"]),(0,p.createVNode)(C,{type:"primary",onClick:O},{default:(0,p.withCtx)(()=>[(0,p.createTextVNode)((0,p.toDisplayString)(e.$t("common.actions.search")),1)]),_:1})]),(0,p.createVNode)(T,{loading:(0,p.unref)(N),columns:(0,p.unref)(S),data:(0,p.unref)(A),"row-key":e=>e.message_id},{empty:(0,p.withCtx)(()=>[(0,p.createVNode)(j,{description:e.$t("market.task.tracking.noData")},null,8,["description"])]),_:1},8,["loading","columns","data","row-key"]),(0,p.createElementVNode)("div",w,[(0,p.createVNode)(D,{page:(0,p.unref)($),"onUpdate:page":[t[2]||(t[2]=e=>(0,p.isRef)($)?$.value=e:null),M],"page-size":(0,p.unref)(B),"onUpdate:pageSize":[t[3]||(t[3]=e=>(0,p.isRef)(B)?B.value=e:null),U],"item-count":(0,p.unref)(z),"show-size-picker":"","page-sizes":[10,20,50]},null,8,["page","page-size","item-count"])])]),_:1})])}}})},20923(e,t,a){a.d(t,{s7:()=>d,Ay:()=>p});var r=a(18123),n=a(12894),i=a(91945),l=a(47580),o=a(98667),s=a(81125),c=a(26005);let u=(0,c.cB)("breadcrumb",`
 white-space: nowrap;
 cursor: default;
 line-height: var(--n-item-line-height);
`,[(0,c.c)("ul",`
 list-style: none;
 padding: 0;
 margin: 0;
 `),(0,c.c)("a",`
 color: inherit;
 text-decoration: inherit;
 `),(0,c.cB)("breadcrumb-item",`
 font-size: var(--n-font-size);
 transition: color .3s var(--n-bezier);
 display: inline-flex;
 align-items: center;
 `,[(0,c.cB)("icon",`
 font-size: 18px;
 vertical-align: -.2em;
 transition: color .3s var(--n-bezier);
 color: var(--n-item-text-color);
 `),(0,c.c)("&:not(:last-child)",[(0,c.cM)("clickable",[(0,c.cE)("link",`
 cursor: pointer;
 `,[(0,c.c)("&:hover",`
 background-color: var(--n-item-color-hover);
 `),(0,c.c)("&:active",`
 background-color: var(--n-item-color-pressed); 
 `)])])]),(0,c.cE)("link",`
 padding: 4px;
 border-radius: var(--n-item-border-radius);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 color: var(--n-item-text-color);
 position: relative;
 `,[(0,c.c)("&:hover",`
 color: var(--n-item-text-color-hover);
 `,[(0,c.cB)("icon",`
 color: var(--n-item-text-color-hover);
 `)]),(0,c.c)("&:active",`
 color: var(--n-item-text-color-pressed);
 `,[(0,c.cB)("icon",`
 color: var(--n-item-text-color-pressed);
 `)])]),(0,c.cE)("separator",`
 margin: 0 8px;
 color: var(--n-separator-color);
 transition: color .3s var(--n-bezier);
 user-select: none;
 -webkit-user-select: none;
 `),(0,c.c)("&:last-child",[(0,c.cE)("link",`
 font-weight: var(--n-font-weight-active);
 cursor: unset;
 color: var(--n-item-text-color-active);
 `,[(0,c.cB)("icon",`
 color: var(--n-item-text-color-active);
 `)]),(0,c.cE)("separator",`
 display: none;
 `)])])]),d=(0,o.D)("n-breadcrumb"),m=Object.assign(Object.assign({},n.A.props),{separator:{type:String,default:"/"}}),p=(0,r.defineComponent)({name:"Breadcrumb",props:m,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:a}=(0,i.Ay)(e),o=(0,n.A)("Breadcrumb","-breadcrumb",u,s.A,e,t);(0,r.provide)(d,{separatorRef:(0,r.toRef)(e,"separator"),mergedClsPrefixRef:t});let c=(0,r.computed)(()=>{let{common:{cubicBezierEaseInOut:e},self:{separatorColor:t,itemTextColor:a,itemTextColorHover:r,itemTextColorPressed:n,itemTextColorActive:i,fontSize:l,fontWeightActive:s,itemBorderRadius:c,itemColorHover:u,itemColorPressed:d,itemLineHeight:m}}=o.value;return{"--n-font-size":l,"--n-bezier":e,"--n-item-text-color":a,"--n-item-text-color-hover":r,"--n-item-text-color-pressed":n,"--n-item-text-color-active":i,"--n-separator-color":t,"--n-item-color-hover":u,"--n-item-color-pressed":d,"--n-item-border-radius":c,"--n-font-weight-active":s,"--n-item-line-height":m}}),m=a?(0,l.R)("breadcrumb",void 0,c,e):void 0;return{mergedClsPrefix:t,cssVars:a?void 0:c,themeClass:null==m?void 0:m.themeClass,onRender:null==m?void 0:m.onRender}},render(){var e;return null==(e=this.onRender)||e.call(this),(0,r.h)("nav",{class:[`${this.mergedClsPrefix}-breadcrumb`,this.themeClass],style:this.cssVars,"aria-label":"Breadcrumb"},(0,r.h)("ul",null,this.$slots))}})},32184(e,t,a){a.d(t,{A:()=>o});var r=a(18123),n=a(80224),i=a(12221),l=a(20923);let o=(0,r.defineComponent)({name:"BreadcrumbItem",props:{separator:String,href:String,clickable:{type:Boolean,default:!0},onClick:Function},slots:Object,setup(e,{slots:t}){let a=(0,r.inject)(l.s7,null);if(!a)return()=>null;let{separatorRef:o,mergedClsPrefixRef:s}=a,c=function(e=i.B?window:null){let t=()=>{let{hash:t,host:a,hostname:r,href:n,origin:i,pathname:l,port:o,protocol:s,search:c}=(null==e?void 0:e.location)||{};return{hash:t,host:a,hostname:r,href:n,origin:i,pathname:l,port:o,protocol:s,search:c}},a=(0,r.ref)(t()),n=()=>{a.value=t()};return(0,r.onMounted)(()=>{e&&(e.addEventListener("popstate",n),e.addEventListener("hashchange",n))}),(0,r.onUnmounted)(()=>{e&&(e.removeEventListener("popstate",n),e.removeEventListener("hashchange",n))}),a}(),u=(0,r.computed)(()=>e.href?"a":"span"),d=(0,r.computed)(()=>c.value.href===e.href?"location":null);return()=>{let{value:a}=s;return(0,r.h)("li",{class:[`${a}-breadcrumb-item`,e.clickable&&`${a}-breadcrumb-item--clickable`]},(0,r.h)(u.value,{class:`${a}-breadcrumb-item__link`,"aria-current":d.value,href:e.href,onClick:e.onClick},t),(0,r.h)("span",{class:`${a}-breadcrumb-item__separator`,"aria-hidden":"true"},(0,n.Nj)(t.separator,()=>{var t;return[null!=(t=e.separator)?t:o.value]})))}}})}}]);