import{t as e}from"./chunk-6ZKBGPIT-B4RTUexp.js";import{M as t}from"./chunk-Z2I5LGMO-Dp4Y1ZPT.js";import{p as n}from"./Mermaid-B3EXQWzN.js";import{i as r}from"./chunk-TYR5776D-DKkgOQKR.js";import"./chunk-IPM4HZQ6-C-BUcFvr.js";import{E as i,J as a,Q as p,S,Y as c,b,k,l,m,o,x}from"./chunk-AHS5MEEA-H3mzf0CV.js";import{T}from"./chunk-X5WJYYCX-B8ymfNED.js";import{r as g}from"./chunk-PTVI3W5X-DVfdoxm6.js";var _={showLegend:!0,ticks:5,max:null,min:0,graticule:`circle`},v=32,y={axes:[],curves:[],options:_},d=structuredClone(y),f=m.radar,s=g(()=>r({...f,...S().radar}),`getConfig`),C=g(()=>d.axes,`getAxes`),w=g(()=>d.curves,`getCurves`),h=g(()=>d.options,`getOptions`),E=g(e=>{d.axes=e.map(e=>({name:e.name,label:e.label??e.name}))},`setAxes`),D=g(e=>{d.curves=e.map(e=>({name:e.name,label:e.label??e.name,entries:O(e.entries)}))},`setCurves`),O=g(e=>{if(e[0].axis==null)return e.map(e=>e.value);let t=C();if(t.length===0)throw Error(`Axes must be populated before curves for reference entries`);return t.map(t=>{let n=e.find(e=>e.axis?.$refText===t.name);if(n===void 0)throw Error(`Missing entry for axis `+t.label);return n.value})},`computeCurveEntries`),u={getAxes:C,getCurves:w,getOptions:h,setAxes:E,setCurves:D,setOptions:g(e=>{let t=e.reduce((e,t)=>(e[t.name]=t,e),{});d.options={showLegend:t.showLegend?.value??_.showLegend,ticks:t.ticks?.value??_.ticks,max:t.max?.value??_.max,min:t.min?.value??_.min,graticule:t.graticule?.value??_.graticule},d.options.ticks>v&&(T.warn(`Radar diagram ticks (${d.options.ticks}) exceeds maximum allowed (${v}). Using ${v} instead.`),d.options.ticks=v)},`setOptions`),getConfig:s,clear:g(()=>{o(),d=structuredClone(y)},`clear`),setAccTitle:c,getAccTitle:x,setDiagramTitle:p,getDiagramTitle:i,getAccDescription:b,setAccDescription:a},A=g(t=>{e(t,u);let{axes:n,curves:r,options:i}=t;u.setAxes(n),u.setCurves(r),u.setOptions(i)},`populate`),j={parse:g(async e=>{let n=await t(`radar`,e);T.debug(n),A(n)},`parse`)},M=g((e,t,r,i)=>{let a=i.db,p=a.getAxes(),S=a.getCurves(),c=a.getOptions(),b=a.getConfig(),k=a.getDiagramTitle(),l=N(n(t),b),m=c.max??Math.max(...S.map(e=>Math.max(...e.entries))),o=c.min,x=Math.min(b.width,b.height)/2;P(l,p,x,c.ticks,c.graticule),F(l,p,x,b),I(l,p,S,o,m,c.graticule,b),z(l,S,c.showLegend,b),l.append(`text`).attr(`class`,`radarTitle`).text(k).attr(`x`,0).attr(`y`,-b.height/2-b.marginTop)},`draw`),N=g((e,t)=>{let n=t.width+t.marginLeft+t.marginRight,r=t.height+t.marginTop+t.marginBottom,i={x:t.marginLeft+t.width/2,y:t.marginTop+t.height/2};return l(e,r,n,t.useMaxWidth??!0),e.attr(`viewBox`,`0 0 ${n} ${r}`).attr(`overflow`,`visible`),e.append(`g`).attr(`transform`,`translate(${i.x}, ${i.y})`)},`drawFrame`),P=g((e,t,n,r,i)=>{if(i===`circle`)for(let t=0;t<r;t++){let i=n*(t+1)/r;e.append(`circle`).attr(`r`,i).attr(`class`,`radarGraticule`)}else if(i===`polygon`){let i=t.length;for(let a=0;a<r;a++){let p=n*(a+1)/r,S=t.map((e,t)=>{let n=2*t*Math.PI/i-Math.PI/2;return`${p*Math.cos(n)},${p*Math.sin(n)}`}).join(` `);e.append(`polygon`).attr(`points`,S).attr(`class`,`radarGraticule`)}}},`drawGraticule`),F=g((e,t,n,r)=>{let i=t.length;for(let a=0;a<i;a++){let p=t[a].label,S=2*a*Math.PI/i-Math.PI/2,c=Math.cos(S),b=Math.sin(S);e.append(`line`).attr(`x1`,0).attr(`y1`,0).attr(`x2`,n*r.axisScaleFactor*c).attr(`y2`,n*r.axisScaleFactor*b).attr(`class`,`radarAxisLine`);let k=c>.01?`start`:c<-.01?`end`:`middle`,l=b>.01?`hanging`:b<-.01?`auto`:`central`;e.append(`text`).text(p).attr(`x`,n*r.axisLabelFactor*c+4*c).attr(`y`,n*r.axisLabelFactor*b+4*b).attr(`text-anchor`,k).attr(`dominant-baseline`,l).attr(`class`,`radarAxisLabel`)}},`drawAxes`);function I(e,t,n,r,i,a,p){let S=t.length,c=Math.min(p.width,p.height)/2;n.forEach((t,n)=>{if(t.entries.length!==S)return;let b=t.entries.map((e,t)=>{let n=2*Math.PI*t/S-Math.PI/2,a=L(e,r,i,c);return{x:a*Math.cos(n),y:a*Math.sin(n)}});a===`circle`?e.append(`path`).attr(`d`,R(b,p.curveTension)).attr(`class`,`radarCurve-${n}`):a===`polygon`&&e.append(`polygon`).attr(`points`,b.map(e=>`${e.x},${e.y}`).join(` `)).attr(`class`,`radarCurve-${n}`)})}function L(e,t,n,r){return r*(Math.min(Math.max(e,t),n)-t)/(n-t)}function R(e,t){let n=e.length,r=`M${e[0].x},${e[0].y}`;for(let i=0;i<n;i++){let a=e[(i-1+n)%n],p=e[i],S=e[(i+1)%n],c=e[(i+2)%n],b={x:p.x+(S.x-a.x)*t,y:p.y+(S.y-a.y)*t},k={x:S.x-(c.x-p.x)*t,y:S.y-(c.y-p.y)*t};r+=` C${b.x},${b.y} ${k.x},${k.y} ${S.x},${S.y}`}return`${r} Z`}function z(e,t,n,r){if(!n)return;let i=(r.width/2+r.marginRight)*3/4,a=-(r.height/2+r.marginTop)*3/4;t.forEach((t,n)=>{let r=e.append(`g`).attr(`transform`,`translate(${i}, ${a+n*20})`);r.append(`rect`).attr(`width`,12).attr(`height`,12).attr(`class`,`radarLegendBox-${n}`),r.append(`text`).attr(`x`,16).attr(`y`,0).attr(`class`,`radarLegendText`).text(t.label)})}g(I,`drawCurves`),g(L,`relativeRadius`),g(R,`closedRoundCurve`),g(z,`drawLegend`);var B={draw:M},V=g((e,t)=>{let n=``;for(let r=0;r<e.THEME_COLOR_LIMIT;r++){let i=e[`cScale${r}`];n+=`
		.radarCurve-${r} {
			color: ${i};
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
			stroke-width: ${t.curveStrokeWidth};
		}
		.radarLegendBox-${r} {
			fill: ${i};
			fill-opacity: ${t.curveOpacity};
			stroke: ${i};
		}
		`}return n},`genIndexStyles`),H=g(e=>{let t=k(),n=S(),i=r(t,n.themeVariables);return{themeVariables:i,radarOptions:r(i.radar,e)}},`buildRadarStyleOptions`),U={parser:j,db:u,renderer:B,styles:g(({radar:e}={})=>{let{themeVariables:t,radarOptions:n}=H(e);return`
	.radarTitle {
		font-size: ${t.fontSize};
		color: ${t.titleColor};
		dominant-baseline: hanging;
		text-anchor: middle;
	}
	.radarAxisLine {
		stroke: ${n.axisColor};
		stroke-width: ${n.axisStrokeWidth};
	}
	.radarAxisLabel {
		font-size: ${n.axisLabelFontSize}px;
		color: ${n.axisColor};
	}
	.radarGraticule {
		fill: ${n.graticuleColor};
		fill-opacity: ${n.graticuleOpacity};
		stroke: ${n.graticuleColor};
		stroke-width: ${n.graticuleStrokeWidth};
	}
	.radarLegendText {
		text-anchor: start;
		font-size: ${n.legendFontSize}px;
		dominant-baseline: hanging;
	}
	${V(t,n)}
	`},`styles`)};export{U as diagram};