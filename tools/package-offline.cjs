const fs=require('fs'),path=require('path');
function copyTree(src,dst){fs.mkdirSync(dst,{recursive:true});for(const f of fs.readdirSync(src,{withFileTypes:true})){const a=path.join(src,f.name),b=path.join(dst,f.name);if(f.isDirectory())copyTree(a,b);else fs.copyFileSync(a,b);}}
function outputFile(dir,stem,ext){
  const plain=stem+'.'+ext;if(fs.existsSync(path.join(dir,plain)))return path.join(dir,plain);
  let matches=fs.readdirSync(dir).filter(n=>n.startsWith(stem+'.')&&n.endsWith('.'+ext));if(stem==='index'&&matches.length>1)matches=matches.filter(n=>n!=='index.b994a.js');
  if(matches.length!==1)throw new Error('Expected one '+stem+' output in '+dir+', found '+matches.join(', '));
  return path.join(dir,matches[0]);
}
function uuid(s){if(typeof s!=='string')return s;const n=s.length===22?2:s.length===23?5:0;if(!n)return s;const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',hex='0123456789abcdef';let o=s.slice(0,n);for(let i=n;i<s.length;i+=2){const a=chars.indexOf(s[i]),b=chars.indexOf(s[i+1]);o+=hex[a>>2]+hex[((a&3)<<2)|(b>>4)]+hex[b&15];}return o.slice(0,8)+'-'+o.slice(8,12)+'-'+o.slice(12,16)+'-'+o.slice(16,20)+'-'+o.slice(20);}
function runtimeHtml(web,file,buildVersion){
  return fs.readFileSync(path.join(web,file),'utf8').replace(/<link[^>]+(?:icon)[^>]*>/g,'').replace('<head>','<head><script>window.__LOCAL_BUILD_VERSION__='+JSON.stringify(buildVersion)+';</script>').replace(/<script src="(\/[^"?]+\.js)(?:\?[^" ]*)?"/g,function(tag,url){const asset=path.join(web,url.slice(1));if(!fs.existsSync(asset))return tag;const version=require('crypto').createHash('sha256').update(fs.readFileSync(asset)).digest('hex').slice(0,12);return '<script src="'+url+'?v='+version+'"';});
}
function removeOutput(dest,target){
  const base=path.resolve(dest),resolved=path.resolve(target),rel=path.relative(base,resolved);
  if(!rel||rel.startsWith('..')||path.isAbsolute(rel))throw Error('Refusing cleanup outside build: '+resolved);
  if(fs.existsSync(resolved))fs.rmSync(resolved,{recursive:true,force:true});
}
function packageBuild(dest,project){project=project||path.resolve(__dirname,'..');dest=path.resolve(dest);const rows=JSON.parse(fs.readFileSync(path.join(project,'restoration/asset-map.json'))),byId=new Map(rows.map(r=>[r.uuid,r])),web=path.join(project,'offline-preview'),mirror=path.join(dest,'mirror/static2.pgsoft-games-demo.cc/1695365/assets'),canonical=path.join(dest,'assets/resources'),resource=fs.existsSync(canonical)?canonical:path.join(mirror,'resources');const configFile=resource===canonical?outputFile(resource,'config','json'):path.join(resource,'config.a286c.json'),config=JSON.parse(fs.readFileSync(configFile));for(const[id,p]of Object.entries(config.paths)){const assetId=config.uuids&&/^\d+$/.test(id)?config.uuids[Number(id)]:id;const r=byId.get(uuid(assetId));if(r){p[0]=r.logical;if(typeof p[1]==='number'){let index=config.types.indexOf(r.type);if(index<0)index=config.types.push(r.type)-1;p[1]=index;}else p[1]=r.type;}}fs.writeFileSync(configFile,JSON.stringify(config));
const mainDir=path.join(dest,'assets/main'),previousBundle=path.join(mirror,'main/index.bff14.js'),prefix=fs.readFileSync(path.join(project,'source/runtime-globals.js'),'utf8');const compiled=fs.existsSync(mainDir)?'(function(){\n'+prefix+'\nwindow.__FD_MODULES=Object.create(null);\n'+fs.readFileSync(outputFile(mainDir,'index','js'),'utf8')+'\nwindow.__FD_CREATOR_BUILD__=true;})();':fs.readFileSync(previousBundle,'utf8');
// Stage only this build's bundles; never merge the preview archive into them.
const stage=path.join(dest,'.offline-package-stage');removeOutput(dest,stage);fs.mkdirSync(stage,{recursive:true});
copyTree(resource,path.join(stage,'resources'));
const sceneInput=outputFile(path.join(resource,'import/ba'),'ba84f7b9-310d-4c04-84f9-63c462109450','json');
fs.copyFileSync(sceneInput,path.join(stage,'scene.json'));
removeOutput(dest,mirror);fs.mkdirSync(mirror,{recursive:true});fs.renameSync(path.join(stage,'resources'),path.join(mirror,'resources'));fs.writeFileSync(path.join(mirror,'resources/config.a286c.json'),JSON.stringify(config));const resourceIndex=outputFile(path.join(mirror,'resources'),'index','js');fs.copyFileSync(resourceIndex,path.join(mirror,'resources/index.b994a.js'));const originalMain=JSON.parse(fs.readFileSync(path.join(project,'source/main-bundle-config.json'))),scene='ba84f7b9-310d-4c04-84f9-63c462109450';fs.mkdirSync(path.join(mirror,'main/import/ba'),{recursive:true});fs.copyFileSync(path.join(stage,'scene.json'),path.join(mirror,'main/import/ba',scene+'.bb6bb.json'));fs.writeFileSync(path.join(mirror,'main/config.3e762.json'),JSON.stringify(originalMain));
fs.writeFileSync(path.join(mirror,'main/index.bff14.js'),compiled);
const nativeDir=path.join(project,'source/native');if(fs.existsSync(nativeDir))for(const file of fs.readdirSync(nativeDir)){const id=file.slice(0,36),dir=path.join(mirror,'resources/native',id.slice(0,2));fs.mkdirSync(dir,{recursive:true});fs.copyFileSync(path.join(nativeDir,file),path.join(dir,file));}
// Keep the original shared shell, but omit authoring and diagnostic files.
for(const host of fs.readdirSync(path.join(web,'mirror'))){const hostSrc=path.join(web,'mirror',host),hostDst=path.join(dest,'mirror',host);for(const entry of fs.readdirSync(hostSrc,{withFileTypes:true})){const from=path.join(hostSrc,entry.name),to=path.join(hostDst,entry.name);if(host==='static2.pgsoft-games-demo.cc'&&entry.name==='1695365'){fs.mkdirSync(to,{recursive:true});for(const item of fs.readdirSync(from,{withFileTypes:true})){if(item.name==='assets')continue;const a=path.join(from,item.name),b=path.join(to,item.name);if(item.isDirectory())copyTree(a,b);else fs.copyFileSync(a,b);}}else if(entry.isDirectory())copyTree(from,to);else{fs.mkdirSync(hostDst,{recursive:true});fs.copyFileSync(from,to);}}}
for(const name of ['1695365','fixtures'])copyTree(path.join(web,name),path.join(dest,name));
for(const name of ['creator-host.js','fixtures.js','local-transport.js','server-config.js','server-protocol.js','server-client.js'])fs.copyFileSync(path.join(web,name),path.join(dest,name));
// The host loads the one bundle under mirror. Creator's original resource copy
// is no longer referenced; the next Creator build recreates it before packaging.
if(resource===canonical)removeOutput(dest,canonical);
for(const name of ['authoring-scripts','framework-string-indices.json','library-probe.html','runtime-matrix.js','source-probe.html','source-probe.js'])removeOutput(dest,path.join(dest,name));
removeOutput(dest,stage);const buildVersion=require('crypto').createHash('sha256').update(compiled).update(JSON.stringify(config)).update(fs.readFileSync(path.join(web,'local-transport.js'))).digest('hex').slice(0,12);fs.writeFileSync(path.join(dest,'index.html'),runtimeHtml(web,'index.html',buildVersion));fs.writeFileSync(path.join(dest,'1695365/index.html'),runtimeHtml(web,'1695365/index.html',buildVersion));
const release=require('./optimize-release.cjs').optimize(dest);
fs.writeFileSync(path.join(project,'restoration/packaged-build.json'),JSON.stringify({dest,release,assets:rows.length,packagerVersion:3,packagerPid:process.pid,packagerSha256:require('crypto').createHash('sha256').update(fs.readFileSync(__filename)).digest('hex'),entry:'/?l=en',defaultLanguage:'en',layout:'single runtime resource bundle; no preview archive merge',source:'Creator compiled scripts and resources, original bootstrap host, browser local data',time:new Date().toISOString()},null,2));}
module.exports=packageBuild;if(require.main===module)packageBuild(process.argv[2]||path.resolve(__dirname,'../build/web-mobile'));
