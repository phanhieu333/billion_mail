"use strict";(self.webpackChunkfrontend=self.webpackChunkfrontend||[]).push([["33"],{82055(e,t,a){a.d(t,{Gx:()=>s,R9:()=>l,_q:()=>c,hE:()=>n,xP:()=>o,zN:()=>d});var i=a(12189);let{t:r}=a(53626).Ay.global,n=e=>i.K.get("/batch_mail/api/list",{params:e}),l=e=>i.K.get("/batch_mail/api/overview_stats",{params:e}),o=e=>i.K.post("/batch_mail/api/create",e,{fetchOptions:{loading:r("api.loading.creating"),successMessage:!0}}),c=e=>i.K.post("/batch_mail/api/update",e,{fetchOptions:{loading:r("api.loading.updating"),successMessage:!0}}),s=e=>i.K.post("/batch_mail/api/delete",e,{fetchOptions:{loading:r("api.loading.deleting"),successMessage:!0}}),d=e=>i.K.get("/batch_mail/api/tracking/recipients",{params:e})},5576(e,t,a){a.r(t),a.d(t,{default:()=>C});var i=a(90655),r=a(12539),n=a(80867),l=a(58994),o=a(48209),c=a(25719),s=a(8167),d=a(20923),u=a(67083),p=a(32184),m=a(18123),v=a(4303),f=a(71076),h=a(82055),g=a(10783),b=a(71360);let k={class:"p-20px"},_={class:"flex justify-between items-center mb-20px"},y={class:"font-bold text-basic"},x={class:"flex items-center gap-12px mb-16px"},w={class:"flex justify-end mt-16px"},C=(0,m.defineComponent)({__name:"tracking",setup(e){let t=(0,g.t)(),{t:a}=(0,b.s9)(),C=(0,m.computed)(()=>Number(t.params.id)||0),N=(0,m.ref)(""),V=(0,m.ref)(!1),z=(0,m.ref)([]),A=(0,m.ref)(0),E=(0,m.ref)(1),$=(0,m.ref)(20),B=(0,m.ref)("all"),R=(0,m.ref)(""),U=(0,m.computed)(()=>[{label:a("api.tracking.statusAll"),value:"all"},{label:a("api.tracking.statusOpened"),value:"opened"},{label:a("api.tracking.statusClicked"),value:"clicked"},{label:a("api.tracking.statusUnopened"),value:"unopened"}]),K=(0,m.computed)(()=>[{key:"recipient",title:a("api.tracking.columns.recipient"),minWidth:200,ellipsis:{tooltip:!0}},{key:"sent_time",title:a("api.tracking.columns.sentTime"),width:170,render:e=>(0,f.fU)(e.sent_time)},{key:"is_opened",title:a("api.tracking.columns.opened"),width:120,render:e=>(0,m.createVNode)(v.Ay,{size:"small",bordered:!1,type:e.is_opened?"success":"default"},{default:()=>[e.is_opened?`${a("api.tracking.yes")} (${e.open_count})`:a("api.tracking.no")]})},{key:"first_open_time",title:a("api.tracking.columns.openTime"),width:170,render:e=>e.first_open_time?(0,f.fU)(e.first_open_time):"--"},{key:"is_clicked",title:a("api.tracking.columns.clicked"),width:120,render:e=>(0,m.createVNode)(v.Ay,{size:"small",bordered:!1,type:e.is_clicked?"info":"default"},{default:()=>[e.is_clicked?`${a("api.tracking.yes")} (${e.click_count})`:a("api.tracking.no")]})},{key:"first_click_time",title:a("api.tracking.columns.clickTime"),width:170,render:e=>e.first_click_time?(0,f.fU)(e.first_click_time):"--"}]);async function S(){V.value=!0;try{let e=await (0,h.zN)({api_id:C.value,status:B.value,recipient:R.value,page:E.value,page_size:$.value});(0,f.Gv)(e)&&(z.value=(0,f.cy)(e.list)?e.list:[],A.value=e.total||0)}finally{V.value=!1}}function j(){E.value=1,S()}function D(){E.value=1,S()}return async function(){let e=Math.floor(Date.now()/1e3),t=await (0,h.hE)({page:1,page_size:100,keyword:"",active:-1,start_time:0,end_time:e});if((0,f.Gv)(t)&&(0,f.cy)(t.list)){let e=t.list.find(e=>e.id===C.value);e&&(N.value=e.api_name)}}(),S(),(e,t)=>{let a=(0,m.resolveComponent)("router-link"),v=p.A,f=u.Ay,h=d.Ay,g=s.A,b=c.A,C=o.Ay,O=l.A,M=n.A,T=r.A,L=i.Ay;return(0,m.openBlock)(),(0,m.createElementBlock)("div",k,[(0,m.createElementVNode)("div",_,[(0,m.createVNode)(h,null,{default:(0,m.withCtx)(()=>[(0,m.createVNode)(v,null,{default:(0,m.withCtx)(()=>[(0,m.createVNode)(a,{to:"/send"},{default:(0,m.withCtx)(()=>[(0,m.createTextVNode)((0,m.toDisplayString)(e.$t("api.title")),1)]),_:1})]),_:1}),(0,m.createVNode)(v,null,{default:(0,m.withCtx)(()=>[(0,m.createTextVNode)((0,m.toDisplayString)(e.$t("api.tracking.title")),1)]),_:1}),(0,m.createVNode)(v,null,{default:(0,m.withCtx)(()=>[(0,m.createVNode)(f,{style:{"max-width":"300px"}},{default:(0,m.withCtx)(()=>[(0,m.createElementVNode)("span",y,(0,m.toDisplayString)((0,m.unref)(N)||"--"),1)]),_:1})]),_:1})]),_:1})]),(0,m.createVNode)(L,null,{default:(0,m.withCtx)(()=>[(0,m.createElementVNode)("div",x,[(0,m.createVNode)(g,{value:(0,m.unref)(B),"onUpdate:value":[t[0]||(t[0]=e=>(0,m.isRef)(B)?B.value=e:null),j],options:(0,m.unref)(U),style:{width:"160px"}},null,8,["value","options"]),(0,m.createVNode)(b,{value:(0,m.unref)(R),"onUpdate:value":t[1]||(t[1]=e=>(0,m.isRef)(R)?R.value=e:null),placeholder:e.$t("api.tracking.searchPlaceholder"),clearable:"",style:{width:"260px"},onKeyup:(0,m.withKeys)(j,["enter"]),onClear:j},null,8,["value","placeholder"]),(0,m.createVNode)(C,{type:"primary",onClick:j},{default:(0,m.withCtx)(()=>[(0,m.createTextVNode)((0,m.toDisplayString)(e.$t("common.actions.search")),1)]),_:1})]),(0,m.createVNode)(M,{loading:(0,m.unref)(V),columns:(0,m.unref)(K),data:(0,m.unref)(z),"row-key":e=>e.message_id},{empty:(0,m.withCtx)(()=>[(0,m.createVNode)(O,{description:e.$t("api.tracking.noData")},null,8,["description"])]),_:1},8,["loading","columns","data","row-key"]),(0,m.createElementVNode)("div",w,[(0,m.createVNode)(T,{page:(0,m.unref)(E),"onUpdate:page":[t[2]||(t[2]=e=>(0,m.isRef)(E)?E.value=e:null),S],"page-size":(0,m.unref)($),"onUpdate:pageSize":[t[3]||(t[3]=e=>(0,m.isRef)($)?$.value=e:null),D],"item-count":(0,m.unref)(A),"show-size-picker":"","page-sizes":[10,20,50]},null,8,["page","page-size","item-count"])])]),_:1})])}}})},20923(e,t,a){a.d(t,{s7:()=>u,Ay:()=>m});var i=a(18123),r=a(12894),n=a(91945),l=a(47580),o=a(98667),c=a(81125),s=a(26005);let d=(0,s.cB)("breadcrumb",`
 white-space: nowrap;
 cursor: default;
 line-height: var(--n-item-line-height);
`,[(0,s.c)("ul",`
 list-style: none;
 padding: 0;
 margin: 0;
 `),(0,s.c)("a",`
 color: inherit;
 text-decoration: inherit;
 `),(0,s.cB)("breadcrumb-item",`
 font-size: var(--n-font-size);
 transition: color .3s var(--n-bezier);
 display: inline-flex;
 align-items: center;
 `,[(0,s.cB)("icon",`
 font-size: 18px;
 vertical-align: -.2em;
 transition: color .3s var(--n-bezier);
 color: var(--n-item-text-color);
 `),(0,s.c)("&:not(:last-child)",[(0,s.cM)("clickable",[(0,s.cE)("link",`
 cursor: pointer;
 `,[(0,s.c)("&:hover",`
 background-color: var(--n-item-color-hover);
 `),(0,s.c)("&:active",`
 background-color: var(--n-item-color-pressed); 
 `)])])]),(0,s.cE)("link",`
 padding: 4px;
 border-radius: var(--n-item-border-radius);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 color: var(--n-item-text-color);
 position: relative;
 `,[(0,s.c)("&:hover",`
 color: var(--n-item-text-color-hover);
 `,[(0,s.cB)("icon",`
 color: var(--n-item-text-color-hover);
 `)]),(0,s.c)("&:active",`
 color: var(--n-item-text-color-pressed);
 `,[(0,s.cB)("icon",`
 color: var(--n-item-text-color-pressed);
 `)])]),(0,s.cE)("separator",`
 margin: 0 8px;
 color: var(--n-separator-color);
 transition: color .3s var(--n-bezier);
 user-select: none;
 -webkit-user-select: none;
 `),(0,s.c)("&:last-child",[(0,s.cE)("link",`
 font-weight: var(--n-font-weight-active);
 cursor: unset;
 color: var(--n-item-text-color-active);
 `,[(0,s.cB)("icon",`
 color: var(--n-item-text-color-active);
 `)]),(0,s.cE)("separator",`
 display: none;
 `)])])]),u=(0,o.D)("n-breadcrumb"),p=Object.assign(Object.assign({},r.A.props),{separator:{type:String,default:"/"}}),m=(0,i.defineComponent)({name:"Breadcrumb",props:p,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:a}=(0,n.Ay)(e),o=(0,r.A)("Breadcrumb","-breadcrumb",d,c.A,e,t);(0,i.provide)(u,{separatorRef:(0,i.toRef)(e,"separator"),mergedClsPrefixRef:t});let s=(0,i.computed)(()=>{let{common:{cubicBezierEaseInOut:e},self:{separatorColor:t,itemTextColor:a,itemTextColorHover:i,itemTextColorPressed:r,itemTextColorActive:n,fontSize:l,fontWeightActive:c,itemBorderRadius:s,itemColorHover:d,itemColorPressed:u,itemLineHeight:p}}=o.value;return{"--n-font-size":l,"--n-bezier":e,"--n-item-text-color":a,"--n-item-text-color-hover":i,"--n-item-text-color-pressed":r,"--n-item-text-color-active":n,"--n-separator-color":t,"--n-item-color-hover":d,"--n-item-color-pressed":u,"--n-item-border-radius":s,"--n-font-weight-active":c,"--n-item-line-height":p}}),p=a?(0,l.R)("breadcrumb",void 0,s,e):void 0;return{mergedClsPrefix:t,cssVars:a?void 0:s,themeClass:null==p?void 0:p.themeClass,onRender:null==p?void 0:p.onRender}},render(){var e;return null==(e=this.onRender)||e.call(this),(0,i.h)("nav",{class:[`${this.mergedClsPrefix}-breadcrumb`,this.themeClass],style:this.cssVars,"aria-label":"Breadcrumb"},(0,i.h)("ul",null,this.$slots))}})},32184(e,t,a){a.d(t,{A:()=>o});var i=a(18123),r=a(80224),n=a(12221),l=a(20923);let o=(0,i.defineComponent)({name:"BreadcrumbItem",props:{separator:String,href:String,clickable:{type:Boolean,default:!0},onClick:Function},slots:Object,setup(e,{slots:t}){let a=(0,i.inject)(l.s7,null);if(!a)return()=>null;let{separatorRef:o,mergedClsPrefixRef:c}=a,s=function(e=n.B?window:null){let t=()=>{let{hash:t,host:a,hostname:i,href:r,origin:n,pathname:l,port:o,protocol:c,search:s}=(null==e?void 0:e.location)||{};return{hash:t,host:a,hostname:i,href:r,origin:n,pathname:l,port:o,protocol:c,search:s}},a=(0,i.ref)(t()),r=()=>{a.value=t()};return(0,i.onMounted)(()=>{e&&(e.addEventListener("popstate",r),e.addEventListener("hashchange",r))}),(0,i.onUnmounted)(()=>{e&&(e.removeEventListener("popstate",r),e.removeEventListener("hashchange",r))}),a}(),d=(0,i.computed)(()=>e.href?"a":"span"),u=(0,i.computed)(()=>s.value.href===e.href?"location":null);return()=>{let{value:a}=c;return(0,i.h)("li",{class:[`${a}-breadcrumb-item`,e.clickable&&`${a}-breadcrumb-item--clickable`]},(0,i.h)(d.value,{class:`${a}-breadcrumb-item__link`,"aria-current":u.value,href:e.href,onClick:e.onClick},t),(0,i.h)("span",{class:`${a}-breadcrumb-item__separator`,"aria-hidden":"true"},(0,r.Nj)(t.separator,()=>{var t;return[null!=(t=e.separator)?t:o.value]})))}}})}}]);