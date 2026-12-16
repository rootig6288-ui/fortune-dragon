// Restored from the original Cocos module factory: ButtonHitTest
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Qa=lf;
  if(!cc["_RF"]["push"](l,"95aac3PHb1J8pXlbPzijfq9","ButtonHitTest")){
    V["__esModule"]=!0x0,V["buttonHitTest"]=function(M){
      var QP=Qa;
      var w=cc["EventListener"]["ListenerID"]["TOUCH_ONE_BY_ONE"];
      cc["internal"]["eventManager"][A['os']](w,cc["director"]["getScene"]());
      var Q=cc["internal"]["eventManager"][A['rs']](w);
      if(!Q)return!0x1;
      for(var S,f=Q[A['hs']],I=M["parent"]["convertToWorldSpaceAR"](M["getPosition"]()),R=0x0;
      R<f["length"];
      ++R)if(f[R]["owner"][A['as']](I,f[R])){
        S=f[R]["owner"];
        break;
      }
      return S&&S===M;
    }
    ;
    var X={
    }
    ;
    X['os']="_sortListenersOfSceneGraphPriority";
    X['rs']="_getListeners";
    X['as']="_hitTest";
    X['hs']="_sceneGraphListeners";
    var A=cc["Enum"](X);
    cc["_RF"]["pop"]();
  }

window.__FD_MODULES["ButtonHitTest"]=module.exports;
}).call(this);
