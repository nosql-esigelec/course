import{t as e}from"./chunk-6ZKBGPIT-B4RTUexp.js";import{M as t}from"./chunk-Z2I5LGMO-Dp4Y1ZPT.js";import{p}from"./Mermaid-B3EXQWzN.js";import{i}from"./chunk-TYR5776D-DKkgOQKR.js";import"./chunk-IPM4HZQ6-C-BUcFvr.js";import{E,J as a,Q as f,S,Y as c,b,l,m,o,x}from"./chunk-AHS5MEEA-H3mzf0CV.js";import{T}from"./chunk-X5WJYYCX-B8ymfNED.js";import{r}from"./chunk-PTVI3W5X-DVfdoxm6.js";var g=m.packet,_=class{constructor(){this.packet=[],this.setAccTitle=c,this.getAccTitle=x,this.setDiagramTitle=f,this.getDiagramTitle=E,this.getAccDescription=b,this.setAccDescription=a}static{r(this,`PacketDB`)}getConfig(){let e=i({...g,...S().packet});return e.showBits&&(e.paddingY+=10),e}getPacket(){return this.packet}pushWord(e){e.length>0&&this.packet.push(e)}clear(){o(),this.packet=[]}},v=1e4,y=r((t,p)=>{e(t,p);let i=-1,E=[],a=1,{bitsPerRow:f}=p.getConfig();for(let{start:e,end:S,bits:c,label:b}of t.blocks){if(e!==void 0&&S!==void 0&&S<e)throw Error(`Packet block ${e} - ${S} is invalid. End must be greater than start.`);if((e??=i+1)!==i+1)throw Error(`Packet block ${e} - ${S??e} is not contiguous. It should start from ${i+1}.`);if(c===0)throw Error(`Packet block ${e} is invalid. Cannot have a zero bit field.`);for(S??=e+(c??1)-1,c??=S-e+1,i=S,T.debug(`Packet block ${e} - ${i} with label ${b}`);E.length<=f+1&&p.getPacket().length<v;){let[t,i]=u({start:e,end:S,bits:c,label:b},a,f);if(E.push(t),t.end+1===a*f&&(p.pushWord(E),E=[],a++),!i)break;({start:e,end:S,bits:c,label:b}=i)}}p.pushWord(E)},`populate`),u=r((e,t,p)=>{if(e.start===void 0)throw Error(`start should have been set during first phase`);if(e.end===void 0)throw Error(`end should have been set during first phase`);if(e.start>e.end)throw Error(`Block start ${e.start} is greater than block end ${e.end}.`);if(e.end+1<=t*p)return[e,void 0];let i=t*p-1,E=t*p;return[{start:e.start,end:i,label:e.label,bits:i-e.start},{start:E,end:e.end,label:e.label,bits:e.end-E}]},`getNextFittingBlock`),n={parser:{yy:void 0},parse:r(async e=>{let p=await t(`packet`,e),i=n.parser?.yy;if(!(i instanceof _))throw Error(`parser.parser?.yy was not a PacketDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.`);T.debug(p),y(p,i)},`parse`)},s=r((e,t,i,E)=>{let a=E.db,f=a.getConfig(),{rowHeight:S,paddingY:c,bitWidth:b,bitsPerRow:m}=f,o=a.getPacket(),x=a.getDiagramTitle(),T=S+c,r=T*(o.length+1)-(x?0:S),g=b*m+2,_=p(t);_.attr(`viewBox`,`0 0 ${g} ${r}`),l(_,r,g,f.useMaxWidth);for(let[e,t]of o.entries())C(_,t,e,f);_.append(`text`).text(x).attr(`x`,g/2).attr(`y`,r-T/2).attr(`dominant-baseline`,`middle`).attr(`text-anchor`,`middle`).attr(`class`,`packetTitle`)},`draw`),C=r((e,t,p,{rowHeight:i,paddingX:E,paddingY:a,bitWidth:f,bitsPerRow:S,showBits:c})=>{let b=e.append(`g`),l=p*(i+a)+a;for(let e of t){let t=e.start%S*f+1,p=(e.end-e.start+1)*f-E;if(b.append(`rect`).attr(`x`,t).attr(`y`,l).attr(`width`,p).attr(`height`,i).attr(`class`,`packetBlock`),b.append(`text`).attr(`x`,t+p/2).attr(`y`,l+i/2).attr(`class`,`packetLabel`).attr(`dominant-baseline`,`middle`).attr(`text-anchor`,`middle`).text(e.label),!c)continue;let a=e.end===e.start,m=l-2;b.append(`text`).attr(`x`,t+(a?p/2:0)).attr(`y`,m).attr(`class`,`packetByte start`).attr(`dominant-baseline`,`auto`).attr(`text-anchor`,a?`middle`:`start`).text(e.start),a||b.append(`text`).attr(`x`,t+p).attr(`y`,m).attr(`class`,`packetByte end`).attr(`dominant-baseline`,`auto`).attr(`text-anchor`,`end`).text(e.end)}},`drawWord`),w={draw:s},d={byteFontSize:`10px`,startByteColor:`black`,endByteColor:`black`,labelColor:`black`,labelFontSize:`12px`,titleColor:`black`,titleFontSize:`14px`,blockStrokeColor:`black`,blockStrokeWidth:`1`,blockFillColor:`#efefef`},h={parser:n,get db(){return new _},renderer:w,styles:r(({packet:e}={})=>{let t=i(d,e);return`
	.packetByte {
		font-size: ${t.byteFontSize};
	}
	.packetByte.start {
		fill: ${t.startByteColor};
	}
	.packetByte.end {
		fill: ${t.endByteColor};
	}
	.packetLabel {
		fill: ${t.labelColor};
		font-size: ${t.labelFontSize};
	}
	.packetTitle {
		fill: ${t.titleColor};
		font-size: ${t.titleFontSize};
	}
	.packetBlock {
		stroke: ${t.blockStrokeColor};
		stroke-width: ${t.blockStrokeWidth};
		fill: ${t.blockFillColor};
	}
	`},`styles`)};export{h as diagram};