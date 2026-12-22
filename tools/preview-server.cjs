const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
function sourceBundle(project){
  const rows=JSON.parse(fs.readFileSync(path.join(project,'restoration/script-map.json')));
  const modules=rows.map(r=>JSON.stringify(r.name)+':[function(require,module,exports){\n'+fs.readFileSync(path.join(project,r.file),'utf8')+'\n},'+JSON.stringify(Object.fromEntries(r.imports.map(n=>['./'+n,n])))+']').join(',\n');
  return '(function(){\n'+fs.readFileSync(path.join(project,'source/runtime-globals.js'),'utf8')+'\nwindow.__FD_MODULES=Object.create(null);window.__require=(function(modules){var cache={};function load(n){if(cache[n])return cache[n].exports;if(!modules[n])throw Error("Missing restored module "+n);var m=cache[n]={exports:{},id:n},r=modules[n];r[0](function(x){return load(r[1][x]||x)},m,m.exports);return m.exports;}Object.keys(modules).forEach(load);return load;})({'+modules+'});window.__FD_EDITOR_PREVIEW__=true;})();';
}
function buildRoot(project){for(const name of ['web-desktop','web-mobile']){const root=path.join(project,'build',name);if(fs.existsSync(path.join(root,'mirror/static2.pgsoft-games-demo.cc/1695365/assets/resources/config.a286c.json')))return root;}return null;}
function writeChanged(file,text){fs.mkdirSync(path.dirname(file),{recursive:true});if(!fs.existsSync(file)||fs.readFileSync(file,'utf8')!==text)fs.writeFileSync(file,text);}
function previewTemplate(url){return '<!doctype html><meta charset="utf-8"><title>Fortune Dragon local preview</title><script>location.replace('+JSON.stringify(url)+'+"/?l="+encodeURIComponent(new URL(location.href).searchParams.get("l")||"en"));</script>';}
function start(project,port,options){
  project=path.resolve(project);options=options||{};const web=path.join(project,'offline-preview');let retry=false,resolveReady,rejectReady;
  const server=http.createServer((req,res)=>{try{
    res.setHeader('Cache-Control','no-store');const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname),root=buildRoot(project);
    if(pathname==='/__local-preview'){res.setHeader('Content-Type','application/json');res.end(JSON.stringify({project,port:server.address().port,buildRoot:root,mode:'current-project-source'}));return;}
    if(pathname.endsWith('/main/index.bff14.js')){res.setHeader('Content-Type','application/javascript');res.end(sourceBundle(project));return;}
    let file;
    if(pathname==='/'||pathname==='/index.html'||pathname==='/1695365/index.html'){
      if(!root){res.writeHead(503);res.end('No packaged resources found. Build web-desktop or web-mobile in this project first.');return;}
      let html=fs.readFileSync(path.join(web,'index.html'),'utf8');const version=crypto.createHash('sha256').update(sourceBundle(project)).update(fs.readFileSync(path.join(web,'local-transport.js'))).digest('hex').slice(0,12);
      html=html.replace('<head>','<head><script>window.__LOCAL_BUILD_VERSION__='+JSON.stringify(version)+';</script>');res.setHeader('Content-Type','text/html');res.end(html);return;
    }
    const live=['/local-transport.js','/fixtures.js','/creator-host.js','/server-config.js','/server-protocol.js','/server-client.js'].includes(pathname)||pathname.startsWith('/fixtures/');const base=live?web:root;
    if(!base){res.writeHead(503);res.end('Build local resources first.');return;}file=path.resolve(base,'.'+pathname);
    if(!file.startsWith(path.resolve(base)+path.sep)){res.writeHead(403);res.end();return;}
    if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end('Missing preview resource: '+pathname);return;}
    res.setHeader('Content-Type',({'.html':'text/html','.js':'application/javascript','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg','.wasm':'application/wasm'})[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
  }catch(e){res.writeHead(500);res.end(String(e));}});
  server.ready=new Promise((resolve,reject)=>{resolveReady=resolve;rejectReady=reject;});
  server.on('error',e=>{if(e.code==='EADDRINUSE'&&!retry){retry=true;server.listen(0,'127.0.0.1');return;}rejectReady(e);console.error('Local preview: '+e.message);});
  server.on('listening',()=>{const url='http://127.0.0.1:'+server.address().port;if(options.writeRuntime!==false){writeChanged(path.join(project,'preview-templates/index.html'),previewTemplate(url));writeChanged(path.join(project,'local/preview-runtime.json'),JSON.stringify({project,url,pid:process.pid,buildRoot:buildRoot(project)},null,2));}resolveReady(url);});
  server.listen(port===undefined?7470:port,'127.0.0.1');return server;
}
module.exports={start,sourceBundle,buildRoot,previewTemplate};
if(require.main===module){const server=start(path.resolve(__dirname,'..'));server.ready.then(url=>console.log('Editor source preview '+url+'/?l=en')).catch(()=>process.exitCode=1);const i=process.argv.indexOf('--owner-pid');if(i>=0){const owner=Number(process.argv[i+1]);const timer=setInterval(()=>{try{process.kill(owner,0);}catch(e){if(e.code==='ESRCH'){clearInterval(timer);server.close();}}},3000);timer.unref();}}
