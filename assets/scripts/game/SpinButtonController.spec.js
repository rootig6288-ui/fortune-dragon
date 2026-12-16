// Restored from the original Cocos module factory: SpinButtonController.spec
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v35=lf;
  var X={
  }
  ;
  X["value"]=!0x0;
  cc["_RF"]["push"](l,"57eb7nYFVpBYIU1tYguxnki","SpinButtonController.spec")||(Object["defineProperty"](V,"__esModule",X),V["initSpinButtonNode"]=V["setSpinButtonInteractivity"]=void 0x0,V["setSpinButtonInteractivity"]=function(A){
    var v36=v35;
    var o=System["get"]("automation")&&System["get"]("automation")["GameData"];
    o&&o["emit"]("SpinButtonInteractivity",A);
  }
  ,V["initSpinButtonNode"]=function(A){
    var v37=v35;
    var o=System["get"]("automation")&&System["get"]("automation")["GameConfigs"];
    o&&o["initNodeConfig"](A["spinButtonNode"],"spin_button");
  }
  ,cc["_RF"]["pop"]());

window.__FD_MODULES["SpinButtonController.spec"]=module.exports;
}).call(this);
