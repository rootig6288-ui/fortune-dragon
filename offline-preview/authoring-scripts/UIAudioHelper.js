// Restored from the original Cocos module factory: UIAudioHelper
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v8f=lf;
  if(!cc["_RF"]["push"](l,"57810qsxE9IZ4RLOmdbS6tE","UIAudioHelper")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["loadAudio"]=V["initUIAudioHelper"]=V["UIAudioIndex"]=void 0x0;
    var A,M,w,Q=require("./BVFramework"),S=require("./Utils"),f=require("./UIAudioConstant");
    (function(R){
      var v8n=v8f;
      R[R["BACK_OR_CLOSE"]=0x0]="BACK_OR_CLOSE",R[R["BUTTON_CLICK"]=0x1]="BUTTON_CLICK",R[R["LIST_ITEN_CLICK"]=0x2]="LIST_ITEN_CLICK",R[R["SLIDER_EFFECT"]=0x3]="SLIDER_EFFECT",R[R["WALLET_COUNTING_ABOVE"]=0x4]="WALLET_COUNTING_ABOVE";
    }
    (w=V["UIAudioIndex"]||(V["UIAudioIndex"]={
    }
    )),V["loadAudio"]=function(R){
      var v8Z=v8f;
      if(A){
        var Z=A;
        A=void 0x0,Z&&Z();
      }
      if(M){
        var H=M,G=void 0x0,O=function(){
          var v8I=m;
          H["off"]("loaderror",G),R&&R();
        }
        ;
        G=function(C,Y){
          var v8R=m;
          H["off"]("load",O),R&&R(Y);
        }
        ,H["once"]("load",O),H["once"]("loaderror",G),H["load"]();
      }
      else R&&R(Error("UIAudioHelper not initialized"));
    }
    ,V["initUIAudioHelper"]=function(R){
      var v8H=v8f;
      var Z=S["getCocosMajor"]()>=0x4?"/lib/ui_audio_helper/res/ui_audio":cc["url"]["raw"]("/resources/lib/ui_audio_helper/res/ui_audio.mp3");
      var H={
      }
      ;
      H["preload"]=!0x1;
      H["src"]=Z;
      H["sprite"]=f["UI_AUDIO"];
      M=new R(H),Q["getGameContext"]()['on']("Game.PlayUISound",function(G){
        var v8G=v8H;
        var O=I(G&&G["payload"]);
        M&&M["play"](O);
      }
      );
    }
    ,cc["_RF"]["pop"]());
  }
  function I(R){
    var v8O=v8f;
    if("eeawi"==="eeawi"){
      switch(R){
        case w["BUTTON_CLICK"]:return f["UI_AUDIO"]["menuIconPress"]["key"];
        case w["LIST_ITEN_CLICK"]:case w["SLIDER_EFFECT"]:return f["UI_AUDIO"]["sliderEffect"]["key"];
        case w["WALLET_COUNTING_ABOVE"]:return f["UI_AUDIO"]["walletCountingAbove"]["key"];
        case w["BACK_OR_CLOSE"]:default:return f["UI_AUDIO"]["btnPress"]["key"];
      }
    }
    else{
      K["replayModeHandler"]["replayStarted"]()&&this["enableSpinAction"]();
    }
  }

window.__FD_MODULES["UIAudioHelper"]=module.exports;
}).call(this);
