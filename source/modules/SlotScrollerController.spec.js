// Extracted Cocos factory: SlotScrollerController.spec
// Factory parameters preserved; requires its original loader context.
(function(K,l,V){
  'use strict';
  var v0r=lf;
  var X={
  }
  ;
  X["value"]=!0x0;
  cc["_RF"]["push"](l,"e08af4I5BlAUaisYXf6Oz5Q","SlotScrollerController.spec")||(Object["defineProperty"](V,"__esModule",X),V["onStateChange"]=void 0x0,V["onStateChange"]=function(A){
    var v0a=v0r;
    var o=System["get"]("automation")&&System["get"]("automation")["GameData"];
    A>0x0&&o&&o["emit"]("ScrollEvent",0x1===A?"start":"stop");
  }
  ,cc["_RF"]["pop"]());
}
);
