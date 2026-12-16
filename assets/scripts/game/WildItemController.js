// Restored from the original Cocos module factory: WildItemController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var vvS=lf;
  if(!cc["_RF"]["push"](l,"496e1GXTX5JJZrmIfPj/odc","WildItemController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./Utils"),M=require("./GConstants"),w=require("./SpineConfigHandler"),Q=require("./SlotProperties"),S=cc["_decorator"],f=S["ccclass"],I=S["property"],R=function(Z){
      var vvn=vvS;
      function H(){
        var vvf=m;
        if("HNQDY"==="DYcGm"){
          l?(this["node"]["active"]=!0x0,V["deferCallback"](this)(this["enableTouchInteraction"])):(this["disableTouchInteraction"](),this["node"]["active"]=!0x1);
        }
        else{
          var G=null!==Z&&Z["apply"](this,arguments)||this;
          var O={
          }
          ;
          O["IDLE"]="idle";
          O["EXIT"]="exit";
          O["SPAWN"]="spawn";
          O["WIN"]="win";
          O["WIN_IDLE"]="win_idle";
          return G["SPINE_ANIME"]=O,G["wildHolder"]=void 0x0,G["wildBgSpriteNode"]=void 0x0,G["trailHeadNode"]=void 0x0,G["wildSurfaceGlowAnim"]=void 0x0,G["trailParticle"]=void 0x0,G["wildSpine"]=void 0x0,G['EM']=void 0x0,G['LM']=void 0x0,G['Iv']=void 0x0,G['PM']=void 0x0,G['mv']=void 0x0,G['Sv']=void 0x0,G;
        }
      }
      return __extends(H,Z),H["prototype"]["setup"]=function(G,O){
        var vvI=vvn;
        this["wildSpine"]["skeletonData"]=w["spineConfigHandler"]["getSymbolSpine"](Q["SLOT_INDEX"]["WILD"]),this['PM']=!0x1,this['LM']=!0x1,this['EM']=O,this['Iv']=G;
      }
      ,H["prototype"]["hide"]=function(){
        var vvR=vvn;
        this["node"]["opacity"]=0x0;
      }
      ,H["prototype"]["show"]=function(){
        var vvZ=vvn;
        this["node"]["opacity"]=0xff;
      }
      ,Object["defineProperty"](H["prototype"],"positionIndex",{
        'get':function(){
          return this['Iv'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](H["prototype"],"enqueueWithPaySelect",{
        'get':function(){
          var vvH=vvn;
          if("DWUhX"!=="BFImt"){
            return this['LM'];
          }
          else{
            var G=V[X];
            G["enabled"]=!0x1,this["contentNode"]["removeChild"](G["view"]);
            var O=A["indexOf"](G);
            this["navigationBar"]["removeItemsAtIndex"](O),G["node"]["destroy"]();
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](H["prototype"],"isAtBackground",{
        'get':function(){
          return this['EM'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](H["prototype"],"setEnqueueWithPaySelect",{
        'set':function(G){
          var vvG=vvn;
          if("LuzxK"!=="LuzxK"){
            var O=this[w['mh']],C=this[M['ph']][O];
            return C?C["reset"]():(C=new V(),this[w['ph']]["push"](C)),this[Q['mh']]++,this[S['Oh']]=C,C;
          }
          else{
            this['LM']=G;
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](H["prototype"],"setIsAtBackground",{
        'set':function(G){
          var vvO=vvn;
          if("hOMMN"==="YxsiE"){
            var O=this["deserializer"](V),C=O['mw'],Y=O['bw'],p=O["mgw"],N=O["smgw"];
            this['in']=X["parse"](A["stringify"](O)),this['$M']=C,this['tI']=Y,this['iI']=p,this['sI']=N;
          }
          else{
            this['EM']=G;
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),H["prototype"]["spawnWild"]=function(G){
        var vvC=vvn;
        var O=this;
        this['RM'](),this["wildHolder"]["opacity"]=0xff,this["wildSpine"]["setAnimation"](0x0,this["SPINE_ANIME"]["SPAWN"],!0x1),this["wildSpine"]["setCompleteListener"](function(){
          var vvY=vvC;
          O["wildSpine"]["clearTracks"](),O["wildSpine"]["setToSetupPose"](),O["wildSpine"]["setAnimation"](0x0,O["SPINE_ANIME"]["IDLE"],!0x0);
        }
        ),G&&G();
      }
      ,H["prototype"]["playWildExit"]=function(G){
        var vvp=vvn;
        this['RM'](),this["wildSpine"]["setAnimation"](0x0,this["SPINE_ANIME"]["EXIT"],!0x1),G&&G();
      }
      ,H["prototype"]["playWildWin"]=function(G){
        var vvt=vvn;
        var O=this;
        this['PM']=!0x0;
        var C=function(){
          var vvN=m;
          O['mv']&&O['mv'](),O['mv']=void 0x0;
          var p=O["wildSpine"]["setAnimation"](0x0,O["SPINE_ANIME"]["WIN_IDLE"],!0x0);
          O['Sv']=A["delayCallback"](0x3*p["animation"]["duration"])(Y);
        }
        ,Y=function(){
          var vvy=m;
          if("swWsC"==="jhJhl"){
            var N=C["getCocosMajor"]()>=0x4?"/lib/ui_audio_helper/res/ui_audio":cc["url"]["raw"]("/resources/lib/ui_audio_helper/res/ui_audio.mp3");
            var y={
            }
            ;
            y["preload"]=!0x1;
            y["src"]=N;
            y["sprite"]=S["UI_AUDIO"];
            w=new Q(y),f["getGameContext"]()['on']("Game.PlayUISound",function(d){
              var vvd=vvy;
              var x=N(d&&d["payload"]);
              H&&G["play"](x);
            }
            );
          }
          else{
            O['Sv']&&O['Sv'](),O['Sv']=void 0x0;
            var p=O["wildSpine"]["setAnimation"](0x0,O["SPINE_ANIME"]["WIN"],!0x1);
            O['mv']=A["delayCallback"](p["animation"]["duration"])(C);
          }
        }
        ;
        this["wildSpine"]["clearTracks"](),this["wildSpine"]["setToSetupPose"](),this['RM'](),Y(),G&&G();
      }
      ,H["prototype"]["playWildIdle"]=function(G){
        var vvx=vvn;
        if("VPyxJ"==="epfIN"){
          var O=this["node"]["width"],C=this["leftItemContainer"],Y=-O/0x2+l+C["width"]/0x2,p=this["rightItemContainer"],N=O/0x2-V-p["width"]/0x2;
          C['x']=Y,p['x']=N;
        }
        else{
          this['PM']?(this['RM'](),this["wildSpine"]["setAnimation"](0x0,this["SPINE_ANIME"]["IDLE"],!0x0),this['PM']=!0x1,G&&G()):G&&G();
        }
      }
      ,H["prototype"]["tintWildItem"]=function(G,O){
        var vvq=vvn;
        void 0x0===O&&(O=!0x0),G?O?this["wildSpine"]["node"]["color"]=M["WHITE"]:cc["tween"](this["wildSpine"]["node"])['to'](0.2,{
          'color':M["WHITE"]}
        )["start"]():O?this["wildSpine"]["node"]["color"]=M["GRAY"]:cc["tween"](this["wildSpine"]["node"])['to'](0.2,{
          'color':M["GRAY"]}
        )["start"]();
      }
      ,H["prototype"]["playWildCollect"]=function(G,O){
        var vvW=vvn;
        var C=this;
        var Y={
        }
        ;
        Y["opacity"]=0xff;
        Y["scale"]=1.4;
        var p={
        }
        ;
        p["opacity"]=0x0;
        p["scale"]=1.3;
        var N={
        }
        ;
        N["scale"]=1.2;
        var y={
        }
        ;
        y["scale"]=0x1;
        this["wildCollectEffectCleanup"](),cc["tween"](this["wildBgSpriteNode"])['to'](0.2,Y)['to'](0.5,p)["start"](),cc["tween"](this["wildHolder"])['to'](0.2,N)['to'](0.1,y)["start"](),this["wildSurfaceGlowAnim"]["node"]["opacity"]=0xff,this["wildSurfaceGlowAnim"]["play"](),this["trailHeadNode"]["opacity"]=0xff;
        var d=this["node"]["convertToNodeSpaceAR"](G);
        var x={
        }
        ;
        x["position"]=d;
        var q={
        }
        ;
        q["position"]=d;
        cc["tween"](this["trailHeadNode"])['to'](0.3,x)["start"](),this["trailParticle"]["node"]["opacity"]=0xff,cc["tween"](this["trailParticle"]["node"])['to'](0.3,q)["call"](function(){
          var vvh=vvW;
          C["wildCollectEffectCleanup"](),O&&O();
        }
        )["start"](),this["trailParticle"]["resetSystem"]();
      }
      ,H["prototype"]["wildCollectEffectCleanup"]=function(){
        var vvF=vvn;
        this["wildBgSpriteNode"]["opacity"]=0x0,this["wildSurfaceGlowAnim"]["node"]["opacity"]=0x0,this["wildSurfaceGlowAnim"]["setCurrentTime"](0x0),this["wildSurfaceGlowAnim"]["stop"](),this["trailHeadNode"]["opacity"]=0x0,this["trailHeadNode"]["position"]=cc['v3'](0x0,0x0,0x0),this["trailParticle"]["node"]["opacity"]=0x0,this["trailParticle"]["node"]["position"]=cc['v3'](0x0,0x0,0x0),this["trailParticle"]["stopSystem"]();
      }
      ,H["prototype"]["cleanup"]=function(){
        var vvb=vvn;
        this["wildCollectEffectCleanup"](),this["wildSpine"]["skeletonData"]=void 0x0,this["wildSpine"]["node"]["color"]=M["WHITE"],this['PM']=!0x1,this['LM']=!0x1,this['RM']();
      }
      ,H["prototype"]["instantStop"]=function(G){
        var vvJ=vvn;
        this["cleanup"](),G&&G();
      }
      ,H["prototype"]["unuse"]=function(){
        var vvc=vvn;
        this["cleanup"]();
      }
      ,H["prototype"]["reuse"]=function(){
        var vve=vvn;
        this["cleanup"]();
      }
      ,H["prototype"]['RM']=function(){
        var vvE=vvn;
        this['mv']&&this['mv'](),this['mv']=void 0x0,this['Sv']&&this['Sv'](),this['Sv']=void 0x0,this["wildSpine"]["setCompleteListener"](A["emptyFunc"]);
      }
      ,__decorate([I(cc["Node"])],H["prototype"],"wildHolder",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"wildBgSpriteNode",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"trailHeadNode",void 0x0),__decorate([I(cc["Animation"])],H["prototype"],"wildSurfaceGlowAnim",void 0x0),__decorate([I(cc["ParticleSystem"])],H["prototype"],"trailParticle",void 0x0),__decorate([I(sp["Skeleton"])],H["prototype"],"wildSpine",void 0x0),__decorate([f],H);
    }
    (cc["Component"]);
    V["default"]=R,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["WildItemController"]=module.exports;
}).call(this);
