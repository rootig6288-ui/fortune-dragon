// Restored from the original Cocos module factory: DiscoBallController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Sk=lf;
  if(!cc["_RF"]["push"](l,"da4a0/OwAVLwJYqLXVAleIb","DiscoBallController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["GOLD_DISCOBALL_FADE_OUT_DURATION"]=V["GOLD_DISCOBALL_FADE_IN_DURATION"]=V["GOLD_DISCOBALL_FADE_IN_DELAYTIME"]=V["DISCOBALL_DEFAULT_POS"]=V["DISCO_BALL_MAX_HITTED"]=V["DISCO_BALL_SCALE_FACTOR"]=void 0x0;
    var A=require("./Utils"),M=require("./GConstants"),w=require("./Easing"),Q=require("./MainSceneHolderHandler"),S=cc["_decorator"],f=S["ccclass"],I=S["property"];
    V["DISCO_BALL_SCALE_FACTOR"]=1.03,V["DISCO_BALL_MAX_HITTED"]=0x5,V["DISCOBALL_DEFAULT_POS"]=cc['v2'](-0xc8,-0xc8),V["GOLD_DISCOBALL_FADE_IN_DELAYTIME"]=0.7,V["GOLD_DISCOBALL_FADE_IN_DURATION"]=0.2,V["GOLD_DISCOBALL_FADE_OUT_DURATION"]=0.2;
    var R=function(Z){
      var ST=Sk;
      function H(){
        var Sg=m;
        var G=null!==Z&&Z["apply"](this,arguments)||this;
        return G["discoBallHolderNode"]=void 0x0,G["discoBallYellowBgNode"]=void 0x0,G["discoBallAnim"]=void 0x0,G["discoBallSurfaceAnim"]=void 0x0,G["particleExplosionAnim"]=void 0x0,G["particleFlashAnim"]=void 0x0,G["raysAnim"]=void 0x0,G["goldDiscoballSpinAnim"]=void 0x0,G["goldDiscoballAnim"]=void 0x0,G["discoballSpinVfxAnim"]=void 0x0,G["discoballGlowNode"]=void 0x0,G['Ns']=void 0x0,G['Es']=0x0,G['Ls']=void 0x0,G;
      }
      return __extends(H,Z),H["prototype"]["init"]=function(G){
        var Su=ST;
        if("WgFpr"==="WgFpr"){
          this['Es']=0x0,this["discoBallHolderNode"]["scale"]=0.9,this["discoBallHolderNode"]["opacity"]=0xff,this["discoBallAnim"]["node"]["opacity"]=0xff,this["discoBallAnim"]["play"](),this["discoBallYellowBgNode"]["opacity"]=0xff,this["discoBallHolderNode"]["setPosition"](V["DISCOBALL_DEFAULT_POS"]),this['Ns']=G;
        }
        else{
          'use strict';
          if(!cc["_RF"]["push"](X,"478c5ZURp1N1Ide2QVm+Hgx","RegionUtils")){
            var O=O["get"]("bvframework")["RegionUtils"];
            for(var C in O)w["exports"][C]=O[C];
            Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
          }
        }
      }
      ,H["prototype"]["getDiscoBallNode"]=function(){
        var Sr=ST;
        if("txYto"!=="txYto"){
          var G={
          }
          ;
          G["scale"]=0.9;
          var O={
          }
          ;
          O["scale"]=1.1;
          var C={
          }
          ;
          C["scale"]=1.05;
          var Y={
          }
          ;
          Y["scale"]=0x1;
          G?cc["tween"](this["node"])['to'](0.05,G)["start"]():cc["tween"](this["node"])['to'](0.05,O)['to'](0.05,C)['to'](0.05,Y)["start"]();
        }
        else{
          return this["discoBallHolderNode"];
        }
      }
      ,H["prototype"]["stopDiscoBallAnim"]=function(){
        var Sa=ST;
        this["discoBallAnim"]["setCurrentTime"](0x0),this["discoBallAnim"]["stop"]();
      }
      ,H["prototype"]["setToBonusIntroHolder"]=function(){
        var SP=ST;
        this["discoBallHolderNode"]["removeFromParent"](!0x1),this['Ns']["addChild"](this["discoBallHolderNode"]);
      }
      ,H["prototype"]["resetHolderToDefault"]=function(){
        var Si=ST;
        this["discoBallHolderNode"]["removeFromParent"](!0x1),this["node"]["addChild"](this["discoBallHolderNode"]);
      }
      ,H["prototype"]["playHittedEffects"]=function(G){
        var SL=ST;
        this['Es']<=V["DISCO_BALL_MAX_HITTED"]&&this['Es']++;
        var O,C,Y=function(){
          G&&G();
        }
        ;
        var p={
        }
        ;
        p["easing"]=w["TweenEasingTypes"]["cubicOut"];
        var N={
        }
        ;
        N["easing"]=w["TweenEasingTypes"]["cubicIn"];
        this["discoBallSurfaceAnim"]["node"]["opacity"]=0xff,this["particleExplosionAnim"]["node"]["opacity"]=0xff,this['Ps'](this["particleExplosionAnim"]),this['Ps'](this["discoBallSurfaceAnim"]),this['Es']>0x1&&(this["raysAnim"]["node"]["opacity"]=0xff,this["raysAnim"]["play"]()),this['Es']>=0x4&&!this["particleFlashAnim"]["getAnimationState"](this["particleFlashAnim"]["defaultClip"]["name"])["isPlaying"]&&this['Ps'](this["particleFlashAnim"]),this['Es']<=V["DISCO_BALL_MAX_HITTED"]?(O=Y,C=this["discoBallHolderNode"]["scale"],cc["tween"](this["discoBallHolderNode"])["delay"](0.2)['to'](0.2,{
          'scale':1.08*C}
        ,p)['to'](0.2,{
          'scale':C*V["DISCO_BALL_SCALE_FACTOR"]}
        ,N)["call"](function(){
          O&&O();
        }
        )["start"]()):A["delayCallback"](0.5)(Y);
      }
      ,H["prototype"]["reset"]=function(){
        var f0=ST;
        this['Es']=0x0,this["discoBallHolderNode"]["scale"]=0.9,this["discoBallHolderNode"]['y']=0x0,this["cleanUpAllEffects"](),this["discoBallYellowBgNode"]["opacity"]=0xff,this["discoBallAnim"]["node"]["opacity"]=0xff,this["discoBallAnim"]["node"]["color"]=M["WHITE"],this["discoBallAnim"]["play"]();
      }
      ,H["prototype"]["stopHittedAnim"]=function(){
        var f1=ST;
        if("AKaXE"!=="AKaXE"){
          var G=Q&&S["rawData"]?f["rawData"]:null,O=M["getSlotItem"](I);
          R["spawnWildItem"](Z,O),H["playAllLines"](G,!0x0,G["settingMenuHelper"]["turboSpinOn"],O);
        }
        else{
          this['Ls']&&this['Ls']();
        }
      }
      ,H["prototype"]["cleanUpAllEffects"]=function(){
        var f2=ST;
        this["discoBallHolderNode"]["scale"]=0.9,this["discoBallHolderNode"]['y']=0x0,this["discoBallYellowBgNode"]["opacity"]=0x0,this["discoBallYellowBgNode"]["stopAllActions"](),this["discoBallAnim"]["node"]["opacity"]=0x0,this["discoBallAnim"]["node"]["color"]=M["WHITE"],this["discoBallAnim"]["setCurrentTime"](0x0),this["discoBallAnim"]["stop"](),this["stopHittedAnim"](),this['di'](this["discoBallSurfaceAnim"]),this['di'](this["particleExplosionAnim"]),this['di'](this["particleFlashAnim"]),this['di'](this["raysAnim"]),this["discoballGlowNode"]["opacity"]=0x0,this['di'](this["goldDiscoballAnim"]),this['di'](this["goldDiscoballSpinAnim"]),this['di'](this["discoballSpinVfxAnim"]);
      }
      ,H["prototype"]["discoBallMoveHalfWay"]=function(G){
        var f3=ST;
        if("QBkpy"==="xJRLy"){
          var Y=this;
          return function(p){
            var f4=f3;
            Y["setupNewWorld"](p);
          }
          ;
        }
        else{
          var O={
          }
          ;
          O["scale"]=1.1;
          var C={
          }
          ;
          C["opacity"]=0xaf;
          cc["tween"](this["discoBallHolderNode"])["parallel"](cc["tween"]()["bezierTo"](Q["ZOOM_OUT_DURATION"],M["DISCOBALL_HALFWAY_PATH"][0x0],M["DISCOBALL_HALFWAY_PATH"][0x1],M["DISCOBALL_HALFWAY_PATH"][0x2]),cc["tween"]()['to'](Q["ZOOM_OUT_DURATION"],O))["call"](function(){
            G&&G();
          }
          )["start"](),this["goldDiscoballSpinAnim"]["play"](),cc["tween"](this["goldDiscoballSpinAnim"]["node"])['to'](Q["ZOOM_OUT_DURATION"],C)["start"]();
        }
      }
      ,H["prototype"]["discoBallTeaseFailed"]=function(G){
        var f5=ST;
        var O={
        }
        ;
        O["opacity"]=0x0;
        var C={
        }
        ;
        C["easing"]=w["TweenEasingTypes"]["cubicOut"];
        var Y={
        }
        ;
        Y["scale"]=0x1;
        cc["tween"](this["goldDiscoballSpinAnim"]["node"])['to'](V["GOLD_DISCOBALL_FADE_OUT_DURATION"],O)["start"](),cc["tween"](this["discoBallHolderNode"])["parallel"](cc["tween"]()['to'](Q["ZOOM_IN_DURATION"]+0.2,{
          'position':cc['v3'](M["DISCOBALL_FAILED_PATH"][0x2])}
        ,C),cc["tween"]()['to'](Q["ZOOM_IN_DURATION"]+0.2,Y))["call"](function(){
          var f6=f5;
          if("CWYRK"!=="CWYRK"){
            A?w(function(){
              var f7=f6;
              Q["isStateRunning"]&&S['B']();
            }
            ):w['B']();
          }
          else{
            G&&G();
          }
        }
        )["start"]();
      }
      ,H["prototype"]["discoBallTeaseSuccuess"]=function(G){
        var f8=ST;
        var O=this;
        var C={
        }
        ;
        C["opacity"]=0xff;
        var Y={
        }
        ;
        Y["scale"]=1.6;
        this["goldDiscoballSpinAnim"]["play"](),cc["tween"](this["goldDiscoballSpinAnim"]["node"])['to'](0.2,C)["call"](function(){
          var f9=f8;
          O["discoBallAnim"]["node"]["opacity"]=0x0,O["discoBallAnim"]["setCurrentTime"](0x0),O["discoBallAnim"]["stop"]();
        }
        )["start"](),cc["tween"](this["discoBallHolderNode"])["parallel"](cc["tween"]()["bezierTo"](M["MOVE_TO_MTP_DURATION"],M["DISCOBALL_SUCCUESS_PATH"][0x0],M["DISCOBALL_SUCCUESS_PATH"][0x1],M["DISCOBALL_SUCCUESS_PATH"][0x2]),cc["tween"]()['to'](M["MOVE_TO_MTP_DURATION"],Y))["call"](function(){
          var fv=f8;
          var p={
          }
          ;
          p["opacity"]=0xff;
          O["discoballSpinVfxAnim"]["node"]["opacity"]=0xff,O["discoballSpinVfxAnim"]["play"](),O["goldDiscoballAnim"]["play"](),cc["tween"](O["goldDiscoballAnim"]["node"])['to'](0.2,p)["call"](function(){
            var fK=fv;
            if("pupyU"==="pupyU"){
              O["goldDiscoballSpinAnim"]["node"]["opacity"]=0x0,O["goldDiscoballSpinAnim"]["setCurrentTime"](0x0),O["goldDiscoballSpinAnim"]["stop"]();
            }
            else{
              Y&&p();
            }
          }
          )["start"](),G&&G();
        }
        )["start"]();
      }
      ,H["prototype"]["discoBallScaleDown"]=function(G){
        var fD=ST;
        if("uJCjv"!=="tBdRG"){
          var O=this;
          var C={
          }
          ;
          C["opacity"]=0x0;
          C["scale"]=0x0;
          var Y={
          }
          ;
          Y["easing"]=w["TweenEasingTypes"]["sineOut"];
          cc["tween"](this["discoBallHolderNode"])["call"](function(){
            var fm=fD;
            var p={
            }
            ;
            p["opacity"]=0xff;
            cc["tween"](O["discoballGlowNode"])['to'](0.2,p)["start"]();
          }
          )["delay"](0.2)['to'](0.5,C,Y)["call"](function(){
            G&&G();
          }
          )["start"]();
        }
        else{
          var p=this;
          if(N&&w["length"]>=0x0)for(var N=function(d){
            var fl=fD;
            var x=p[d];
            x&&(x["node"]["stopAllActions"](),x["positionIndex"]+=0x4,x["node"]["runAction"](cc["sequence"](cc["moveBy"](N["SLOT_EFFECT_TIMING"]["SLOT_SHIFTING_DURATION"],y["SLOT_ITEM_SIZE"]["width"],0x0)["easing"](cc["easeSineInOut"]()),cc["callFunc"](function(){
              var fV=fl;
              x["positionIndex"]>=0x14?p['bv'](x["node"]):d[x["positionIndex"]]=x,x[d]=void 0x0;
            }
            ))));
          }
          ,y=R["length"];
          y>-0x1;
          y--)N(y);
        }
      }
      ,H["prototype"]["resetDiscoBallMove"]=function(){
        var fX=ST;
        this["discoBallHolderNode"]["setPosition"](V["DISCOBALL_DEFAULT_POS"]),this["discoBallHolderNode"]["opacity"]=0xff,this["discoBallHolderNode"]["scale"]=0x1;
      }
      ,H["prototype"]["hideDiscoBall"]=function(){
        var fA=ST;
        if("Qudwh"!=="Qudwh"){
          O["stopPropagation"]();
          var G=C["getLocation"]()['x']-Y['Om'],O=p['Am']+G;
          if(O<N)y['x']=d,x["setLight"](q);
          else if(O>W)p['x']=F,b["setLight"](0x0);
          else{
            var C=B["round"](G/0xb7),Y=0xb7*C,p=j['Am']+Y;
            k['x']=p,g["setLight"](-((T['mm']+R['Am'])/0xb7+C));
          }
        }
        else{
          this["discoBallHolderNode"]["opacity"]=0x0;
        }
      }
      ,H["prototype"]["showDiscoBall"]=function(){
        var fo=ST;
        this["discoBallHolderNode"]["opacity"]=0xff;
      }
      ,H["prototype"]['Ps']=function(G){
        var fM=ST;
        G["node"]["opacity"]=0xff,G["play"]();
      }
      ,H["prototype"]['di']=function(G){
        var fs=ST;
        if("zfzTF"==="zfzTF"){
          G["node"]["opacity"]=0x0,G["stop"](),G["setCurrentTime"](0x0);
        }
        else{
          X["pool"]?A["pool"]["put"](w["item"]):M["item"]["destroy"]();
        }
      }
      ,__decorate([I(cc["Node"])],H["prototype"],"discoBallHolderNode",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"discoBallYellowBgNode",void 0x0),__decorate([I(cc["Animation"])],H["prototype"],"discoBallAnim",void 0x0),__decorate([I(cc["Animation"])],H["prototype"],"discoBallSurfaceAnim",void 0x0),__decorate([I(cc["Animation"])],H["prototype"],"particleExplosionAnim",void 0x0),__decorate([I(cc["Animation"])],H["prototype"],"particleFlashAnim",void 0x0),__decorate([I(cc["Animation"])],H["prototype"],"raysAnim",void 0x0),__decorate([I(cc["Animation"])],H["prototype"],"goldDiscoballSpinAnim",void 0x0),__decorate([I(cc["Animation"])],H["prototype"],"goldDiscoballAnim",void 0x0),__decorate([I(cc["Animation"])],H["prototype"],"discoballSpinVfxAnim",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"discoballGlowNode",void 0x0),__decorate([f],H);
    }
    (cc["Component"]);
    V["default"]=R,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["DiscoBallController"]=module.exports;
}).call(this);
