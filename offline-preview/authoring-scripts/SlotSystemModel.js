// Restored from the original Cocos module factory: SlotSystemModel
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v1t=lf;
  if(!cc["_RF"]["push"](l,"b8e48q3OlREgpqZ/fqigt7Z","SlotSystemModel")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./SystemModel"),M=require("./WinThresholdsModel"),w=require("./Protoutils"),Q=function(S){
      var v1q=v1t;
      function f(){
        var v1x=m;
        if("gpBgn"==="eJnIs"){
          l["playSfx"](V["GENERAL_AUDIO"]["sureWinHover"]);
        }
        else{
          return null!==S&&S["apply"](this,arguments)||this;
        }
      }
      var I;
      return __extends(f,S),I=f,f["prototype"]["getProtoMessage"]=function(){
        var v1W=v1q;
        var R={
        }
        ;
        R["ctor"]=I;
        R["givenName"]="Common";
        R["isRoot"]=!0x0;
        var Z=R;
        return w["createProtoMessages"](Z)["concat"](this["getGameProtoMessage"]());
      }
      ,f["prototype"]["getGameProtoMessage"]=function(){
        return[];
      }
      ,f["prototype"]["updateGameInfo"]=function(R){
        var v1h=v1q;
        if("YmVho"!=="WkgYi"){
          S["prototype"]["updateGameInfo"]["call"](this,R);
          var Z=R['cs'],H=R['ml'],G=R["mxl"],O=R['wt'],C=R["maxwm"];
          this['Lp']=Z||[],this['Pp']=H||[],this['ag']=G,this['ug']=C,this['lg']=new M["WinThresholdsModel"](O);
        }
        else{
          return this['gf']>0x0&&0x0===this['yf'];
        }
      }
      ,Object["defineProperty"](f["prototype"],"betLevelList",{
        'get':function(){
          var v1F=v1q;
          if("vOBbL"==="aLyPE"){
            var R=K;
            return this['Oy'][R];
          }
          else{
            return this['Pp'];
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](f["prototype"],"betSizeList",{
        'get':function(){
          return this['Lp'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](f["prototype"],"maxLineNumber",{
        'get':function(){
          var v1b=v1q;
          if("xjGzP"!=="xjGzP"){
            l["setup"](V);
          }
          else{
            return this['ag'];
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](f["prototype"],"maxWinMultipler",{
        'get':function(){
          return this['ug'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](f["prototype"],"winThresholds",{
        'get':function(){
          return this['lg'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),f["registryKey"]="GeneralSlotSystemModel",__decorate([w["api"]('cs',0xb,"double",!0x0,!0x1,!0x1)],f["prototype"],"_betSizeList",void 0x0),__decorate([w["api"]('ml',0xc,"int32",!0x0,!0x1,!0x1)],f["prototype"],"_betLevelList",void 0x0),__decorate([w["api"]("mxl",0xd,"int32",!0x1,!0x1,!0x1)],f["prototype"],"_maxLineNumber",void 0x0),__decorate([w["api"]('wt',0x16,"bytes",!0x1,!0x1,!0x1)],f["prototype"],"_winThresholds",void 0x0),__decorate([w["api"]("maxwm",0x17,"int32",!0x1,!0x1,!0x0)],f["prototype"],"_maxWinMultipler",void 0x0),I=__decorate([w["messageName"]("SlotGameInfoResponse")],f);
    }
    (A["default"]);
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotSystemModel"]=module.exports;
}).call(this);
