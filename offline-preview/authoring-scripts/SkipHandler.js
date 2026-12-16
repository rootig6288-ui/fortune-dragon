// Restored from the original Cocos module factory: SkipHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var aG=lf;
  if(!cc["_RF"]["push"](l,"fcd5eFc3TxI6bIQQ/UV9+up","SkipHandler")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=cc["_decorator"]["ccclass"],o=new(function(M){
      var aC=aG;
      function w(){
        var aO=m;
        var Q=null!==M&&M["apply"](this,arguments)||this;
        return Q['xn']=null,Q['Qm']=[],Q;
      }
      return __extends(w,M),w["prototype"]["init"]=function(Q,S){
        var aY=aC;
        if("lmHwy"!=="hTIBs"){
          this['xn']=S,Q['on'](cc["Node"]["EventType"]["TOUCH_START"],this['Et'],this,!0x1);
        }
        else{
          var f=l["touch"],I=cc['v2'](f["getLocation"]()['x'],f["getLocation"]()['y']);
          this["startPos"]=I,this["node"]["color"]=this["selectedBackgroundColor"],this["touchStartAction"]&&this["touchStartAction"](V);
        }
      }
      ,w["prototype"]["subscribeOnce"]=function(Q){
        var ap=aC;
        var S=this;
        return this['Qm']["push"](Q),function(){
          var aN=ap;
          var f=S['Qm']["indexOf"](Q);
          f>-0x1&&S['Qm']["splice"](f,0x1);
        }
        ;
      }
      ,w["prototype"]['Et']=function(Q){
        var ay=aC;
        if(this['xn']&&!(this['Qm']["length"]<0x1)){
          this['xn']["showClickEffect"](Q["getLocation"]());
          var S=this['Qm']["shift"]();
          S&&S();
        }
      }
      ,w["prototype"]["removeEvent"]=function(Q){
        var ad=aC;
        Q["off"](cc["Node"]["EventType"]["TOUCH_START"],this['Et'],this,!0x1);
      }
      ,__decorate([A],w);
    }
    (cc["Object"]))();
    V["default"]=o,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SkipHandler"]=module.exports;
}).call(this);
