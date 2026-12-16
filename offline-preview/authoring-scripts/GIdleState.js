// Restored from the original Cocos module factory: GIdleState
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Ic=lf;
  if(!cc["_RF"]["push"](l,"c5d4eh/prtKPJ7UTTztl42z","GIdleState")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./GUtils"),M=require("./ReplayModeHandler"),w=require("./TransactionStateMachineHandler"),Q=require("./IdleState"),S=require("./SlotGameConstants"),f=require("./SlotAnalyticsEnum"),I=function(R){
      var IE=Ic;
      function Z(H,G,O){
        var Ie=m;
        var C=R["call"](this,H,G["generalControllers"],O)||this;
        return C["generalControllers"]=G["generalControllers"],C["uiHelper"]=G["uiHelper"],C["setAutoSpinDelay"](S["DEFAULT_AUTO_SPIN_DELAY_TIME"]),C["setSlotController"](C["generalControllers"]["slotController"]),C["setSpinButtonController"](C["generalControllers"]["spinButtonController"]),C;
      }
      return __extends(Z,R),Z["prototype"]["run"]=function(){
        var Iz=IE;
        var H=this,G=function(){
          var IU=m;
          R["prototype"]["run"]["call"](H);
        }
        ;
        M["replayModeHandler"]["replayCompleted"]()?G():w["goToStateCallback"]("idle")(G);
      }
      ,Z["prototype"]["onExit"]=function(H){
        var IB=IE;
        w["transitionCompleteCallback"]("action")(H);
      }
      ,Z["prototype"]["onStateFullyIdle"]=function(){
        var Ij=IE;
        this["uiHelper"]["onStateFullyIdle"]();
      }
      ,Z["prototype"]["enableAvailableActions"]=function(){
        var Ik=IE;
        if("xpYJH"!=="xpYJH"){
          X["wildSpine"]["clearTracks"](),A["wildSpine"]["setToSetupPose"](),w["wildSpine"]["setAnimation"](0x0,M["SPINE_ANIME"]["IDLE"],!0x0);
        }
        else{
          M["replayModeHandler"]["replayStarted"]()&&this["enableSpinAction"]();
        }
      }
      ,Z["prototype"]["getCostPerSpin"]=function(H){
        var Ig=IE;
        if(H===f["SpinTrigger"]["FEATURE_BUY"]){
          var G=this["dataSource"]["systemModel"]["featureBuy"];
          if(G&&G["isSupported"])return A["getCostPerSpin"]({
            'sureWin':G}
          );
          throw Error("FEATURE_BUY not support");
        }
        return A["getCostPerSpin"]();
      }
      ,Z["prototype"]["defineSystemEventConfigParam"]=function(){
        var H=this;
        return{
          'callback':function(){
            var IT=m;
            M["replayModeHandler"]["replayCompleted"]()?H["tryAutoSpin"]():w["goToStateCallback"]("action",!0x0)(function(){
              var Iu=IT;
              H["tryAutoSpin"]();
            }
            );
          }
        }
        ;
      }
      ,Z["prototype"]["onDestroy"]=function(H){
        var Ir=IE;
        this["uiHelper"]=this["generalControllers"]=void 0x0,H();
      }
      ,Z;
    }
    (Q["default"]);
    V["default"]=I,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GIdleState"]=module.exports;
}).call(this);
