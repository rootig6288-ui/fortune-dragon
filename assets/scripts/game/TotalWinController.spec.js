// Restored from the original Cocos module factory: TotalWinController.spec
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v7K=lf;
  var X={
  }
  ;
  X["value"]=!0x0;
  cc["_RF"]["push"](l,"fca99NUgXtAPL3FCMIpPqyq","TotalWinController.spec")||(Object["defineProperty"](V,"__esModule",X),V["initTotalWinNodes"]=V["skipTotalWinButtonActiveEvent"]=V["collectTotalWinButtonShownEvent"]=void 0x0,V["collectTotalWinButtonShownEvent"]=function(){
    var v7D=v7K;
    var A=System["get"]("automation")&&System["get"]("automation")["GameData"];
    var o={
    }
    ;
    o["displayState"]="CollectButtonShown";
    A&&A["emit"]("TotalWin",o);
  }
  ,V["skipTotalWinButtonActiveEvent"]=function(){
    var v7m=v7K;
    var A=System["get"]("automation")&&System["get"]("automation")["GameData"];
    var o={
    }
    ;
    o["displayState"]="SkipNumberRollEnabled";
    A&&A["emit"]("TotalWin",o);
  }
  ,V["initTotalWinNodes"]=function(A){
    var v7l=v7K;
    var o=System["get"]("automation")&&System["get"]("automation")["GameConfigs"];
    o&&(o["initNodeConfig"](A["collectButtonNode"],"total_win_collect_button"),o["initNodeConfig"](A["skipButtonNode"],"total_win_skip_button"));
  }
  ,cc["_RF"]["pop"]());

window.__FD_MODULES["TotalWinController.spec"]=module.exports;
}).call(this);
