import{t as e}from"./chunk-6ZKBGPIT-B4RTUexp.js";import{M as t}from"./chunk-Z2I5LGMO-Dp4Y1ZPT.js";import{p}from"./Mermaid-B3EXQWzN.js";import{h,i}from"./chunk-TYR5776D-DKkgOQKR.js";import"./chunk-IPM4HZQ6-C-BUcFvr.js";import{C,E,J as s,Q as c,Y as d,b,l,m,o,x}from"./chunk-AHS5MEEA-H3mzf0CV.js";import{M,N,T,n}from"./chunk-X5WJYYCX-B8ymfNED.js";import{r}from"./chunk-PTVI3W5X-DVfdoxm6.js";var u=m.pie,f={sections:new Map,showData:!1,config:u},S=f.sections,a=f.showData,w=structuredClone(u),_={getConfig:r(()=>structuredClone(w),`getConfig`),clear:r(()=>{S=new Map,a=f.showData,o()},`clear`),setDiagramTitle:c,getDiagramTitle:E,setAccTitle:d,getAccTitle:x,setAccDescription:s,getAccDescription:b,addSection:r(({label:e,value:t})=>{if(t<0)throw Error(`"${e}" has invalid value: ${t}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);S.has(e)||(S.set(e,t),T.debug(`added new section: ${e}, with value: ${t}`))},`addSection`),getSections:r(()=>S,`getSections`),setShowData:r(e=>{a=e},`setShowData`),getShowData:r(()=>a,`getShowData`)},v=r((t,p)=>{e(t,p),p.setShowData(t.showData),t.sections.map(p.addSection)},`populateDb`),D={parse:r(async e=>{let p=await t(`pie`,e);T.debug(p),v(p,_)},`parse`)},O=r(e=>`
  .pieCircle{
    stroke: ${e.pieStrokeColor};
    stroke-width : ${e.pieStrokeWidth};
    opacity : ${e.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${e.pieOuterStrokeColor};
    stroke-width: ${e.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${e.pieTitleTextSize};
    fill: ${e.pieTitleTextColor};
    font-family: ${e.fontFamily};
  }
  .slice {
    font-family: ${e.fontFamily};
    fill: ${e.pieSectionTextColor};
    font-size:${e.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${e.pieLegendTextColor};
    font-family: ${e.fontFamily};
    font-size: ${e.pieLegendTextSize};
  }
`,`getStyles`),k=r(e=>{let t=[...e.values()].reduce((e,t)=>e+t,0),p=[...e.entries()].map(([e,t])=>({label:e,value:t})).filter(e=>e.value/t*100>=1);return N().value(e=>e.value).sort(null)(p)},`createPieArcs`),A={parser:D,db:_,renderer:{draw:r((e,t,E,s)=>{T.debug(`rendering pie chart
`+e);let c=s.db,d=C(),b=i(c.getConfig(),d.pie),m=p(t),o=m.append(`g`);o.attr(`transform`,`translate(225,225)`);let{themeVariables:x}=d,[N]=h(x.pieOuterStrokeWidth);N??=2;let r=b.legendPosition,u=b.textPosition,f=b.donutHole>0&&b.donutHole<=.9?b.donutHole:0,S=n().innerRadius(f*185).outerRadius(185),a=n().innerRadius(185*u).outerRadius(185*u),w=o.append(`g`);w.append(`circle`).attr(`cx`,0).attr(`cy`,0).attr(`r`,185+N/2).attr(`class`,`pieOuterCircle`);let _=c.getSections(),v=k(_),D=[x.pie1,x.pie2,x.pie3,x.pie4,x.pie5,x.pie6,x.pie7,x.pie8,x.pie9,x.pie10,x.pie11,x.pie12],O=0;_.forEach(e=>{O+=e});let A=v.filter(e=>(e.data.value/O*100).toFixed(0)!==`0`),j=M(D).domain([..._.keys()]);w.selectAll(`mySlices`).data(A).enter().append(`path`).attr(`d`,S).attr(`fill`,e=>j(e.data.label)).attr(`class`,e=>{let t=`pieCircle`;return b.highlightSlice===`hover`?t+=` highlightedOnHover`:b.highlightSlice===e.data.label&&(t+=` highlighted`),t}),w.selectAll(`mySlices`).data(A).enter().append(`text`).text(e=>(e.data.value/O*100).toFixed(0)+`%`).attr(`transform`,e=>`translate(`+a.centroid(e)+`)`).style(`text-anchor`,`middle`).attr(`class`,`slice`);let y=o.append(`text`).text(c.getDiagramTitle()).attr(`x`,0).attr(`y`,-200).attr(`class`,`pieTitleText`),g=[..._.entries()].map(([e,t])=>({label:e,value:t})),P=o.selectAll(`.legend`).data(g).enter().append(`g`).attr(`class`,`legend`);P.append(`rect`).attr(`width`,18).attr(`height`,18).style(`fill`,e=>j(e.label)).style(`stroke`,e=>j(e.label)),P.append(`text`).attr(`x`,22).attr(`y`,14).text(e=>c.getShowData()?`${e.label} [${e.value}]`:e.label);let F=Math.max(...P.selectAll(`text`).nodes().map(e=>e?.getBoundingClientRect().width??0)),I=450,L=490,R=g.length*22;switch(r){case`center`:P.attr(`transform`,(e,t)=>{let p=22*g.length/2,h=-F/2-22,i=t*22-p;return`translate(`+h+`,`+i+`)`});break;case`top`:I+=R,P.attr(`transform`,(e,t)=>`translate(${-F/2-22}, ${t*22-185})`),w.attr(`transform`,()=>`translate(0, ${R+22})`);break;case`bottom`:I+=R,P.attr(`transform`,(e,t)=>{let p=-F/2-22,h=t*22- -207;return`translate(`+p+`,`+h+`)`});break;case`left`:L+=22+F,P.attr(`transform`,(e,t)=>{let p=22*g.length/2;return`translate(-207,`+(t*22-p)+`)`}),w.attr(`transform`,()=>`translate(${F+18+4}, 0)`);break;default:L+=22+F,P.attr(`transform`,(e,t)=>{let p=22*g.length/2;return`translate(216,`+(t*22-p)+`)`})}let z=y.node()?.getBoundingClientRect().width??0,B=225-z/2,V=225+z/2,H=Math.min(0,B),U=Math.max(L,V)-H;m.attr(`viewBox`,`${H} 0 ${U} ${I}`),l(m,I,U,b.useMaxWidth)},`draw`)},styles:O};export{A as diagram};