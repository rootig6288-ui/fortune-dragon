// Restored from the original Cocos module factory: ListViewEnum
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var tR=lf;
  var X={
  }
  ;
  X["value"]=!0x0;
  cc["_RF"]["push"](l,"1db1bgDOdFP2LjHMP1kDfIt","ListViewEnum")||(Object["defineProperty"](V,"__esModule",X),V["cellUpdateAction"]=V["scrollPosition"]=void 0x0,function(A){
    var tZ=tR;
    A[A["scrollPositionTop"]=0x0]="scrollPositionTop",A[A["scrollPositionMiddle"]=0x1]="scrollPositionMiddle",A[A["scrollPositionBottom"]=0x2]="scrollPositionBottom";
  }
  (V["scrollPosition"]||(V["scrollPosition"]={
  }
  )),function(A){
    var tH=tR;
    if("PherU"!=="PherU"){
      var o=this['xr'],M=this["winDisplayNode"]["width"]*this['Wr'],w=M-o;
      if(w>0x0){
        var Q=this['Wr']-w/M;
        this["winDisplayNode"]["scale"]=Q;
      }
    }
    else{
      A[A["cellUpdateActionInsert"]=0x0]="cellUpdateActionInsert",A[A["cellUpdateActionRemove"]=0x1]="cellUpdateActionRemove",A[A["cellUpdateActionUpdate"]=0x2]="cellUpdateActionUpdate";
    }
  }
  (V["cellUpdateAction"]||(V["cellUpdateAction"]={
  }
  )),cc["_RF"]["pop"]());

window.__FD_MODULES["ListViewEnum"]=module.exports;
}).call(this);
