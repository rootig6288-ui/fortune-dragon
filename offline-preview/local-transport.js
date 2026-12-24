(function(){
  'use strict';
  var launchURL=new URL(location.href),publicLanguage=launchURL.searchParams.get('l')||'en';
  // Canonicalize before the original host selects its language or parses inputs.
  // Only language is public; fixed game/offline inputs stay in the local config.
  var publicAddress='/?l='+encodeURIComponent(publicLanguage);
  if(location.pathname+location.search+location.hash!==publicAddress)window.history.replaceState(null,'',publicAddress);
  window.__LOCAL_BOOT_CONFIG__={ot:'offline',ops:'local',gi:'1695365',n:'1695365',l:publicLanguage,ao:'local-api.invalid',or:'local-assets.invalid',ct:'BRL',btt:'1',oc:'0',iwk:'1',vop:'1'};

  window.__LOCAL_BOOT_QUERY__='?'+new URLSearchParams(window.__LOCAL_BOOT_CONFIG__).toString();
  window.__LOCAL_BOOT_ALLOW_HTTP__=true;
  var bootConfigTimer=setInterval(function(){
    if(!window.shell||!shell.environment||!shell.environment.getURLSearchParam)return;
    var params=shell.environment.getURLSearchParam();if(!params||typeof params.set!=='function')return;
    Object.keys(window.__LOCAL_BOOT_CONFIG__).forEach(function(k){params.set(k,window.__LOCAL_BOOT_CONFIG__[k]);});
    window.ApiDomain=location.origin+'/';clearInterval(bootConfigTimer);
  },1);
  var server=window.__FD_SERVER_CLIENT__,serverAPI=window.FDServerAPI,serverPrevious=null;
  var fixtures=window.LOCAL_CAPTURE_FIXTURES||{},origin=location.origin,nativeFetch=window.fetch.bind(window),nativeOpen=XMLHttpRequest.prototype.open;
  var localSessionKey='fd-local-session-v1'+(new URL(location.href).searchParams.get('localSession')?':'+new URL(location.href).searchParams.get('localSession'):'');
  var debug=window.__LOCAL_RESTORE__={network:[],errors:[],spins:[],adapterInstalled:false};
  var currencyCatalog=new serverAPI.CurrencyCatalog({apiBase:window.FD_SERVER_CONFIG.apiBase,fetch:nativeFetch,timeoutMs:window.FD_SERVER_CONFIG.timeoutMs});
  debug.currencyCatalog=currencyCatalog;
  var currencyReady=currencyCatalog.ready;
  function currencyCode(){return server&&server.config?server.config.currency:window.__LOCAL_BOOT_CONFIG__.ct;}
  function currencySymbol(){return currencyCatalog.symbol(currencyCode());}
  function platformAuth(){return Promise.all([currencyReady,server?server.ready:Promise.resolve()]).then(function(){var fixture=fixtures['/web-api/auth/session/v2/verifyOperatorPlayerSession'];return nativeFetch(origin+'/'+fixture.file).then(function(r){return r.json();});}).then(function(auth){auth.dt.cc=currencyCode();auth.dt.cs=currencySymbol();return auth.dt;});}
  // Restore the host's existing demo view-event handshake locally. The original
  // hash timer performed this mapping but depended on URL tokens and WebCrypto.
  var viewTimer=setInterval(function(){
    var manager=window.shell&&shell.context&&shell.context.event&&shell.context.event.manager;
    if(!manager||typeof manager.emit!=='function')return;
    var emit=manager.emit;manager.emit=function(name){var args=Array.prototype.slice.call(arguments);
      if(['Game.ViewLoading','Game.ViewError','Game.ViewSuccess','Game.ViewWarning','Game.ViewPopulated'].indexOf(name)>=0){(debug.localViewEvents||(debug.localViewEvents=[])).push(name);args[0]='Shell.Clicked';}
      return emit.apply(this,args);
    };
    debug.localViewBridgeInstalled=true;clearInterval(viewTimer);
  },20);
  // The published renderer entry is tied to the demo launch environment.
  // Use the standard Creator 2.4.14 render entry with its existing render flow.
  var renderTimer=setInterval(function(){
    if(!window.cc||!cc.renderer||!cc.renderer.device||!cc.renderer._flow||!cc.find)return;
    var canvas=cc.find('Canvas'),main=canvas&&canvas.getComponent('Main');if(!main||!main.nl||!main.nl.currentAppState)return;
    cc.renderer.render=function(scene,dt){this.device.resetDrawCalls();if(scene){this._flow.render(scene,dt);this.drawCalls=this.device.getDrawCalls();}};
    debug.localRenderEntryInstalled=true;clearInterval(renderTimer);
  },20);
  // Original BGM callbacks read a mutable state id after the next track replaces
  // it. Keep the outgoing instance ids until fade completion so silent loops
  // are actually released. Preserve the original module bodies and transitions.
  var audioTimer=setInterval(function(){
    var modules=window.__FD_MODULES,bgm=modules&&modules.BGMHandler,am=modules&&modules.AudioManager;
    if(!bgm||!am||!am.GeneralAudioPool)return;
    [['turnOffBonusBgm',['bgm_fs_loop']],['turnOffNormalBgm',['bgm_mg_intro','bgm_mg_loop']]].forEach(function(pair){
      var original=bgm[pair[0]];
      bgm[pair[0]]=function(duration,target){
        var outgoing=[];
        if(target===undefined||target===0)pair[1].forEach(function(key){
          var adapter=am.GeneralAudioPool[key];if(!adapter)return;
          Object.keys(adapter.N||{}).forEach(function(id){outgoing.push({adapter:adapter,id:Number(id)});});
        });
        var result=original.apply(this,arguments);
        // Total-win may already have replaced the shared BGM state, causing the
        // original turnOff guard to skip the outgoing loop altogether.
        outgoing.forEach(function(item){var adapter=item.adapter,id=item.id;if(!adapter.N[id])return;var volume=adapter.getInstantVolume(id),seconds=duration===undefined ? (pair[0]==='turnOffNormalBgm' ? .2 : .5) : duration;if(volume<=0||seconds<=0){adapter.stop(id);return;}adapter.once('fade',function(){adapter.stop(id);},id);adapter.fade(volume,0,volume*seconds,id);});
        return result;
      };
    });
    debug.audioFadeCleanupInstalled=true;clearInterval(audioTimer);
  },20);
  // Published content hashes are retained for asset identity. The original shell's
  // application cache must not hide edits to those paths in this local project.
  if(window.caches&&typeof window.caches.open==='function'){
    var nativeCacheOpen=window.caches.open.bind(window.caches);
    window.caches.open=function(name){return nativeCacheOpen(name).then(function(cache){if(/^FC(?:Game\/|Shared$|Entry$)/.test(name)){cache.match=function(){return Promise.resolve(undefined);};cache.put=function(){return Promise.resolve();};}return cache;});};
    debug.localAssetCache='bypassed';
  }
  var nativeWindowOpen=window.open;
  window.open=function(url){try{var target=new URL(url,location.href);if(target.origin!==origin){debug.network.push({kind:'blocked-navigation',host:target.hostname,path:target.pathname});return null;}}catch(_){return null;}return nativeWindowOpen&&nativeWindowOpen.apply(window,arguments);};
  if(window.document)document.addEventListener('click',function(event){var a=event.target&&event.target.closest&&event.target.closest('a[href]');if(!a)return;try{var u=new URL(a.href,location.href);if(u.origin!==origin){event.preventDefault();event.stopImmediatePropagation();debug.network.push({kind:'blocked-navigation',host:u.hostname,path:u.pathname});}}catch(_){}},true);
  try{debug.previous=JSON.parse(sessionStorage.getItem('fd-last-run')||'null');window.addEventListener('beforeunload',function(){if(debug.spins.length||debug.errors.length)sessionStorage.setItem('fd-last-run',JSON.stringify(debug));});}catch(_){}
  function persist(){if(location.port!=='7457')return;nativeFetch(origin+'/__restoration/export',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({file:'restoration/runtime-latest.json',data:debug}),keepalive:true}).catch(function(){});}
  window.addEventListener('beforeunload',persist);
  window.addEventListener('error',function(e){if(debug.errors.length<20){debug.errors.push(String(e.error&&e.error.stack||e.message));persist();}});
  window.addEventListener('unhandledrejection',function(e){debug.errors.push(String(e.reason&&e.reason.stack||e.reason));});
  function localJson(data){var blob=URL.createObjectURL(new Blob([JSON.stringify({err:null,dt:data})],{type:'application/json'}));setTimeout(function(){URL.revokeObjectURL(blob);},30000);return blob;}
  var localReplayPrefix='FDLOCAL_REPLAY_V1:';
  function decodeLocalReplay(value){
    if(!value||typeof ArrayBuffer==='undefined')return null;
    var bytes=value instanceof ArrayBuffer?new Uint8Array(value):ArrayBuffer.isView(value)?new Uint8Array(value.buffer,value.byteOffset,value.byteLength):null;
    if(!bytes||bytes.length<localReplayPrefix.length||bytes[0]!==70||bytes[1]!==68)return null;
    var text=new TextDecoder().decode(bytes);if(text.slice(0,localReplayPrefix.length)!==localReplayPrefix)return null;
    var raw=JSON.parse(text.slice(localReplayPrefix.length));if(!raw.__localRaw)throw Error('Invalid local replay payload');return raw;
  }
  function replayBlob(body){
    var A=window.__require('APIEncryptor'),helper=System.get('bvframework').XHRHelper;
    var wire=body instanceof Uint8Array?body:new Uint8Array(body),sum=String(shell.getGameInfo().index||0).split('').reduce(function(n,x){return n+Number(x);},0),seed=wire[sum%(wire.length-1)];
    var request=A.protoNested()[0](A.protoMessage('CommonParam',true)[0]().addString('atk',1).addInt32('btt',2).addUint32('pf',3).addString('wk',12));
    request.add(A.protoMessage('BetReplayParam',true)[0]().addString('id',21));
    var query=A.decode(helper.deShuffle(new Uint8Array(wire),seed),request),round=history.find(function(row){return String(row.tid)===String(query.id)||row.bd.some(function(item){return String(item.tid)===String(query.id);});});
    if(!round)throw Error('LOCAL_REPLAY_NOT_FOUND');if(server&&(!round.replayComplete||round.bd.some(function(item){return !item.gd;}))){debug.serverReplayUnavailable=true;throw Error('SERVER_REPLAY_DATA_UNAVAILABLE');}
    var entries=round.bd.map(function(item){return new TextEncoder().encode(localReplayPrefix+JSON.stringify(item.gd));}),response=A.protoNested()[0](A.protoMessage('Data',true)[0]().addBytes('gd',1,{isArray:true}));
    var encoded=A.encode({gd:entries},response),out=helper.shuffle(new Uint8Array(encoded),seed),blob=URL.createObjectURL(new Blob([out],{type:'application/octet-stream'}));
    (debug.replayRequests||(debug.replayRequests=[])).push({id:String(query.id),steps:entries.length,bytes:out.length});debug.network.push({kind:'local-replay',route:'/game-api/fortune-dragon/v4/BetReplay/Get',found:true});
    setTimeout(function(){URL.revokeObjectURL(blob);},30000);return blob;
  }
  function historyResult(query){query=query||{};var from=Number(query.dtf)||0,to=Number(query.dtt)||Infinity,items=history.filter(function(x){return x.bt>=from&&x.bt<=to;}).slice().reverse(),page=Math.max(1,Number(query.bn)||1),count=Math.max(1,Math.min(200,Number(query.rc)||200));return{bs:{bc:items.length,btba:items.reduce(function(a,x){return a+x.gtba;},0),btwla:items.reduce(function(a,x){return a+x.gtwla;},0),btwa:items.reduce(function(a,x){return a+x.gtwa;},0),gid:1695365,lbid:items.length?items[items.length-1].tid:0},bh:items.slice((page-1)*count,page*count)};}
  function appendHistoryRow(row){
    var prior=history[history.length-1],last=prior&&prior.bd&&prior.bd[prior.bd.length-1],head=row.bd&&row.bd[0];
    if(prior&&last&&head&&head.gd&&last.gd&&head.gd.st===2&&last.gd.nst===2&&String(head.gd.psid)===String(last.gd.sid)&&prior.cc===row.cc){
      prior.bd=prior.bd.concat(row.bd);prior.mgcc=(prior.mgcc||0)+(row.mgcc||0);prior.fscc=(prior.fscc||0)+(row.fscc||0);
      ['gtba','gtwa','gtwla'].forEach(function(key){prior[key]=Math.round(((prior[key]||0)+(row[key]||0))*100)/100;});return prior;
    }
    history.push(row);return row;
  }
  function historyQuery(body){if(!body)return{};try{if(typeof body==='string'&&body[0]==='{')return JSON.parse(body);var out={};new URLSearchParams(body).forEach(function(v,k){out[k]=v;});return out;}catch(_){return{};}}

  debug.getHistory=function(){return JSON.parse(JSON.stringify(historyResult()));};
  function localWalletResponse(){return {err:null,dt:{fgwc:0,bwc:0,cc:server&&server.config?server.config.currency:'BRL',tb:balance,pb:0,cb:balance,tbb:0,tfgb:0,rfgc:0,inbe:false,infge:false,iebe:false,iefge:false,ch:{k:'0_C',cid:0,cb:balance},p:null,ocr:null}};}
  function translateRaw(input){if(typeof input!=='string')return input;try{var u=new URL(input,location.href);if((u.hostname==='api.pgsoft-games-demo.cc'||/(^|\.)local-api\.invalid$/.test(u.hostname))||(u.origin===origin&&/^\/(?:web-api|game-api)\//.test(u.pathname))){if(/\/BetReplay\/Get$/.test(u.pathname))return origin+'/fixtures/local-replay.bin';if(/(?:BetSummary|BetHistory)\/Get$/.test(u.pathname)){debug.network.push({kind:'local-history',route:u.pathname,found:true});return localJson(historyResult());}if(/(?:GameWallet\/Get|ServerManager\/RefreshWallet)$/.test(u.pathname)&&typeof Blob!=='undefined'){debug.network.push({kind:'local-wallet',route:u.pathname,found:true});var wallet=localWalletResponse();var blob=URL.createObjectURL(new Blob([JSON.stringify(wallet)],{type:'application/json'}));setTimeout(function(){URL.revokeObjectURL(blob);},30000);return blob;}var f=fixtures[u.pathname];debug.network.push({kind:'local-fixture',route:u.pathname,found:!!f});return f?origin+'/'+f.file:origin+'/fixtures/unimplemented.json';}if(u.origin===origin&&/^\/assets\/(?:main|resources)\//.test(u.pathname))return origin+'/mirror/static2.pgsoft-games-demo.cc/1695365'+u.pathname+u.search;if(u.hostname==='local-assets.invalid')return origin+'/mirror/static2.pgsoft-games-demo.cc'+(/^\/[a-f0-9]{10}\.[a-f0-9]{5}\./.test(u.pathname)?'/1695365':'')+u.pathname+u.search;if(u.origin===origin&&/^\/[a-f0-9]{10}\.[a-f0-9]{5}\./.test(u.pathname))return origin+'/mirror/static2.pgsoft-games-demo.cc/1695365'+u.pathname+u.search;if(u.origin===origin&&/^\/(?:shared|1695365)\//.test(u.pathname)&&!u.pathname.endsWith('/index.html'))return origin+'/mirror/static2.pgsoft-games-demo.cc'+u.pathname+u.search;if(/(?:^|\.)pgsoft-games-demo\.cc$/.test(u.hostname))return origin+'/mirror/'+u.hostname+u.pathname+u.search;if(u.hostname.includes('google')||u.hostname.includes('cloudflare'))return 'data:application/javascript,';if(u.origin!==origin&&/^https?:$/.test(u.protocol)){debug.network.push({kind:'blocked-external',host:u.hostname,path:u.pathname});return origin+'/fixtures/unimplemented.json';}return input;}catch(e){return input;}}
  function translate(input){var result=translateRaw(input);if(window.__FD_CREATOR_PREVIEW_BASE__){try{var pu=new URL(result,location.href);if(pu.origin===origin){if(pu.pathname.endsWith('/main/index.bff14.js'))result=origin+'/project/offline-preview/editor-source.js';else if(/^\/(?:mirror|fixtures)\//.test(pu.pathname))result=origin+window.__FD_CREATOR_PREVIEW_BASE__+pu.pathname+pu.search;}}catch(_){}}try{var url=new URL(result,location.href);if(url.origin===origin&&/^\/(?:mirror|fixtures)\//.test(url.pathname)){url.searchParams.set('_local',window.__LOCAL_BUILD_VERSION__||'root-launch-v1');return url.href;}}catch(_){}return result;}
  fixtures['/web-api/game-proxy/v2/GameRule/Get']={file:'fixtures/game-rule.json',json:true};
  debug.translate=translate;
  window.fetch=function(resource,options){var url=typeof resource==='string'?resource:resource.url;var next=translate(url);if(next!==url){options=Object.assign({},options,{method:'GET'});delete options.body;resource=next;}return nativeFetch(resource,options);};
  XMLHttpRequest.prototype.open=function(method,url){this.__fdOriginalURL=String(url);var a=Array.prototype.slice.call(arguments);a[1]=translate(url);if(a[1]!==url&&(fixtures[new URL(url,location.href).pathname]||a[1].indexOf('blob:')===0))a[0]='GET';return nativeOpen.apply(this,a);};

  var nativeSend=XMLHttpRequest.prototype.send;XMLHttpRequest.prototype.send=function(body){if(/verifyOperatorPlayerSession(?:\?|$)/.test(this.__fdOriginalURL||'')){var authXHR=this,authType=this.responseType;platformAuth().then(function(auth){nativeOpen.call(authXHR,'GET',localJson(auth),true);authXHR.responseType=authType;nativeSend.call(authXHR,null);},function(e){debug.errors.push(e.message);authXHR.dispatchEvent(new ProgressEvent('error'));});return;}if(server&&/(?:GameWallet\/Get|ServerManager\/RefreshWallet|BetSummary\/Get|BetHistory\/Get)(?:\?|$)/.test(this.__fdOriginalURL||'')){var xhr=this,type=xhr.responseType,route=xhr.__fdOriginalURL;var load=/BetSummary|BetHistory/.test(route)?server.ready.then(function(){return server.historyAll();}).then(function(items){history=[];items.slice().reverse().forEach(function(round){var snapshotBalance=round.balanceAfter||server.balance,context=Object.assign({},server,{balance:snapshotBalance}),bt=Date.parse(round.createdAt)||Date.now(),cost=serverAPI.amount(round.cashBet||round.bet),win=serverAPI.amount(round.win),replay=server.replayFrames(round),previous=null,bd=replay.frames.map(function(frame){var raw=serverAPI.roundToRaw(frame,context,previous);previous=frame;return {bl:raw.bl,bt:bt,gd:raw,ib:false,tba:raw.tb,tid:round.id,twla:raw.np};});if(!bd.length)bd=[{bl:serverAPI.amount(snapshotBalance),bt:bt,gd:null,ib:false,tba:cost,tid:round.id,twla:win-cost}];appendHistoryRow({bt:bt,tid:round.id,gtba:cost,gtwa:win,gtwla:win-cost,cc:server.config.currency,ge:[1,11],mgcc:round.goldenDragon?0:1,fscc:round.goldenDragon?Math.max(0,replay.frames.length-1):0,wm:'C',bd:bd,replayComplete:replay.complete});});return historyResult(historyQuery(body));}):server.ready.then(function(){return server.refresh();}).then(function(){balance=serverAPI.amount(server.balance);return localWalletResponse().dt;});load.then(function(result){nativeOpen.call(xhr,'GET',localJson(result),true);xhr.responseType=type;nativeSend.call(xhr,null);},function(e){debug.errors.push(e.message);xhr.dispatchEvent(new ProgressEvent('error'));});return;} if(/\/BetReplay\/Get(?:\?|$)/.test(this.__fdOriginalURL||'')){var replayType=this.responseType,replayURL;try{replayURL=replayBlob(body);}catch(e){(debug.expectedErrors||(debug.expectedErrors=[])).push({code:'LOCAL_REPLAY',message:String(e.message||e)});replayURL=origin+'/fixtures/unimplemented.json';}nativeOpen.call(this,'GET',replayURL,true);this.responseType=replayType;return nativeSend.call(this,null);}if(/\/(?:BetSummary|BetHistory)\/Get(?:\?|$)/.test(this.__fdOriginalURL||'')){var query=historyQuery(body),type=this.responseType;nativeOpen.call(this,'GET',localJson(historyResult(query)),true);this.responseType=type;debug.historyQueries=debug.historyQueries||[];debug.historyQueries.push({dtf:query.dtf,dtt:query.dtt,bn:query.bn,rc:query.rc});return nativeSend.call(this,null);}return nativeSend.call(this,body);};
  [window.HTMLScriptElement,window.HTMLImageElement,window.HTMLAudioElement,window.HTMLLinkElement].forEach(function(C){if(!C)return;var property=C===HTMLLinkElement?'href':'src',d=Object.getOwnPropertyDescriptor(C.prototype,property);if(d&&d.set&&d.configurable)Object.defineProperty(C.prototype,property,{configurable:true,enumerable:d.enumerable,get:d.get,set:function(v){d.set.call(this,translate(v));}});});
  var originalSet=Element.prototype.setAttribute;Element.prototype.setAttribute=function(k,v){if(k==='src'||k==='href')v=translate(v);return originalSet.call(this,k,v);};
  window.gtag=function(){};window.dataLayer=[];
  var sequence=0,balance=100000,freeRemaining=0,freeTotal=0,freeWin=0,scenarioQueue=[],history=[];
  var savedSession=null;try{savedSession=JSON.parse(localStorage.getItem(localSessionKey)||'null');if(savedSession){sequence=savedSession.sequence||0;balance=savedSession.balance;freeRemaining=savedSession.freeRemaining||0;freeTotal=savedSession.freeTotal||0;freeWin=savedSession.freeWin||0;debug.lastResponse=savedSession.lastResponse;history=savedSession.history||[];}}catch(_){}
  // A paid entry and its automatic free steps form one history/replay round.
  // This also migrates previously saved one-row-per-step local histories.
  var loadedHistory=history;history=[];loadedHistory.forEach(appendHistoryRow);
  debug.resetSession=function(){localStorage.removeItem(localSessionKey);};
  debug.enqueue=function(){Array.prototype.push.apply(scenarioQueue,arguments);return scenarioQueue.length;};
  debug.setBalance=function(value){if(!Number.isFinite(value)||value<0)throw Error('Invalid local balance');balance=value;};
  debug.scenarios=['lose','small-win','win','big-only','mega-win','big-win','free-entry','free-step','free-exit','multiplier','sure-win','tease','insufficient','timeout','raw'];
  debug.snapshot=function(){return{sequence:sequence,balance:balance,freeRemaining:freeRemaining,freeTotal:freeTotal,freeWin:freeWin,queued:scenarioQueue.length};};
  function localError(type){if(window.shell&&shell.Error)return new shell.Error(type==='timeout'?shell.NetworkError.Domain:shell.ServerError.Domain,type==='timeout'?shell.NetworkError.HttpTimeoutError:3200,undefined,1);return Error('LOCAL_'+type.toUpperCase());}
  function localSpin(payload){
    var ds=window.__require('GDataSource').gameDataSource;if(!ds.__localTrace){ds.__localTrace=true;var update=ds.updateTransactionInfo;ds.updateTransactionInfo=function(){try{return update.apply(this,arguments);}catch(e){debug.errors.push(e.stack);persist();throw e;}};}
    [ds.transactionModel,ds.playerModel].forEach(function(model){for(var p=model;p&&p!==Object.prototype;p=Object.getPrototypeOf(p))Object.getOwnPropertyNames(p).filter(function(k){return /^deserializer/.test(k)&&typeof model[k]==='function';}).forEach(function(k){if(model[k].__localAdapter)return;var original=model[k];var wrapped=function(v){var local=decodeLocalReplay(v);return local||v&&v.__localRaw?local||v:original.apply(this,arguments);};wrapped.__localAdapter=true;model[k]=wrapped;});});
    var scenario=scenarioQueue.shift()||{},mode=typeof scenario==='string'?scenario:scenario.type;
    var isFree=freeRemaining>0,baseCost=Number(payload.cs)*Number(payload.ml)*5,sure=!isFree&&(!!payload.sw||mode==='sure-win');
    if(!Number.isFinite(baseCost)||baseCost<=0)throw Error('Invalid local bet');
    var feature=ds.systemModel&&ds.systemModel.featureBuy,cost=isFree?0:baseCost*(sure?(feature&&feature.betMultiplier||5):1);
    if(mode==='timeout')throw localError('timeout');if(mode==='insufficient'||cost>balance)throw localError('insufficient');
    var win=(sequence%3===1||sure)?baseCost*5:0;
    if((mode==='lose'||mode==='tease')&&!sure)win=0;if(mode==='win'||mode==='multiplier')win=baseCost*5;if(mode==='small-win')win=baseCost*.6;if(mode==='big-only')win=baseCost*20;if(mode==='mega-win')win=baseCost*40;if(mode==='big-win')win=baseCost*100;
    var before=balance;sequence++;balance=Math.round((balance-cost+win)*100)/100;
    if(mode==='free-entry'&&!isFree){freeTotal=Math.max(1,Math.min(100,Number(scenario.steps)||8));freeRemaining=freeTotal;freeWin=win;}
    else if(isFree){freeRemaining--;freeWin+=win;if(mode==='free-exit')freeRemaining=0;}
    var train=isFree?(sequence%2?[2,5]:[2,5,10]):[mode==='mega-win'?2:(mode==='multiplier'||mode==='big-win')?5:99],sizes=train.map(function(x){return x!==99;}),totalMultiplier=train.reduce(function(a,x){return a+(x===99?0:x);},0)||1;
    if(isFree&&win){var extra=win*(totalMultiplier-1);win+=extra;balance+=extra;freeWin+=extra;}
    var symbol=mode==='small-win'?6:(mode==='big-only'||mode==='mega-win'||mode==='big-win')?0:mode==='multiplier'?5:3,payout={0:100,3:25,5:5,6:3}[symbol];
    var raw={__localRaw:true,sid:String(sequence),psid:String(sequence-1),st:isFree?2:1,nst:freeRemaining?2:1,cs:payload.cs,ml:payload.ml,bl:balance,blb:before,blab:before-cost,tb:cost,tbb:cost,twb:win/totalMultiplier,tw:win,ctw:win,ssaw:win,aw:(isFree||freeRemaining)?freeWin:win,np:win-cost,gm:totalMultiplier,it:mode==='tease'||(mode==='free-entry'&&!isFree),swf:sure?1:0,fs:(isFree||freeRemaining)?{s:freeRemaining,ts:freeTotal,aw:freeWin}:null,mf:{mt:train,ms:sizes,mi:[]},cwc:win?1:0,pcwc:0,gwt:mode==='big-win'?1:0,fstc:null,ge:[1,11],rl:win?[2,symbol,4,5,symbol,6,7,symbol,2]:[2,3,4,5,6,7,3,4,5],wp:win?{'1':[1,4,7]}:null,lw:win?{'1':win/totalMultiplier}:null,rwsp:win?JSON.stringify({'1':payout}):null};
    if(mode==='raw'){Object.assign(raw,scenario.data||{});raw.sid=String(sequence);raw.psid=String(sequence-1);balance=raw.bl;cost=raw.tb;win=raw.tw;freeRemaining=raw.fs?Number(raw.fs.s)||0:0;if(raw.fs){freeTotal=Number(raw.fs.ts)||0;freeWin=Number(raw.fs.aw)||0;}}
    raw=withLocalWallet(raw);
    debug.spins.push({scenario:mode||'default',index:sequence,cost:cost,win:win,balance:balance,st:raw.st,nst:raw.nst});debug.lastResponse=raw;var bt=Date.now();raw.tst=bt;appendHistoryRow({bt:bt,tid:raw.sid,gtba:raw.tb,gtwla:raw.np,cc:'BRL',ge:raw.ge,mgcc:raw.st===1?1:0,fscc:raw.st===2?1:0,wm:'C',gtwa:raw.tw,bd:[{bl:raw.bl,bt:bt,gd:JSON.parse(JSON.stringify(raw)),ib:false,tba:raw.tb,tid:raw.sid,twla:raw.np}]});if(history.length>200)history.shift();debug.historyCount=history.length;try{localStorage.setItem(localSessionKey,JSON.stringify({sequence:sequence,balance:balance,freeRemaining:freeRemaining,freeTotal:freeTotal,freeWin:freeWin,lastResponse:raw,history:history}));}catch(_){}persist();return raw;
  }
  // The wallet panel consumes the same transaction metadata as the player model.
  // Keep legacy local saves compatible before they emit TransactionInfoUpdated.
  function withLocalWallet(raw){var value=Object.assign({},raw);if(typeof value.wk!=='string'||!value.wk)value.wk='0_C';if(typeof value.wt!=='string'||!value.wt)value.wt='C';if(!Number.isFinite(value.wid))value.wid=0;if(value.wbn===undefined)value.wbn=null;if(value.wfg===undefined)value.wfg=null;return value;}

  function gameInfo(dt){var info=Object.assign({},dt,{bl:balance,cc:currencySymbol()});if(server&&server.config){info.cs=server.config.betSizes.map(function(x){return serverAPI.amount(x);});info.ml=server.config.betLevels;info.mxl=server.config.baseBet;info.gcs=Object.assign({},dt.gcs,{swf:{is:server.config.modes.includes('sure_win'),bm:5}});}return info;}
  // A completed normal round is history, not an active win on launch.
  function startupTransaction(raw){
    if(server&&server.bootstrapped){freeRemaining=0;freeTotal=0;freeWin=0;if(server.round&&server.round.status==='playing'&&server.round.outcome){var active=serverAPI.roundToRaw(server.round,server,null,{snapshot:!!server.round.goldenDragon&&server.round.cursor>0});server.delivered=server.round.cursor;serverPrevious=JSON.parse(JSON.stringify(server.round));return active;}raw=Object.assign({},raw,{cs:serverAPI.amount(server.config.betSizes[0]),ml:server.config.betLevels[0]});}var result=withLocalWallet(Object.assign({},raw,{__localRaw:true,bl:balance}));
    if(freeRemaining>0)return result;
    Object.assign(result,{st:1,nst:1,rl:[2,3,4,5,6,7,3,4,5],wp:null,lw:null,rwsp:null,tw:0,twb:0,ctw:0,ssaw:0,aw:0,np:0,tb:0,tbb:0,blb:balance,blab:balance,fs:null,it:false,gm:1,gwt:0,cwc:0,pcwc:0,swf:0,mf:{mt:[99],ms:[false],mi:[]}});
    return result;
  }
  var collectTimer=setInterval(function(){if(!server||!server.bootstrapped||server.busy||server.collecting||Date.now()<server.collectAfter||!server.round||server.round.status!=='playing'||server.delivered!==server.round.cursor||server.round.goldenDragon&&server.round.freeRemaining>0)return;try{var start=document.getElementById('__startedButton');if(document.visibilityState==='hidden'||start&&start.getClientRects().length)return;var m=cc.find('Canvas').getComponent('Main'),state=m.nl.currentAppState.uiStateMachine.currentUIState;if(state.name!=='Idle State')return;server.collect().then(function(){balance=serverAPI.amount(server.balance);var ds=window.__require('GDataSource').gameDataSource;ds.playerModel.updatePlayerWalletInfo(Object.assign({},ds.lastGameInfoRawData.dt.ls.si,{bl:balance}));window.__require('SettingMenuHelper').settingMenuHelper.setBalance(balance,false);},function(e){debug.errors.push(e.message);});}catch(_){}},200);
  var timer=setInterval(function(){try{var framework=window.System&&System.get('bvframework');var C=framework&&framework.APIClient;if(!C||!C.prototype||debug.adapterInstalled)return;var originalInfo=C.prototype.getGameInfo;if(typeof originalInfo==='function'&&!originalInfo.__localRestore){var info=function(){if(server&&!this.__fdServerInfoReady){var self=this,args=arguments,first=!server.bootstrapped;var sync=first?server.ready:server.resync();sync.then(function(){server.bootstrapped=true;savedSession=null;debug.lastResponse=null;history=[];freeRemaining=0;freeTotal=0;freeWin=0;balance=serverAPI.amount(server.balance);self.__fdServerInfoReady=true;try{info.apply(self,args);}finally{self.__fdServerInfoReady=false;}} ,function(e){debug.errors.push(e.message);var cb=args[args.length-1];if(typeof cb==='function')cb(e);});return;}try{var ds=window.__require('GDataSource').gameDataSource;if(!ds.__localResume){ds.__localResume=true;var updateInfo=ds.updateGameInfo;ds.updateGameInfo=function(){var current=ds.lastGameInfoRawData;if(debug.lastResponse&&!ds.isGameReplaying&&current){var restored=startupTransaction(debug.lastResponse);ds.overwriteGameInfo(gameInfo(current.dt),restored);debug.resumed=true;return;}var r=updateInfo.apply(this,arguments);var last=debug.lastResponse;if(!ds.isGameReplaying){last=startupTransaction(last||ds.lastGameInfoRawData.dt.ls.si);[ds.transactionModel,ds.playerModel].forEach(function(model){for(var p=model;p&&p!==Object.prototype;p=Object.getPrototypeOf(p))Object.getOwnPropertyNames(p).filter(function(k){return /^deserializer/.test(k)&&typeof model[k]==='function';}).forEach(function(k){if(model[k].__localAdapter)return;var f=model[k],w=function(v){var local=decodeLocalReplay(v);return local||v&&v.__localRaw?withLocalWallet(local||v):f.apply(this,arguments);};w.__localAdapter=true;model[k]=w;});});ds.overwriteGameInfo(gameInfo(ds.lastGameInfoRawData.dt),last);debug.resumed=!!savedSession;}return r;};}}catch(e){debug.errors.push(e.stack);}return originalInfo.apply(this,arguments);};info.__localRestore=true;C.prototype.getGameInfo=info;}C.prototype.getWalletBalance=function(callback){if(server){server.refresh().then(function(){balance=serverAPI.amount(server.balance);callback(null,localWalletResponse());},callback);return;}debug.network.push({kind:'local-wallet-callback',route:'GameWallet/Get',found:true});setTimeout(function(){if(callback)callback(null,localWalletResponse());},180);};var original=C.prototype.requestEngine;if(typeof original!=='function')return;C.prototype.requestEngine=function(endpoint,payload,messages,callback){if(this.dataSource&&this.dataSource.isGameReplaying)return original.apply(this,arguments);if(/(?:^|\/)Spin$/.test(endpoint)){if(server){var before=serverPrevious;server.betSize=payload.cs;server.betLevel=payload.ml;server.beforeBalance=serverAPI.amount(server.balance);var bet=serverAPI.units(payload.cs*payload.ml*server.config.baseBet),mode=payload.sw?'sure_win':'basic';var failed=function(e){debug.errors.push(e.message);callback(e);};server.spin(bet,mode).then(function(round){var raw;try{raw=serverAPI.roundToRaw(round,server,before);server.delivered=round.cursor;serverPrevious=JSON.parse(JSON.stringify(round));balance=serverAPI.amount(server.balance);debug.spins.push({scenario:'server',roundId:round.id,cursor:round.cursor,balance:balance,win:raw.tw});}catch(e){failed(e);return;}callback(null,raw);},failed);return;}var result;try{result=localSpin(payload);}catch(e){(debug.expectedErrors||(debug.expectedErrors=[])).push({message:String(e.message||e),code:e.code,domain:e.domain});persist();setTimeout(function(){callback(e);},0);return;}setTimeout(function(){callback(null,result);},180);return;}return original.apply(this,arguments);};debug.adapterInstalled=true;debug.frameworkMethods=Object.getOwnPropertyNames(C.prototype);clearInterval(timer);}catch(e){debug.errors.push(String(e));}},20);
})();
