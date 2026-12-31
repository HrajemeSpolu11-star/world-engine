#!/usr/bin/env node
"use strict";
// WORLD source atlas. Read-only checkout scanner; no package dependencies or network.
// Output consists of metadata and lexical references, never copied upstream code or textures.
const fs=require("node:fs"), p=require("node:path"), cp=require("node:child_process");
const PIN="a2cae4d69f816e9e9d7eecb6bf88f762afc0c90d";
function extractText(path, source) {
    const edges = [], symbols = new Set(), details = {};
    const add = (kind, target) => { if (typeof target === "string" && target.trim()) edges.push({kind,target:target.trim()}); };
    const extension = path.split(".").pop().toLowerCase();
    if (extension === "xml") {
        const xml = source.replace(/<!--[\s\S]*?-->/g, "");
        const attr = (s, key) => {
            const re = new RegExp("(?:^|\\s)" + key + "\\s*=\\s*([\"'])(.*?)\\1", "s");
            return re.exec(s)?.[2];
        };
        const actor = /(?:^|\/)art\/actors\//.test(path);
        const entity = /(?:^|\/)simulation\/templates\//.test(path);
        const terrain = /(?:^|\/)art\/terrains\//.test(path);
        for (const m of xml.matchAll(/<([A-Za-z_][\w:.-]*)(?=\s|\/?>)([^<>]*?)\/?>/g)) {
            const [, tag, a] = m;
            if (tag === "Entity") for (const x of (attr(a,"parent") || "").split("|")) add("template-parent",x);
            if (tag === "include") { add("include-file",attr(a,"file")); add("include-directory",attr(a,"directory")); }
            if (tag === "script") { add("script-file",attr(a,"file")); add("script-directory",attr(a,"directory")); }
            if (tag === "prop") add("actor",attr(a,"actor"));
            if (tag === "variant") add("variant",attr(a,"file"));
            if (tag === "texture") {
                add(terrain ? "terrain-texture" : actor || path.includes("/art/variants/") || path.startsWith("art/variants/") ? "skin-texture" : "texture",attr(a,"file"));
                if (terrain) add("terrain-texture",attr(a,"texture"));
            }
            if (tag === "image") add("ui-texture",attr(a,"texture"));
            if (tag === "animation") add("animation",attr(a,"file"));
            if (tag === "object") symbols.add(attr(a,"name") || "");
        }
        for (const m of xml.matchAll(/<(Actor|FoundationActor|mesh|material|Material|Texture|Skeleton|Name|Entity)>\s*([^<>]+?)\s*<\/\1>/g)) {
            const kinds = {Actor:"actor",FoundationActor:"actor",mesh:"mesh",material:"material",Material:"material",Texture:"texture",Skeleton:"skeleton",Entity:"template"};
            if (kinds[m[1]]) add(kinds[m[1]],m[2]);
        }
        if (actor) {
            details.groups = [...xml.matchAll(/<group\b[^>]*>([\s\S]*?)<\/group>/g)].map(g =>
                [...g[1].matchAll(/<variant\b([^<>]*?)\/?>/g)].map(v=>({name:attr(v[1],"name")||null,frequency:attr(v[1],"frequency")||null,file:attr(v[1],"file")||null})));
        }
        if (entity) {
            // Direct children only; XML inheritance is recorded, not evaluated.
            const stack=[], components=[];
            for (const m of xml.matchAll(/<(\/?)([A-Za-z_][\w:.-]*)(?=\s|\/?>)([^<>]*?)>/g)) {
                if(m[1]) {stack.pop();continue;}
                if(stack.length===1 && stack[0]==="Entity") components.push(m[2]);
                if(!m[3].trim().endsWith("/"))stack.push(m[2]);
            }
            details.components=[...new Set(components)].sort();
            for(const m of xml.matchAll(/<(Trainer|Researcher|Builder)\b[^>]*>([\s\S]*?)<\/\1>/g)) {
                for(const v of m[2].matchAll(/<(Entities|Technologies)\b[^>]*>([\s\S]*?)<\/\1>/g))
                    for(const token of v[2].replace(/<[^>]+>/g," ").trim().split(/\s+/)) add(v[1]==="Technologies"?"technology":"template",token);
            }
        }
    } else if (extension==="json") {
        let data;
        try {data=JSON.parse(source);} catch(e) {details.parseError=e.message; return {edges,symbols:[],details};}
        if(path.includes("simulation/data/technologies/")) {
            for(const k of ["supersedes","pair","top","bottom"]) add("technology",data[k]);
            for(const x of data.replaces||[]) add("technology",x);
            const visit=v=>{if(!v||typeof v!=="object")return;for(const [k,x] of Object.entries(v)){if(k==="tech")add("technology",x);else if(k==="class")add("entity-class",x);else visit(x);}};
            visit(data.requirements);
            for(const x of data.modifications||[]) add("modifier-path",x.value);
            for(const k of Object.keys(data.cost||{}))add("resource",k);
            add("ui-icon",data.icon);
            details.researchTime=data.researchTime??null;
        }
    } else if (["js","cjs","mjs","ts","cpp","cc","c","h","hpp","ps1","py"].includes(extension)) {
        for(const m of source.matchAll(/\b(?:function\s*\*?\s*|class\s+)([A-Za-z_$][\w$-]*)/g))symbols.add(m[1]);
        for(const m of source.matchAll(/\b([A-Za-z_$][\w$]*\.prototype(?:\.[A-Za-z_$][\w$]*)+)\s*=/g))symbols.add(m[1]);
        for(const m of source.matchAll(/^\s*(?:[\w:*&<>]+\s+)+([\w:~]+)\s*\([^;\n]*\)\s*(?:const\s*)?\{/gm))symbols.add(m[1]);
        for(const m of source.matchAll(/\bIID_([A-Za-z_]\w*)/g))add("component",m[1]);
        for(const m of source.matchAll(/\bMT_([A-Za-z_]\w*)/g))add("message",m[1]);
        for(const m of source.matchAll(/^\s*#\s*include\s*[<"]([^>"]+)[>"]/gm))add("cpp-include",m[1]);
        for(const m of source.matchAll(/\b(?:require|Engine\.LoadLibrary)\s*\(\s*["']([^"']+)["']/g))add(m[0].startsWith("require")?"module-import":"map-library",m[1]);
        for(const m of source.matchAll(/\b(?:import|export)\b[^;\n]*?\bfrom\s*["']([^"']+)["']/g))add("module-import",m[1]);
        for(const m of source.matchAll(/["']((?:units|structures|gaia)\/[A-Za-z0-9_{}./-]+)["']/g))add("template-candidate",m[1]);
    }
    const unique=[...new Map(edges.map(e=>[e.kind+"\u0000"+e.target,e])).values()];
    return {edges:unique,symbols:[...symbols].filter(Boolean).sort(),details};
}
function imageInfo(b) {
    const view=new DataView(b.buffer,b.byteOffset,b.byteLength);
    if(b.length>=24 && b[0]===137&&b[1]===80&&b[2]===78&&b[3]===71&&b[4]===13&&b[5]===10&&b[6]===26&&b[7]===10)
        return {format:"PNG",width:view.getUint32(16),height:view.getUint32(20)};
    if(b.length>=128 && b[0]===68&&b[1]===68&&b[2]===83&&b[3]===32&&view.getUint32(4,true)===124)
        return {format:"DDS",width:view.getUint32(16,true),height:view.getUint32(12,true),mipmaps:view.getUint32(28,true)||1,fourCC:String.fromCharCode(...b.slice(84,88)).replace(/\0/g,"")};
    return null;
}
function candidates(kind, target, path) {
    if(target.includes("{")||target.includes("$")||target.startsWith("-")||target.includes("*"))return [];
    const ext=(t,e)=>t.endsWith(e)?t:t+e;
    const base=path.slice(0,path.lastIndexOf("/")+1);
    const roots={
        "template":["simulation/templates/"+ext(target,".xml")],
        "template-candidate":["simulation/templates/"+ext(target,".xml")],
        "template-parent":["simulation/templates/"+ext(target,".xml"),"simulation/templates/mixins/"+ext(target,".xml")],
        "technology":["simulation/data/technologies/"+ext(target,".json")],
        "actor":["art/actors/"+target],
        "variant":["art/variants/"+target],
        "mesh":["art/meshes/"+target],
        "animation":["art/animation/"+target],
        "material":["art/materials/"+target],
        "skeleton":["art/skeletons/"+target],
        "skin-texture":["art/textures/skins/"+target],
        "terrain-texture":["art/textures/terrain/"+target,"art/textures/terrain/types/"+target],
        "texture":["art/textures/"+target,"art/textures/skins/"+target,"art/textures/terrain/"+target],
        "ui-texture":["art/textures/ui/"+target],
        "ui-icon":["art/textures/ui/session/portraits/technologies/"+target,"art/textures/ui/session/portraits/"+target],
        "include-file":[target,base+target],
        "script-file":[target,base+target],
        "map-library":["maps/random/"+target+"/"],
        "include-directory":[target.replace(/\/?$/,"/")],
        "script-directory":[target.replace(/\/?$/,"/")],
        "component":["simulation/components/"+target+".js","source/simulation2/components/CCmp"+target+".cpp","source/simulation2/components/ICmp"+target+".h"],
        "resource":["simulation/data/resources/"+target+".json"],
        "cpp-include":[base+target,"source/"+target,target],
        "module-import":[base+target,base+target+".js",base+target+".cjs",target]
    };
    return roots[kind]||[];
}
function selfTest(){
 const a=extractText("art/actors/a.xml",'<actor><group><variant name="a" frequency="1"><mesh>m.dae</mesh><texture file="x.dds"/></variant></group></actor>');
 const e=extractText("simulation/templates/a.xml",'<Entity parent="base|mix"><Identity/><Trainer><Entities>units/a/b</Entities></Trainer></Entity>');
 const t=extractText("simulation/data/technologies/a.json",'{"requirements":{"tech":"phase_village"},"cost":{"wood":1}}');
 const b=Buffer.alloc(128);b.write("DDS ");b.writeUInt32LE(124,4);b.writeUInt32LE(128,12);b.writeUInt32LE(256,16);
 require("node:assert/strict").deepEqual(e.details.components,["Identity","Trainer"]);
 require("node:assert/strict").equal(a.details.groups[0].length,1);
 require("node:assert/strict").equal(t.edges.length,2);
 require("node:assert/strict").equal(imageInfo(b).width,256);
 console.log("Atlas fixtures passed");
}
function git(root,...args){return cp.execFileSync("git",["-C",root,...args],{encoding:"utf8",maxBuffer:32*1024*1024});}
function normal(s){return p.posix.normalize(s.replaceAll("\\","/")).replace(/^\.\//,"");}
function readPrefix(file,max){const fd=fs.openSync(file,"r");try{const b=Buffer.alloc(max);return b.subarray(0,fs.readSync(fd,b,0,max,0));}finally{fs.closeSync(fd);}}
function main(){
 const argv=process.argv.slice(2);
 if(argv[0]==="--self-test"){selfTest();return;}
 if(argv.length!==3){throw Error("Usage: node tools/atlas/scan-local.cjs ENGINE_CHECKOUT WORLD_CHECKOUT NEW_OUTPUT_DIRECTORY");}
 const [engine,world]=argv.slice(0,2).map(x=>fs.realpathSync(x));
 const output=p.resolve(argv[2]);
 const revision=git(engine,"rev-parse","HEAD").trim(), worldRevision=git(world,"rev-parse","HEAD").trim();
 if(revision!==PIN)throw Error("Unexpected engine revision: "+revision+"; expected "+PIN);
 // Never overwrite an existing output or write into either source tree.
 if(fs.existsSync(output))throw Error("Output already exists; choose a fresh directory.");
 const outParent=fs.realpathSync(p.dirname(output));
 const actualOut=p.join(outParent,p.basename(output));
 const inside=(a,b)=>{const rel=p.relative(a,b);return rel===""||(!rel.startsWith(".."+p.sep)&&rel!==".."&&!p.isAbsolute(rel));};
 if(inside(engine,actualOut)||inside(world,actualOut))throw Error("Choose output outside both checkouts.");
 const roots=[["engine",engine],["world",world]];
 const records=[], lookup=new Map(), directories=new Map();
 for(const [layer,root] of roots){
   for(const rel of git(root,"ls-files","-z").split("\0").filter(Boolean)){
     const full=p.resolve(root,rel);if(!inside(root,full))throw Error("Unsafe tracked path "+rel);
     const prefix=rel.match(/^binaries\/data\/mods\/(public|mod)\/(.*)$/);
     const virtual=normal(prefix?prefix[2]:rel);
     const priority=layer==="world"?3:prefix?.[1]==="public"?2:prefix?.[1]==="mod"?1:0;
     const rec={layer,path:rel,virtual,priority};records.push(rec);
     if(!lookup.has(virtual))lookup.set(virtual,[]);lookup.get(virtual).push(rec);
     for(let i=virtual.lastIndexOf("/");i>=0;i=virtual.lastIndexOf("/",i-1)){const d=virtual.slice(0,i+1);if(!directories.has(d))directories.set(d,[]);directories.get(d).push(rec);}
   }
 }
 const edges=[], errors=[];const counts={files:records.length,text:0,images:0,lfsPointers:0,missing:0,skippedLarge:0,skippedSpecial:0};
 for(const rec of records){
   const root=rec.layer==="engine"?engine:world;const full=p.resolve(root,rec.path);
   try {
     const stat=fs.lstatSync(full);
     if(!stat.isFile()||!inside(root,fs.realpathSync(full))){rec.status="skipped-special";counts.skippedSpecial++;continue;}
     rec.bytes=stat.size;
     const prefix=readPrefix(full,Math.min(stat.size,256));
     if(prefix.toString("utf8").startsWith("version https://git-lfs.github.com/spec/v1")){
       rec.status="lfs-pointer";rec.lfs=prefix.toString("utf8").match(/oid sha256:([a-f0-9]+)/)?.[1];counts.lfsPointers++;continue;
     }
     const img=imageInfo(prefix);
     if(img){rec.image=img;counts.images++;}
     if(!/\.(xml|json|js|cjs|mjs|ts|cpp|cc|c|h|hpp|ps1|py|glsl|vert|frag)$/i.test(rec.path)){rec.status="metadata-only";continue;}
     if(stat.size>8*1024*1024){rec.status="skipped-large";counts.skippedLarge++;continue;}
     const source=new TextDecoder("utf-8",{fatal:true}).decode(fs.readFileSync(full));
     const data=extractText(rec.virtual,source);rec.status="lexical";counts.text++;
     rec.symbols=data.symbols;rec.details=data.details;
     for(const edge of data.edges){
       const paths=candidates(edge.kind,edge.target,rec.virtual).map(normal);
       const matches=paths.flatMap(x=>x.endsWith("/")?(directories.get(x)||[]).slice(0,1):(lookup.get(x)||[]));
       matches.sort((a,b)=>b.priority-a.priority||a.path.localeCompare(b.path));
       const best=matches[0];
       edges.push({from:rec.layer+":"+rec.path,kind:edge.kind,target:edge.target,resolved:best?best.layer+":"+best.path:null,status:best?"candidate-resolved":paths.length?"unresolved-candidate":"dynamic-or-semantic"});
     }
   } catch(e){rec.status="read-error";errors.push({layer:rec.layer,path:rec.path,error:e.code||e.name});if(e.code==="ENOENT")counts.missing++;}
 }
 const dir=p.join(actualOut);fs.mkdirSync(dir,{recursive:false});
 function write(name,value){fs.writeFileSync(p.join(dir,name),value,{encoding:"utf8",flag:"wx"});}
 function jsonl(name,rows){write(name,rows.map(r=>JSON.stringify(r)).join("\n")+"\n");}
 const buckets=new Map();
 for(const r of records){const parts=r.virtual.split("/");const key=r.layer+"-"+parts.slice(0,Math.min(parts.length-1,2)).join("-").replace(/[^a-zA-Z0-9_.-]/g,"_");if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(r);}
 const shards=[];for(const [key,rows] of buckets){const name="files-"+key+".jsonl";jsonl(name,rows);shards.push({name,count:rows.length});}
 jsonl("edges.jsonl",edges);jsonl("errors.jsonl",errors);
 write("index.json",JSON.stringify({schema:1,revision,worldRevision,counts,edgeCount:edges.length,unresolvedCandidates:edges.filter(x=>x.status==="unresolved-candidate").length,shards,scope:"tracked checkout files; current working tree bytes; no generated ignored GUI overlays",limitations:"Lexical index, not execution or complete semantic resolution. XML inheritance, dynamic civ tokens, script calls, runtime actor combinations and external dependencies require manual review. Candidate-resolved paths are not guaranteed runtime links. PNG/DDS headers only; no visual inspection."},null,2)+"\n");
 console.log(JSON.stringify({output:dir,counts,edges:edges.length,errors:errors.length},null,2));
}
try{main();}catch(e){console.error(e.message);process.exitCode=1;}
