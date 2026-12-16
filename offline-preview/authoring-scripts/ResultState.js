// Restored from the original Cocos module factory: ResultState
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var B8=lf;
  if(!cc["_RF"]["push"](l,"08d5bAN5GxAf5RE9cTgDCu5","ResultState")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./SlotStateMachine"),M=require("./SlotAnalyticsHelper"),w=require("./SlotAnalyticsEnum"),Q=require("./AutoSpinHandler"),S=require("./UIState"),f=require("./Utils"),I=require("./SpinConfigHandler"),R=function(Z){
      var Bv=B8;
      function H(G,O,C){
        var B9=m;
        var Y=Z["call"](this,G,O,C)||this;
        return Y["name"]="Result State",Y["process"]=w["SpinStateProcess"]["REEL_SPINNING"],Y["hasFeature"]=!0x1,Y;
      }
      return __extends(H,Z),H["prototype"]["setSlotController"]=function(G){
        var BK=Bv;
        this["slotController"]=G;
      }
      ,H["prototype"]["setSpinButtonController"]=function(G){
        var BD=Bv;
        this["spinButtonController"]=G;
      }
      ,H["prototype"]["run"]=function(){
        var Bm=Bv;
        Z["prototype"]["run"]["call"](this),this["enableSpinAction"](),f["sequenceCallback"](this["resultDidStartRender"]["bind"](this),this["renderSlotRegion"]["bind"](this),this["defineFeature"]["bind"](this),this["slotDidCompleteStop"]["bind"](this))(this["exit"]["bind"](this));
      }
      ,H["prototype"]["exit"]=function(){
        var Bl=Bv;
        this["slotController"]["setOnClickCallback"](void 0x0),this["disableSpinAction"](),Z["prototype"]["exit"]["call"](this);
      }
      ,H["prototype"]["destroy"]=function(){
        var BV=Bv;
        Z.prototype.destroy.call(this),this["spinButtonController"]=void 0x0,this["slotController"]=void 0x0;
      }
      ,H["prototype"]["onReady"]=function(){
      }
      ,H["prototype"]["onRun"]=function(){
      }
      ,H["prototype"]["onForceExit"]=function(G){
        G();
      }
      ,H["prototype"]["onExit"]=function(G){
        G();
      }
      ,H["prototype"]["onDestroy"]=function(G){
        G();
      }
      ,H["prototype"]["resultDidStartRender"]=function(G){
        G&&G();
      }
      ,H["prototype"]["slotDidStartStopping"]=function(G){
        G&&G();
      }
      ,H["prototype"]["invokeSlotStop"]=function(){
        var BX=Bv;
        if("tilDr"!=="tilDr"){
          var O=V["SLOT_INDEX"]["INGOT"],C=w["SLOT_INDEX"]["COINS"];
          return Q||S["random"]()<0.05&&(O=f["SLOT_INDEX"]["WILD"],C=M["SLOT_INDEX"]["SCATTER"]),I["floor"](R["random"]()*(C-O))+O;
        }
        else{
          var G=this["slotController"];
          G["getStopStyle"]()===A["StopStyle"]["FAST"]?G["fastStop"]():G["stopSpin"]();
        }
      }
      ,H["prototype"]["triggerFastStop"]=function(G){
        var BA=Bv;
        var O=this["slotController"],C=this["spinButtonController"];
        if(O["getStopStyle"]()!==A["StopStyle"]["FAST"])switch(this["process"]){
          case w["SpinStateProcess"]["REEL_SPINNING"]:M["sendFastStopGA"](G,C["isAutoSpin"]()),this["triggerFastStopWhileSpinning"]();
          break;
          case w["SpinStateProcess"]["REEL_STOPPING"]:M["sendFastStopGA"](G,C["isAutoSpin"]()),this["triggerFastStopWhileStopping"]();
          break;
          case w["SpinStateProcess"]["REEL_STOPPED"]:this["triggerFastStopWhileStopped"]();
        }
      }
      ,H["prototype"]["triggerFastStopWhileSpinning"]=function(){
        var Bo=Bv;
        var G=this["slotController"],O=this["spinButtonController"];
        this["disableSpinAction"](),O["disableButton"](),G["setOnClickCallback"](void 0x0),G["markFastStop"]();
      }
      ,H["prototype"]["triggerFastStopWhileStopping"]=function(){
        var BM=Bv;
        var G=this["slotController"],O=this["spinButtonController"];
        this["disableSpinAction"](),O["disableButton"](),G["setOnClickCallback"](void 0x0),G["fastStop"]();
      }
      ,H["prototype"]["triggerFastStopWhileStopped"]=function(){
      }
      ,H["prototype"]["setupFeatureProperties"]=function(){
        var Bs=Bv;
        this["hasFeature"]=!0x1;
      }
      ,H["prototype"]["setSlotData"]=function(){
        var Bw=Bv;
        if("yAgpq"!=="yAgpq"){
          return this['lt'](),this["node"]["destroy"](),K.prototype.destroy.call(this);
        }
        else{
          this["slotController"]["setReelData"](this["dataSource"]["transactionModel"]["originalReels"]);
        }
      }
      ,H["prototype"]["renderSlotRegion"]=function(G){
        var BQ=Bv;
        this["setSlotData"](),f["spawnCallback"](this["stopSlot"]["bind"](this),this["slotDidStartStopping"]["bind"](this))(G);
      }
      ,H["prototype"]["stopSlot"]=function(G){
        var BS=Bv;
        this["process"]===w["SpinStateProcess"]["REEL_SPINNING"]?(this["process"]=w["SpinStateProcess"]["REEL_STOPPING"],this["slotController"]["setStopCompletedCallback"](G),this["invokeSlotStop"]()):G&&G();
      }
      ,H["prototype"]["defineFeature"]=function(G){
        var Bf=Bv;
        this["setupFeatureProperties"](),G();
      }
      ,H["prototype"]["slotDidCompleteStop"]=function(G){
        var Bn=Bv;
        if("AGfwu"==="AGfwu"){
          this["process"]=w["SpinStateProcess"]["REEL_STOPPED"];
          var O=this["spinButtonController"];
          O["isAutoSpin"]()||this["disableSpinAction"](),O["stopSpin"](),(this["dataSource"]["transactionModel"]["winLines"]||this["hasFeature"])&&O["disableButton"](),this["renderFeature"](G);
        }
        else{
          this["disableTouchEvent"](),this["stateMachine"]["stopped"]();
          var C=this['jn'];
          this['jn']=void 0x0,C&&C(),this["onSpinStopped"]();
        }
      }
      ,H["prototype"]["onClickSpinButton"]=function(G){
        var BI=Bv;
        var O=this["spinButtonController"],C=this["slotController"]["getStopStyle"]()===A["StopStyle"]["FAST"];
        O["isAutoSpin"]()?(I["featureConfig"]["fastStopFeature"]&&!C||O["disableButton"](),Q["exitAutoSpin"](O)):!I["featureConfig"]["fastStopFeature"]&&C||this["triggerFastStop"](G);
      }
      ,H["prototype"]["enableSpinAction"]=function(){
        var BR=Bv;
        I["featureConfig"]["fastStopFeature"]&&this["slotController"]["setOnClickCallback"](this["triggerFastStop"]["bind"](this)),this["spinButtonController"]["setOnClickCallback"](this["onClickSpinButton"]["bind"](this,w["SpinTrigger"]["CLICK"]));
      }
      ,H["prototype"]["disableSpinAction"]=function(){
        var BZ=Bv;
        this["spinButtonController"]["clearOnClickCallback"]();
      }
      ,H;
    }
    (S["default"]);
    V["default"]=R,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["ResultState"]=module.exports;
}).call(this);
