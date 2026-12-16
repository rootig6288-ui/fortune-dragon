// Restored from the original Cocos module factory: GApiClient.spec
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var nk=lf;
  var X={
  }
  ;
  X["value"]=!0x0;
  cc["_RF"]["push"](l,"6dfbcU2JztKwJwq07s0yDy3","GApiClient.spec")||(Object["defineProperty"](V,"__esModule",X),V["onRequestSent"]=V["onRequestReceived"]=void 0x0,V["onRequestReceived"]=function(A,o){
    var ng=nk;
    if("pfkkv"!=="pfkkv"){
      var S={
      }
      ;
      S["ctor"]=X;
      S["givenName"]="SlotCommonResponse";
      S["isRoot"]=!0x0;
      var f={
      }
      ;
      f["ctor"]=A;
      f["givenName"]="FortuneDragonFreeSpin";
      var n={
      }
      ;
      n["ctor"]=o;
      n["givenName"]="FortuneDragonMultiplierFeature";
      var I=S,R=f,Z=n;
      return M["createProtoMessages"]([I,R,Z]);
    }
    else{
      var M=System["get"]("automation")&&System["get"]("automation")["GameData"];
      var w={
      }
      ;
      w["error"]=A;
      w["result"]=o;
      M&&M["emit"]("RequestReceived",w);
    }
  }
  ,V["onRequestSent"]=function(){
    var nT=nk;
    if("tUjSO"!=="tUjSO"){
      var o=this["topController"],M=this["backController"];
      if(!this['rf']&&o&&M)if(this['rf']=!0x0,M["enabled"]=!0x0,M["viewWillAppear"](M),o["viewWillDisappear"](M),this["navigationBar"]["popItem"](w),Q){
        var w=void 0x0,Q=this["navigationDelegate"];
        w=Q&&Q["animationForOperation"]?Q["animationForOperation"](I["NavigationControllerOperation"]["Pop"]):new R["DefaultNavigationPopTransition"]();
        var S=new Z["TransitionContext"](o,M,o["view"],M["view"],this["contentNode"]),f=this['ff']["bind"](this,!0x0);
        w["animateTransition"](S,f);
      }
      else this['ff'](!0x1);
    }
    else{
      var A=System["get"]("automation")&&System["get"]("automation")["GameData"];
      A&&A["emit"]("RequestSent");
    }
  }
  ,cc["_RF"]["pop"]());

window.__FD_MODULES["GApiClient.spec"]=module.exports;
}).call(this);
