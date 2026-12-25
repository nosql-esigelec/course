import{C,L as r,b,g,h,mt as a,p,v,vt as c,x,y,z as d}from"../modules/shiki-CidPRYwc.js";import{y as f,yt as o}from"../index-m3rptpuU.js";import{S}from"../modules/vue-D1YPQ037.js";import{u}from"./utils-Cs_kHD2h.js";import{t}from"./NoteDisplay-D8o4q4ky.js";var _={id:`page-root`},s={class:`m-4`},i={class:`mb-10`},n={class:`text-4xl font-bold mt-2`},l={class:`opacity-50`},m={class:`text-lg`},e={class:`font-bold flex gap-2`},w={class:`opacity-50`},T={key:0,class:`border-main mb-8`},E=C({__name:`print`,setup(C){let{slides:E,total:D}=f();S(`
@page {
  size: A4;
  margin-top: 1.5cm;
  margin-bottom: 1cm;
}
* {
  -webkit-print-color-adjust: exact;
}
html,
html body,
html #app,
html #page-root {
  height: auto;
  overflow: auto !important;
}
`),o({title:`Notes - ${u.title}`});let O=h(()=>E.value.map(C=>C.meta?.slide).filter(C=>C!==void 0&&C.noteHTML!==``));return(C,h)=>(r(),y(`div`,_,[g(`div`,s,[g(`div`,i,[g(`h1`,n,c(a(u).title),1),g(`div`,l,c(new Date().toLocaleString()),1)]),(r(!0),y(p,null,d(O.value,(C,p)=>(r(),y(`div`,{key:p,class:`flex flex-col gap-4 break-inside-avoid-page`},[g(`div`,null,[g(`h2`,m,[g(`div`,e,[g(`div`,w,c(C?.no)+`/`+c(a(D)),1),b(` `+c(C?.title)+` `,1),h[0]||=g(`div`,{class:`flex-auto`},null,-1)])]),x(t,{"note-html":C.noteHTML,class:`max-w-full`},null,8,[`note-html`])]),p<O.value.length-1?(r(),y(`hr`,T)):v(`v-if`,!0)]))),128))])]))}});export{E as default};