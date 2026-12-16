// Extracted Cocos factory: GSlotView
// Factory parameters preserved; requires its original loader context.
(function(K,l,V){
  'use strict';
  var Hp=lf;
  if(!cc["_RF"]["push"](l,"b090dnytalIDLNkFZVpTCZ5","GSlotView")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=function(o){
      var Hy=Hp;
      function M(){
        var HN=m;
        return null!==o&&o["apply"](this,arguments)||this;
      }
      return __extends(M,o),M["prototype"]["init"]=function(w){
        var Hd=Hy;
        this["offsetX"]+=w["offsetX"],o["prototype"]["init"]["call"](this,w);
      }
      ,M;
    }
    (K("SlotView")["default"]);
    V["default"]=A,cc["_RF"]["pop"]();
  }
}
);
