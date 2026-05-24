"use strict";(self.webpackChunkfrontend=self.webpackChunkfrontend||[]).push([["8883"],{47399(e,t,a){a.d(t,{FI:()=>p,GA:()=>v,MX:()=>c,VP:()=>m,XZ:()=>s,_S:()=>b,lC:()=>u,oc:()=>h,p0:()=>f,pS:()=>i,u3:()=>o,vq:()=>d});var r=a(53626),l=a(12189);let{t:n}=r.Ru.global;function o(e){return l.K.get("/batch_mail/task/list",{params:e})}function i(e){return l.K.get("/batch_mail/task/stat_chart",{params:e})}function c(e){return l.K.get("/batch_mail/task/find",{params:e})}function s(e){return l.K.post("/batch_mail/task/create",e,{fetchOptions:{loading:n("market.task.loading.creating"),successMessage:!0}})}function u(e){return l.K.post("/batch_mail/task/update",e,{fetchOptions:{loading:n("market.task.loading.updating"),successMessage:!0}})}function d(e){return l.K.post("/batch_mail/task/delete",e,{fetchOptions:{loading:n("market.task.loading.deleting"),successMessage:!0}})}function v(e){return l.K.post("/batch_mail/task/pause",e,{fetchOptions:{loading:n("market.task.loading.pausing"),successMessage:!0}})}function m(e){return l.K.post("/batch_mail/task/resume",e,{fetchOptions:{loading:n("market.task.loading.resuming"),successMessage:!0}})}function p(e){return l.K.post("/batch_mail/task/send_test",e,{fetchOptions:{loading:n("market.task.loading.sendingTest"),successMessage:!0}})}function f(e){return l.K.get("/batch_mail/tracking/mail_provider",{params:e})}function h(e){return l.K.get("/batch_mail/tracking/logs",{params:e})}function b(e){return l.K.get("/batch_mail/tracking/recipients",{params:e})}},72211(e,t,a){a.d(t,{A:()=>m});var r=a(95234),l=a(5786),n=a(58181),o=a(18123),i=a(26997),c=a(5758),s=a(56187),u=a(71076);let d={class:"bt-time-range"},v=(0,o.defineComponent)({__name:"index",props:(0,o.mergeModels)({defaultType:{type:String,default:"today"}},{value:{},valueModifiers:{}}),emits:(0,o.mergeModels)(["change"],["update:value"]),setup(e,t){let{emit:a}=t,v=(0,o.useModel)(e,"value"),m=(0,o.ref)(e.defaultType),p=e=>{switch(e){case"today":v.value=(0,u.JZ)();break;case"yesterday":v.value=(0,u.JZ)((0,s.f)(new Date,-1));break;case"last7days":let t,r;t=new Date,r=(0,i.D)(t),v.value=[(0,c.o)((0,s.f)(t,-6)).getTime(),r.getTime()]}a("change")},f=e=>{let t=new Date,a=(0,s.f)(t,-30);return(0,c.o)(a).getTime()>e||(0,i.D)(t).getTime()<e},h=e=>{m.value="custom",v.value=[(0,c.o)(e[0]).getTime(),(0,i.D)(e[1]).getTime()],a("change")};return p(e.defaultType),(e,t)=>{let a=n.A,i=l.A,c=r.A;return(0,o.openBlock)(),(0,o.createElementBlock)("div",d,[(0,o.createVNode)(i,{value:(0,o.unref)(m),"onUpdate:value":[t[0]||(t[0]=e=>(0,o.isRef)(m)?m.value=e:null),p]},{default:(0,o.withCtx)(()=>[(0,o.createVNode)(a,{value:"today"},{default:(0,o.withCtx)(()=>[(0,o.createTextVNode)((0,o.toDisplayString)(e.$t("common.time.today")),1)]),_:1}),(0,o.createVNode)(a,{value:"yesterday"},{default:(0,o.withCtx)(()=>[(0,o.createTextVNode)((0,o.toDisplayString)(e.$t("common.time.yesterday")),1)]),_:1}),(0,o.createVNode)(a,{value:"last7days"},{default:(0,o.withCtx)(()=>[(0,o.createTextVNode)((0,o.toDisplayString)(e.$t("common.time.last7days")),1)]),_:1})]),_:1},8,["value"]),(0,o.createVNode)(c,{value:v.value,type:"daterange","is-date-disabled":f,"onUpdate:value":h},null,8,["value"])])}}}),m=(0,a(55003).default)(v,[["__scopeId","data-v-a8143a3f"]])},1153(e,t,a){a.r(t),a.d(t,{default:()=>V});var r=a(90655),l=a(72211),n=a(20923),o=a(67083),i=a(32184),c=a(18123),s=a(71076),u=a(47399),d=a(10106),v=a(97846),m=a(56590),p=a(70934),f=a(10783),h=a(71360);let b={class:"p-20px"},g={class:"flex justify-between items-center mb-20px"},k={class:"font-bold text-basic"},_={class:"metrics-cards"},y={class:"detail-row"},x={class:"rate-charts-card"},w=(0,c.defineComponent)({__name:"analytics",setup(e){let t=(0,f.t)(),{t:a}=(0,h.s9)(),w=(0,c.computed)(()=>(0,s.WZ)(t.params.id||"0")),V=(0,c.ref)((0,s.JZ)()),C=(0,c.ref)([]),N=(0,c.reactive)({delivery_rate:{label:a("overview.delivered"),value:0,unit:"%"},open_rate:{label:a("overview.opened"),value:0,unit:"%"},click_rate:{label:a("overview.clicked"),value:0,unit:"%"},bounce_rate:{label:a("overview.bounced"),value:0,unit:"%"}}),A=(0,c.ref)({column_type:"hourly",dashboard:{delivered:0,delivery_rate:0,failed:0,failure_rate:0,sends:0},data:[]}),B=(0,c.ref)({column_type:"hourly",data:[]}),E=(0,c.ref)({column_type:"hourly",data:[]}),M=(0,c.ref)({column_type:"hourly",data:[]});async function T(){let e=await (0,u.pS)({task_id:w.value,start_time:Math.floor(V.value[0]/1e3),end_time:Math.floor(V.value[1]/1e3)});(0,s.Gv)(e)&&(Object.entries(e.dashboard).forEach(e=>{let[t,a]=e;t in N&&(N[t].value=a)}),C.value=(0,s.cy)(e.mail_providers)?e.mail_providers:[],A.value=e.send_mail_chart,B.value=e.bounce_rate_chart,E.value=e.click_rate_chart,M.value=e.open_rate_chart)}let S=(0,c.ref)("");return(async()=>{let e=await (0,u.MX)({id:w.value});(0,s.Gv)(e)&&(S.value=e.subject)})(),(e,t)=>{let a=(0,c.resolveComponent)("router-link"),s=i.A,u=o.Ay,f=n.Ay,h=l.A,w=r.Ay;return(0,c.openBlock)(),(0,c.createElementBlock)("div",b,[(0,c.createElementVNode)("div",g,[(0,c.createVNode)(f,null,{default:(0,c.withCtx)(()=>[(0,c.createVNode)(s,null,{default:(0,c.withCtx)(()=>[(0,c.createVNode)(a,{to:"/market/task"},{default:(0,c.withCtx)(()=>[(0,c.createTextVNode)((0,c.toDisplayString)(e.$t("market.task.title")),1)]),_:1})]),_:1}),(0,c.createVNode)(s,null,{default:(0,c.withCtx)(()=>[(0,c.createTextVNode)((0,c.toDisplayString)(e.$t("market.task.actions.analytics")),1)]),_:1}),(0,c.createVNode)(s,null,{default:(0,c.withCtx)(()=>[(0,c.createVNode)(u,{style:{"max-width":"300px"}},{default:(0,c.withCtx)(()=>[(0,c.createElementVNode)("span",k,(0,c.toDisplayString)((0,c.unref)(S)||"--"),1)]),_:1})]),_:1})]),_:1}),(0,c.createVNode)(h,{value:(0,c.unref)(V),"onUpdate:value":t[0]||(t[0]=e=>(0,c.isRef)(V)?V.value=e:null),"default-type":"last7days",onChange:T},null,8,["value"])]),(0,c.createElementVNode)("div",_,[((0,c.openBlock)(!0),(0,c.createElementBlock)(c.Fragment,null,(0,c.renderList)((0,c.unref)(N),(e,t)=>((0,c.openBlock)(),(0,c.createBlock)(d.A,{key:t,title:e.label,value:e.value,unit:e.unit},null,8,["title","value","unit"]))),128))]),(0,c.createElementVNode)("div",y,[(0,c.createVNode)(w,{class:"provider-table-card",title:e.$t("overview.mailProviders")},{default:(0,c.withCtx)(()=>[(0,c.createVNode)(v.A,{value:(0,c.unref)(C),"onUpdate:value":t[1]||(t[1]=e=>(0,c.isRef)(C)?C.value=e:null)},null,8,["value"])]),_:1},8,["title"]),(0,c.createVNode)(w,{class:"send-today-card",title:e.$t("overview.sendStats")},{default:(0,c.withCtx)(()=>[(0,c.createVNode)(m.A,{data:(0,c.unref)(A)},null,8,["data"])]),_:1},8,["title"])]),(0,c.createElementVNode)("div",x,[(0,c.createVNode)(p.A,{bounce:(0,c.unref)(B),click:(0,c.unref)(E),open:(0,c.unref)(M)},null,8,["bounce","click","open"])])])}}}),V=(0,a(55003).default)(w,[["__scopeId","data-v-34cf85db"]])},20923(e,t,a){a.d(t,{s7:()=>d,Ay:()=>m});var r=a(18123),l=a(12894),n=a(91945),o=a(47580),i=a(98667),c=a(81125),s=a(26005);let u=(0,s.cB)("breadcrumb",`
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
 `)])])]),d=(0,i.D)("n-breadcrumb"),v=Object.assign(Object.assign({},l.A.props),{separator:{type:String,default:"/"}}),m=(0,r.defineComponent)({name:"Breadcrumb",props:v,setup(e){let{mergedClsPrefixRef:t,inlineThemeDisabled:a}=(0,n.Ay)(e),i=(0,l.A)("Breadcrumb","-breadcrumb",u,c.A,e,t);(0,r.provide)(d,{separatorRef:(0,r.toRef)(e,"separator"),mergedClsPrefixRef:t});let s=(0,r.computed)(()=>{let{common:{cubicBezierEaseInOut:e},self:{separatorColor:t,itemTextColor:a,itemTextColorHover:r,itemTextColorPressed:l,itemTextColorActive:n,fontSize:o,fontWeightActive:c,itemBorderRadius:s,itemColorHover:u,itemColorPressed:d,itemLineHeight:v}}=i.value;return{"--n-font-size":o,"--n-bezier":e,"--n-item-text-color":a,"--n-item-text-color-hover":r,"--n-item-text-color-pressed":l,"--n-item-text-color-active":n,"--n-separator-color":t,"--n-item-color-hover":u,"--n-item-color-pressed":d,"--n-item-border-radius":s,"--n-font-weight-active":c,"--n-item-line-height":v}}),v=a?(0,o.R)("breadcrumb",void 0,s,e):void 0;return{mergedClsPrefix:t,cssVars:a?void 0:s,themeClass:null==v?void 0:v.themeClass,onRender:null==v?void 0:v.onRender}},render(){var e;return null==(e=this.onRender)||e.call(this),(0,r.h)("nav",{class:[`${this.mergedClsPrefix}-breadcrumb`,this.themeClass],style:this.cssVars,"aria-label":"Breadcrumb"},(0,r.h)("ul",null,this.$slots))}})},32184(e,t,a){a.d(t,{A:()=>i});var r=a(18123),l=a(80224),n=a(12221),o=a(20923);let i=(0,r.defineComponent)({name:"BreadcrumbItem",props:{separator:String,href:String,clickable:{type:Boolean,default:!0},onClick:Function},slots:Object,setup(e,{slots:t}){let a=(0,r.inject)(o.s7,null);if(!a)return()=>null;let{separatorRef:i,mergedClsPrefixRef:c}=a,s=function(e=n.B?window:null){let t=()=>{let{hash:t,host:a,hostname:r,href:l,origin:n,pathname:o,port:i,protocol:c,search:s}=(null==e?void 0:e.location)||{};return{hash:t,host:a,hostname:r,href:l,origin:n,pathname:o,port:i,protocol:c,search:s}},a=(0,r.ref)(t()),l=()=>{a.value=t()};return(0,r.onMounted)(()=>{e&&(e.addEventListener("popstate",l),e.addEventListener("hashchange",l))}),(0,r.onUnmounted)(()=>{e&&(e.removeEventListener("popstate",l),e.removeEventListener("hashchange",l))}),a}(),u=(0,r.computed)(()=>e.href?"a":"span"),d=(0,r.computed)(()=>s.value.href===e.href?"location":null);return()=>{let{value:a}=c;return(0,r.h)("li",{class:[`${a}-breadcrumb-item`,e.clickable&&`${a}-breadcrumb-item--clickable`]},(0,r.h)(u.value,{class:`${a}-breadcrumb-item__link`,"aria-current":d.value,href:e.href,onClick:e.onClick},t),(0,r.h)("span",{class:`${a}-breadcrumb-item__separator`,"aria-hidden":"true"},(0,l.Nj)(t.separator,()=>{var t;return[null!=(t=e.separator)?t:i.value]})))}}})}}]);