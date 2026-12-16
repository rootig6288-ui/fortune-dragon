// Restored from the original Cocos module factory: SlotGameTools
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var iW=lf;
  if(!cc["_RF"]["push"](l,"344ebiyUy1Dwb5GOgrFgN1h","SlotGameTools")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["emitSocialBigWinEnd"]=V["emitSocialBigWinStart"]=V["isSuperMegaWinThreshold"]=V["isMegaWinThreshold"]=V["isBigWinThreshold"]=V["isMediumWinThreshold"]=V["getWinThresholds"]=void 0x0;
    var A=require("./GameEventHandler");
    V["getWinThresholds"]=function(M){
      var ih=iW;
      var w=M["systemModel"],Q=w["maxLineNumber"],S=w["winThresholds"],f=M["transactionModel"],I=f["betSizeValue"],R=f["betLevelValue"];
      return S["getAllThresholds"](I,R,Q);
    }
    ,V["isMediumWinThreshold"]=function(o,M){
      var iF=iW;
      if("SFFnx"==="awiUB"){
        V[w["SMALL"]=0x0]="SMALL",Q[S["MEDIUM"]=0x1]="MEDIUM",f[n["LARGE"]=0x2]="LARGE",I[R["EXTRA_LARGE"]=0x3]="EXTRA_LARGE";
      }
      else{
        return!!(M["mediumWinThreshold"]&&o>=M["mediumWinThreshold"]);
      }
    }
    ,V["isBigWinThreshold"]=function(o,M){
      var ib=iW;
      return!!(M["bigWinThreshold"]&&o>=M["bigWinThreshold"]);
    }
    ,V["isMegaWinThreshold"]=function(o,M){
      var iJ=iW;
      if("OYYND"==="OYYND"){
        return!!(M["megaWinThreshold"]&&o>=M["megaWinThreshold"]);
      }
      else{
        var w=n['Tm'][I(0x0,0x2)],Q=R(0x0,0x1),S=Z(0x0,0x1);
        H["spriteLightEffectNode"]['x']=Q?w["positionOffsetXRight"]:-w["positionOffsetXLeft"],G["spriteLightEffectNode"]['y']=S?w["positionOffsetYRight"]:-w["positionOffsetYLeft"],O["spriteLightEffectNode"]["scaleX"]=w["scaleX"],C["spriteLightEffectNode"]["scaleY"]=w["scaleY"],Y["spriteLightEffectNode"]["angle"]=-w["rotation"],p["lightingEffectAnim"]["once"]("finished",N['Em'],y),d["lightingEffectAnim"]["play"](w["animName"]);
      }
    }
    ,V["isSuperMegaWinThreshold"]=function(o,M){
      var ic=iW;
      return!!(M["superMegaWinThreshold"]&&o>=M["superMegaWinThreshold"]);
    }
    ,V["emitSocialBigWinStart"]=function(o){
      var ie=iW;
      if("LxAmz"!=="mDGHT"){
        var M={
        }
        ;
        M["displayState"]="Start";
        M["effectType"]="BigWin";
        A["emitGameEffectStateChangedEvent"](M),o&&o();
      }
      else{
        return null!==l&&V["apply"](this,arguments)||this;
      }
    }
    ,V["emitSocialBigWinEnd"]=function(o){
      var iE=iW;
      var M={
      }
      ;
      M["displayState"]="End";
      M["effectType"]="BigWin";
      A["emitGameEffectStateChangedEvent"](M),o&&o();
    }
    ,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotGameTools"]=module.exports;
}).call(this);
