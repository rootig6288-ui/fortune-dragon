// Restored from the original Cocos module factory: NumberLabelControllerLite
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var cE=lf;
  if(!cc["_RF"]["push"](l,"88c0bvJUDVGt4Zbi3DnKpmf","NumberLabelControllerLite")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./Utils"),M=cc["misc"]["lerp"],w=cc["_decorator"],Q=w["ccclass"],S=w["property"],f=function(I){
      var cU=cE;
      if("YvtkW"==="eDPhh"){
        var R,Z,H=Z["symbolIndex"],G=H[G],O=O["worldPosition"],C=C["node"]["zIndex"],Y=Y["paySelectItemHolderNode"]["convertToNodeSpaceAR"](O);
        Y['x']-=0x1,H!==p["SLOT_INDEX"]["SCATTER"]?(Z=(R=N['_v']())["getComponent"]("PaySelectItem"),R["setPosition"](Y),R["zIndex"]=C,y["paySelectItemHolderNode"]["addChild"](R),R["active"]=!0x1,Z["setup"](C,H,!0x0),Z["positionIndex"]=G,x['tv']["push"](Z)):q===W["length"]-0x1?R&&F():b++;
      }
      else{
        function R(){
          var cz=cU;
          var Z=null!==I&&I["apply"](this,arguments)||this;
          return Z["label"]=void 0x0,Z["rollDuration"]=0x2,Z["maxWidth"]=0x0,Z['Td']=!0x1,Z['ah']=0x0,Z['Nd']=0x0,Z['Ed']=0x0,Z['Ld']=!0x1,Z['Pd']=void 0x0,Z['Rd']=void 0x0,Z;
        }
        return __extends(R,I),R["prototype"]["setSymbol"]=function(Z){
          this['Pd']=Z;
        }
        ,R["prototype"]["setBaseUnit"]=function(Z){
          this['Rd']=Z;
        }
        ,R["prototype"]["play"]=function(Z,H){
          var cB=cU;
          this['Ld']&&(this["unschedule"](this['Dd']),this['Ld']=!0x1),this['Nd']=Z,this['Ed']=H,this['ah']=0x0,this['Ld']=!0x0,this['Td']=!(Z>H),this["schedule"](this['Dd'],0x0);
        }
        ,R["prototype"]["skip"]=function(Z){
          var cj=cU;
          if("tHPne"!=="vmVQT"){
            this['Ld']&&(this["unschedule"](this['Dd']),this['Ld']=!0x1),this["label"]["string"]=A["formatCurrency"](Z,this['Pd'],this['Rd']);
          }
          else{
            return this['Gp'];
          }
        }
        ,R["prototype"]["skipNoCurrencyValue"]=function(Z){
          var ck=cU;
          this['Ld']&&(this["unschedule"](this['Dd']),this['Ld']=!0x1),this["label"]["string"]=A["formatGroup"](Z);
        }
        ,R["prototype"]["setString"]=function(Z){
          var cg=cU;
          this['Ld']&&(this["unschedule"](this['Dd']),this['Ld']=!0x1),this["label"]["string"]=Z;
        }
        ,R["prototype"]['Dd']=function(Z){
          var cT=cU;
          this['ah']+=Z;
          var H=this['ah']/this["rollDuration"];
          H=H>=0x1?0x1:0x1-Math["cos"](H*Math['PI']*0.5);
          var G=M(this['Nd'],this['Ed'],H);
          this['Td']?G>=this['Ed']&&(G=this['Ed'],this["unschedule"](this['Dd']),this['Ld']=!0x1):G<=this['Ed']&&(G=this['Ed'],this["unschedule"](this['Dd']),this['Ld']=!0x1),this["label"]["string"]=A["formatCurrency"](G,this['Pd'],this['Rd']);
        }
        ,R["prototype"]["getLabelString"]=function(){
          var cu=cU;
          return this["label"]["string"];
        }
        ,__decorate([S(cc["Label"])],R["prototype"],"label",void 0x0),__decorate([S(cc["Integer"])],R["prototype"],"rollDuration",void 0x0),__decorate([S(cc["Float"])],R["prototype"],"maxWidth",void 0x0),__decorate([Q],R);
      }
    }
    (cc["Component"]);
    V["default"]=f,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["NumberLabelControllerLite"]=module.exports;
}).call(this);
