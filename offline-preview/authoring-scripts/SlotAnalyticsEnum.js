// Restored from the original Cocos module factory: SlotAnalyticsEnum
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var ae=lf;
  var X={
  }
  ;
  X["value"]=!0x0;
  cc["_RF"]["push"](l,"c270fgpIPxIwJGIYJlAbqmn","SlotAnalyticsEnum")||(Object["defineProperty"](V,"__esModule",X),V["SpinStateProcess"]=V["SpinCredits"]=V["SpinTrigger"]=void 0x0,function(A){
    var aE=ae;
    if("lnHGH"!=="lnHGH"){
      var o=V[X],I=o["points"],R=I[I["length"]-0x1],Z=I[0x0];
      I["length"]>0x2&&R["equals"](Z)&&(o["closed"]=!0x0,I["pop"](),R=I[I["length"]-0x1]);
      for(var H=0x0,G=I["length"];
      H<G;
      H++){
        var O=Z["sub"](R);
        R["len"]=O["mag"](),H>0x0&&(I+=R["len"]),(O['x']||O['y'])&&O["normalizeSelf"](),R['dx']=O['x'],R['dy']=O['y'],R=Z,Z=I[H+0x1];
      }
    }
    else{
      A[A["CLICK"]=0x0]="CLICK",A[A["SPACEBAR"]=0x1]="SPACEBAR",A[A["AUTOSPIN"]=0x2]="AUTOSPIN",A[A["FEATURE_BUY"]=0x3]="FEATURE_BUY";
    }
  }
  (V["SpinTrigger"]||(V["SpinTrigger"]={
  }
  )),function(A){
    var aU=ae;
    A[A["CASH"]=0x1]="CASH",A[A["INSUFFICIENT"]=0x3]="INSUFFICIENT",A[A["BET_INVALID"]=0x4]="BET_INVALID";
  }
  (V["SpinCredits"]||(V["SpinCredits"]={
  }
  )),function(A){
    var az=ae;
    A[A["REEL_SPINNING"]=0x0]="REEL_SPINNING",A[A["REEL_STOPPING"]=0x1]="REEL_STOPPING",A[A["REEL_STOPPED"]=0x2]="REEL_STOPPED";
  }
  (V["SpinStateProcess"]||(V["SpinStateProcess"]={
  }
  )),cc["_RF"]["pop"]());

window.__FD_MODULES["SlotAnalyticsEnum"]=module.exports;
}).call(this);
