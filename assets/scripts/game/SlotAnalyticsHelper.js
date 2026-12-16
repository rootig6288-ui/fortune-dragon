// Restored from the original Cocos module factory: SlotAnalyticsHelper
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var aB=lf;
  if(!cc["_RF"]["push"](l,"4d769Qc8epMlozoEYpeBTit","SlotAnalyticsHelper")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["sendFastStopGA"]=void 0x0;
    var A=require("./AnalyticsHelper");
    V["sendFastStopGA"]=function(o,M){
      var aj=aB;
      var w={
      }
      ;
      w["type"]=o;
      w["is_auto"]=M;
      A["sendEvent"](shell['ga']["CATEGORY_GAME"],shell['ga']["EVENT_SLOT_STOP_SPIN"],w);
    }
    ,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotAnalyticsHelper"]=module.exports;
}).call(this);
