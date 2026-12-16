// Restored from the original Cocos module factory: BigWinController.spec
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var wb=lf;
  var X={
  }
  ;
  X["value"]=!0x0;
  cc["_RF"]["push"](l,"5038aaMXU1PzJnYLee3tRaw","BigWinController.spec")||(Object["defineProperty"](V,"__esModule",X),V["initBigWinNodes"]=V["skipBigWinAnimationActiveEvent"]=V["skipBigWinButtonActiveEvent"]=void 0x0,V["skipBigWinButtonActiveEvent"]=function(){
    var wJ=wb;
    if("QQaIc"==="QQaIc"){
      var A=System["get"]("automation")&&System["get"]("automation")["GameData"];
      var o={
      }
      ;
      o["displayState"]="SkipNumberRollEnabled";
      A&&A["emit"]("BigWin",o);
    }
    else{
      return this['mS']["getFastStop"]();
    }
  }
  ,V["skipBigWinAnimationActiveEvent"]=function(){
    var wc=wb;
    var A=System["get"]("automation")&&System["get"]("automation")["GameData"];
    var o={
    }
    ;
    o["displayState"]="SkipAnimationEnabled";
    A&&A["emit"]("BigWin",o);
  }
  ,V["initBigWinNodes"]=function(A){
    var we=wb;
    var o=System["get"]("automation")&&System["get"]("automation")["GameConfigs"];
    o&&o["initNodeConfig"](A["skipButtonNode"],"big_win_skip_button");
  }
  ,cc["_RF"]["pop"]());

window.__FD_MODULES["BigWinController.spec"]=module.exports;
}).call(this);
