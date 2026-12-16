// Restored from the original Cocos module factory: GResultState
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Rg=lf;
  if(!cc["_RF"]["push"](l,"380a8In0vBHZ5nHugZIC+DZ","GResultState")){
    if("QhcBi"==="aXGrx"){
      K();
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./ResultState"),M=require("./TransactionStateMachineHandler"),w=function(Q){
        var Rr=Rg;
        function S(f,I,R){
          var RT=m;
          if("wfLcX"==="wfLcX"){
            var Z=Q["call"](this,f,I["generalControllers"],R)||this;
            return Z["generalControllers"]=I["generalControllers"],Z["uiHelper"]=I["uiHelper"],Z["setSlotController"](Z["generalControllers"]["slotController"]),Z["setSpinButtonController"](Z["generalControllers"]["spinButtonController"]),Z;
          }
          else{
            X["replayModeHandler"]["replayCompleted"]()?A["tryAutoSpin"]():w["goToStateCallback"]("action",!0x0)(function(){
              var Ru=RT;
              I["tryAutoSpin"]();
            }
            );
          }
        }
        return __extends(S,Q),S["prototype"]["setSlotData"]=function(){
          var Ra=Rr;
          var f=this["generalControllers"],I=f["slotController"],R=f["symbolPayoutController"],Z=this["dataSource"]["transactionModel"],H=Z["reels"],G=Z["multiplierTrain"];
          I["setReelData"](H,G),R["setReelData"](H);
        }
        ,S["prototype"]["resultDidStartRender"]=function(f){
          var Ri=Rr;
          var I=function(){
            var RP=m;
            M["goToStateCallback"]("prize",!0x0)(f);
          }
          ;
          this["dataSource"]["transactionModel"]["isTease"]?this["uiHelper"]["renderTeaseBeforeResult"](I):I();
        }
        ,S["prototype"]["renderFeature"]=function(f){
          var RL=Rr;
          this["uiHelper"]["renderFeatureAfterResult"](function(){
            var Z0=RL;
            if("kbaQR"!=="idsCk"){
              f&&f();
            }
            else{
              return this["getSlotItems"](K)[0x0];
            }
          }
          );
        }
        ,S["prototype"]["onDestroy"]=function(f){
          var Z1=Rr;
          this["uiHelper"]=this["generalControllers"]=void 0x0,f();
        }
        ,S;
      }
      (A["default"]);
      V["default"]=w,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["GResultState"]=module.exports;
}).call(this);
