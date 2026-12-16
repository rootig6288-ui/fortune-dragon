const Base=require(Editor.url('app://editor/share/assets/meta/custom-asset.ccc')),fs=require('fs');
class RestoredAsset extends Base{
  static defaultType(){return 'restored-asset';}
  importJSON(file,data){super.importJSON(file,data);const root=Array.isArray(data)?data[0]:data;if(root._native){const p=require('path').join(Editor.Project.path,'source/native',this.uuid+root._native);if(fs.existsSync(p))fs.copyFileSync(p,this._assetdb._uuidToImportPathNoExt(this.uuid)+root._native);}}
  assetType(){try{const file=this._assetdb.uuidToFspath(this.uuid),data=JSON.parse(fs.readFileSync(file,'utf8'));return (Array.isArray(data)?data[0]:data).__type__||'cc.Asset';}catch(e){return 'cc.Asset';}}
}
function onBuild(options,callback){
  try{
    if(options.platform==='web-mobile'||options.platform==='web-desktop'){
      const project=Editor.Project.path,script=require('path').join(project,'tools/package-offline.cjs');
      // A fresh Node process owns packaging. No module cached by this Editor can
      // substitute an older implementation after the source file changes.
      const result=require('child_process').spawnSync(process.execPath,[script,options.dest],{cwd:project,env:Object.assign({},process.env,{ELECTRON_RUN_AS_NODE:'1'}),encoding:'utf8',windowsHide:true,maxBuffer:4*1024*1024});
      if(result.error)throw result.error;if(result.status!==0)throw new Error('Local packaging failed: '+(result.stderr||result.stdout||result.status));
      const report=JSON.parse(fs.readFileSync(require('path').join(project,'restoration/packaged-build.json'),'utf8'));
      if(report.packagerVersion!==3||report.layout!=='single runtime resource bundle; no preview archive merge')throw new Error('Unexpected legacy packaging output');
      console.log('[restoration-tools] fresh-process packaging completed: '+options.dest);
    }
    callback();
  }catch(e){callback(e);}
}
onBuild.__localPackagingOwner=true;
function installBuildHook(){
  if(typeof Editor.Builder.listeners==='function')for(const handler of Editor.Builder.listeners('build-finished')){
    if(handler.__localPackagingOwner||(handler.name==='onBuild'&&String(handler).indexOf('package-offline.cjs')>=0))Editor.Builder.removeListener('build-finished',handler);
  }
  Editor.Builder.on('build-finished',onBuild);
}
let preview;
module.exports={load(){Editor.assetdb.register('.fdasset',false,RestoredAsset);installBuildHook();const previewModule=require.resolve('../../tools/creator-preview.cjs');delete require.cache[previewModule];preview=require(previewModule).start(Editor.Project.path);preview.ready.catch(e=>console.error(e));},unload(){if(preview)preview.close();Editor.Builder.removeListener('build-finished',onBuild);Editor.assetdb.unregister(RestoredAsset);}};
