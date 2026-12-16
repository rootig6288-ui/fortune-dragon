// Restored from the original Cocos module factory: NumberCurvedController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var c9=lf;
  if(!cc["_RF"]["push"](l,"22ff3ETL9NJ6LV0gfCqckfH","NumberCurvedController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./NumberDisplayController"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(f){
      var cv=c9;
      if("ynMHL"==="ynMHL"){
        function I(){
          var cK=cv;
          var R=null!==f&&f["apply"](this,arguments)||this;
          return R["curveness"]=0.1,R;
        }
        return __extends(I,f),I["prototype"]["dequeueNumberContainer"]=function(R){
          var cD=cv;
          var Z=this["numberContainer"]["children"][R];
          if(!Z){
            if("kxuHL"==="kxuHL"){
              (Z=new cc["Node"]("container"))["width"]=this["nodeNumberWidth"],this["numberContainer"]["addChild"](Z);
              var H=new cc["Node"]("numberSprite");
              H["addComponent"](cc["Sprite"]),Z["addChild"](H);
            }
            else{
              this['kc']["setOnScrollerReachesBouncePointCallback"](K);
            }
          }
          return Z;
        }
        ,I["prototype"]["displayNumber"]=function(R,Z,H){
          var cm=cv;
          if("BluNx"==="BluNx"){
            void 0x0===Z&&(Z=!0x0),f["prototype"]["displayNumber"]["call"](this,R,Z,H),this['pd']["updateLayout"]();
            var G=0x0;
            this["numberContainer"]["children"]["forEach"](function(d){
              var cl=cm;
              if("BupIV"==="RNdce"){
                l&&V();
              }
              else{
                G+=d["width"];
              }
            }
            );
            for(var O=0x0;
            O<this["numberContainer"]["children"]["length"];
            O++){
              if("UrmWW"==="dyWCN"){
                l&&V();
              }
              else{
                var C=this["dequeueNumberContainer"](O),Y=G/0x2,p=(0x64/Math["abs"](this["curveness"])+Y)/this["numberContainer"]["scale"],N=void 0x0,y=void 0x0;
                this["curveness"]>0x0?(N=Math["sqrt"](Math["pow"](p,0x2)-Math["pow"](C['x'],0x2)),y=0xb4*Math["atan2"](Math["abs"](N),C['x'])/Math['PI'],C["angle"]=-(0x5a-y)):this["curveness"]<0x0?(N=Math["sqrt"](Math["pow"](p,0x2)+Math["pow"](C['x'],0x2)),y=0xb4*Math["atan2"](Math["abs"](N),C['x'])/Math['PI'],C["angle"]=0x5a-y):C["angle"]=0x0,C['y']=N-p;
              }
            }
          }
          else{
            return l["gameDataSource"]["transactionModel"]["stateTransitionFrom"]===V["SpinType"]["FREESPIN"];
          }
        }
        ,__decorate([Q({
          'min':-0xa,'max':0xa,'slide':!0x0,'tooltip':'','type':cc["Float"]}
        )],I["prototype"],"curveness",void 0x0),__decorate([w],I);
      }
      else{
        var R=this["node"]["convertToNodeSpaceAR"](K);
        this["clickEffectNode"]["setPosition"](R),this['Gs']["play"]("click_effect");
      }
    }
    (A["default"]);
    V["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["NumberCurvedController"]=module.exports;
}).call(this);
