// Restored from the original Cocos module factory: WinThresholdsModel
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var vKM=lf;
  if(!cc["_RF"]["push"](l,"43fa7kpruFLXK4fYDhrIgSc","WinThresholdsModel")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["WinThresholdsModel"]=void 0x0;
    var A=require("./APIEncryptor"),M=require("./Utils"),w=require("./Protoutils"),Q=(function(){
      var vKw=vKM;
      function S(I){
        var vKs=m;
        var R=this["deserializer"](I),Z=R['mw'],H=R['bw'],G=R["mgw"],O=R["smgw"];
        this['in']=JSON["parse"](JSON["stringify"](R)),this['$M']=Z,this['tI']=H,this['iI']=G,this['sI']=O;
      }
      var f;
      return f=S,S["prototype"]["deserializer"]=function(I){
        var vKQ=vKw;
        var R={
        }
        ;
        R["ctor"]=f;
        R["givenName"]="WinThreshold";
        R["isRoot"]=!0x0;
        var Z=R,H=w["createProtoMessages"](Z);
        return A["decode"](I,A["protoNested"]()[0x0](H));
      }
      ,S["prototype"]["getAllThresholds"]=function(I,R,Z){
        var vKS=vKw;
        var H=I*R*Z;
        return{
          'mediumWinThreshold':M["toDecimalWithExp"](H*this['$M'],0x2),'bigWinThreshold':M["toDecimalWithExp"](H*this['tI'],0x2),'megaWinThreshold':M["toDecimalWithExp"](H*this['iI'],0x2),'superMegaWinThreshold':M["toDecimalWithExp"](H*this['sI'],0x2)}
        ;
      }
      ,Object["defineProperty"](S["prototype"],"rawData",{
        'get':function(){
          return this['in'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](S["prototype"],"mediumWin",{
        'get':function(){
          return this['$M'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](S["prototype"],"bigWin",{
        'get':function(){
          return this['tI'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](S["prototype"],"megaWin",{
        'get':function(){
          return this['iI'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](S["prototype"],"superMegaWin",{
        'get':function(){
          return this['sI'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),S["registryKey"]="WinThreshold",__decorate([w["api"]('mw',0x1,"double",!0x1,!0x1,!0x1)],S["prototype"],"_mediumWin",void 0x0),__decorate([w["api"]('bw',0x2,"double",!0x1,!0x1,!0x1)],S["prototype"],"_bigWin",void 0x0),__decorate([w["api"]("mgw",0x3,"double",!0x1,!0x1,!0x1)],S["prototype"],"_megaWin",void 0x0),__decorate([w["api"]("smgw",0x4,"double",!0x1,!0x1,!0x1)],S["prototype"],"_superMegaWin",void 0x0),f=__decorate([w["messageName"]("WinThreshold")],S);
    }
    ());
    V["WinThresholdsModel"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["WinThresholdsModel"]=module.exports;
}).call(this);
