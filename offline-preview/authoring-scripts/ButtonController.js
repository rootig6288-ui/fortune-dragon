// Restored from the original Cocos module factory: ButtonController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Qk=lf;
  if(!cc["_RF"]["push"](l,"b879fiUzY1Om5HhXaCp7Qrf","ButtonController")){
    if("LNdYs"!=="LNdYs"){
      this["state"]=l["IDLE"],this["runtimeConfig"]=V({
      }
      ,this["config"]),this["onReset"]();
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=cc["_decorator"]["ccclass"],o=function(M){
        var QT=Qk;
        function w(){
          var Qg=m;
          if("Ahqsk"!=="Ahqsk"){
            var S=A["call"](this,o,M,V)||this;
            return S["name"]="Result State",S["process"]=w["SpinStateProcess"]["REEL_SPINNING"],S["hasFeature"]=!0x1,S;
          }
          else{
            var Q=null!==M&&M["apply"](this,arguments)||this;
            return Q['ns']=void 0x0,Q;
          }
        }
        return __extends(w,M),w["prototype"]["setClickCallback"]=function(Q){
          var Qu=QT;
          if("YAZde"==="USvge"){
            return(0x0,V["getRandomFromRange"])(X,A);
          }
          else{
            this['ns']=Q;
          }
        }
        ,w["prototype"]["onClick"]=function(){
          this['ns']&&this['ns']();
        }
        ,w["prototype"]["clearClickCallback"]=function(){
          this['ns']=void 0x0;
        }
        ,w["prototype"]["getControllerAndHandlerName"]=function(){
          var Qr=QT;
          var Q={
          }
          ;
          Q["ControllerName"]="ButtonController";
          Q["HandlerName"]="onClick";
          return Q;
        }
        ,__decorate([A],w);
      }
      (cc["Component"]);
      V["default"]=o,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["ButtonController"]=module.exports;
}).call(this);
