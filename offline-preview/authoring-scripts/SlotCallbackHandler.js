// Restored from the original Cocos module factory: SlotCallbackHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var PD=lf;
  if(!cc["_RF"]["push"](l,"8408dxyUVhHSoKx273PLtgY","SlotCallbackHandler")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["SlotCallbackHandler"]=void 0x0;
    var A=require("./SlotStateMachine"),M=require("./GeneralAudio"),w=require("./GDataSource"),Q=require("./GSlotTransactionModel"),S=require("./AudioManager"),f=require("./GUtils"),I=require("./SlotProperties"),R=(function(){
      var Pl=PD;
      function Z(H){
        var Pm=m;
        this['Be']=H["generalControllers"],this["onReelStopCallback"]=this['Nf']["bind"](this),this["onReelReachEndCallback"]=this['cS']["bind"](this),this["onInterruptCallback"]=this['qc']["bind"](this),this["onFastSpinEffectStarts"]=this['rS']["bind"](this),this["onFastSpinEffectEnds"]=this['hS']["bind"](this),this["onSlotStopCallback"]=this['aS']["bind"](this),this["onReelReachesBouncePointCallback"]=this['uS']["bind"](this),this["onTrainReelStopCallback"]=this['lS']["bind"](this),this["onTrainReelInterruptCallback"]=this['fS']["bind"](this),this["onTrainReelReachEndCallback"]=this['dS']["bind"](this);
      }
      return Z["prototype"]['dS']=function(){
      }
      ,Z["prototype"]['fS']=function(){
      }
      ,Z["prototype"]['lS']=function(){
      }
      ,Z["prototype"]['cS']=function(H,G){
        var PV=Pl;
        this['vS'](G),S["playSfx"](M["GENERAL_AUDIO"]["spinStop"]);
      }
      ,Z["prototype"]['Nf']=function(H){
        var PX=Pl;
        var G=this['Be']["slotController"]["getStopStyle"]()===A["StopStyle"]["FAST"];
        w["gameDataSource"]["isFastStop"]=G,this['_S'](H),this['pS'](H);
      }
      ,Z["prototype"]['aS']=function(){
      }
      ,Z["prototype"]['qc']=function(){
        var PA=Pl;
        if("HJBAi"!=="HJBAi"){
          this["playMenuIconPressSound"](),this["settingMenuController"]["isPanelTouchMoving"]()||this["openAutoSpinMenu"]();
        }
        else{
          var H=this['Be']["slotTintController"],G=w["gameDataSource"]["transactionModel"]["stateTransitionFrom"];
          G!==Q["SpinType"]["NORMAL"]&&G!==Q["SpinType"]["FREESPIN"]||H["fadeOut"](0.2),S["playSfx"](M["GENERAL_AUDIO"]["spinStopQuick"]);
        }
      }
      ,Z["prototype"]['rS']=function(H,G){
        var Po=Pl;
        this['Be']["slotTintController"]["fadeIn"](0.2,H),G&&G();
      }
      ,Z["prototype"]['hS']=function(H,G){
        var PM=Pl;
        this['Be']["slotTintController"]["fadeOut"](0.2),G&&G();
      }
      ,Z["prototype"]['uS']=function(){
      }
      ,Z["prototype"]['_S']=function(H){
        var Ps=Pl;
        var G=w["gameDataSource"]["transactionModel"]["wildPositions"],O=this['Be'],C=O["wildEffectController"],Y=O["slotController"],p=f["getIndexOnOrBeforeColumn"](G,H)["selectedIndices"];
        if(p["length"]>0x0){
          var N=Y["getSlotItem"](G);
          C["spawnWildItem"](p,N);
        }
      }
      ,Z["prototype"]['pS']=function(H){
        var Pw=Pl;
        w["gameDataSource"]["transactionModel"]["reels"]["slice"](H*I["SLOT_SIZE"]["row"],(H+0x1)*I["SLOT_SIZE"]["row"])["includes"](I["SLOT_INDEX"]["WILD"])&&S["playSfx"](M["GENERAL_AUDIO"]["wildSpawn"]);
      }
      ,Z["prototype"]['vS']=function(H,G){
        var PQ=Pl;
        void 0x0===G&&(G=!0x1),H["forEach"](function(O){
          var PS=PQ;
          if("KvOuk"!=="KvOuk"){
            var C=X["generalControllers"]["settingController"],Y=A["gameDataSource"]["systemModel"]["featureBuy"],p=w["generalControllers"]["sureWinController"];
            Y&&Y["isSupported"]&&C["isShowingDefaultMenu"]()&&p["setCostPerSpin"](M["getCostPerSpin"]({
              'sureWin':Y}
            ));
          }
          else{
            O["symbolIndex"]!==I["SLOT_INDEX"]["WILD"]&&O["playSpineLanded"]();
          }
        }
        );
      }
      ,Z;
    }
    ());
    V["SlotCallbackHandler"]=R,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotCallbackHandler"]=module.exports;
}).call(this);
