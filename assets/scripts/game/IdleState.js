// Restored from the original Cocos module factory: IdleState
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var pp=lf;
  if(!cc["_RF"]["push"](X,"9928eUmiH5DjJzRecinmoRP","IdleState")){
    var M={
    }
    ;
    M["value"]=!0x0;
    Object["defineProperty"](A,"__esModule",M);
    var w=require("./AutoSpinHandler"),Q=require("./SlotGameConstants"),S=require("./SlotAnalyticsEnum"),I=require("./SystemFeatureHandler"),R=require("./AnalyticsHelper"),Z=require("./GameEventHandler"),H=require("./UIState"),G=require("./SpinButtonController"),O=require("./SettingMenuHelper"),C=require("./Utils"),Y=require("./SettingMenuHandlers"),p=function(N){
      var py=pp;
      function y(x,q,W){
        var pN=m;
        var F=N["call"](this,x,q,W)||this;
        return F["name"]="Idle State",F["autoSpinDelay"]=Q["DEFAULT_AUTO_SPIN_DELAY_TIME"],F['$c']={
          'autoSpinCount':w["getAutoSpinCount"](),'settingMenuHelper':O["settingMenuHelper"],'exitAutoSpinHandler':F["exitAutoSpin"]["bind"](F),'callback':F["tryAutoSpin"]["bind"](F)}
        ,F;
      }
      return __extends(y,N),y["prototype"]["setSlotController"]=function(x){
        var pd=py;
        this["slotController"]=x;
      }
      ,y["prototype"]["setSpinButtonController"]=function(x){
        var pt=py;
        if("QAnRe"==="WQweI"){
          return 0.5*V*X*A;
        }
        else{
          this["spinButtonController"]=x;
        }
      }
      ,y["prototype"]["setAutoSpinDelay"]=function(x){
        var px=py;
        if("oHvwH"==="hLbFS"){
          if(void 0x0===j&&(k=0x0),void 0x0===g&&(T=0x0),void 0x0===G&&(R=0x1),void 0x0===H&&(P=!0x1),y["state"]!==L["FREE_SPIN_LOOP"]){
            var q=function(){
              var pq=px;
              q["key"]&&vP["stopAudioIfPlaying"](vi["key"],vL>0x0,K0);
              var Ko=K1(K2["FREE_SPIN_LOOP"]);
              K3["adapter"]=Ko,K4["key"]=void 0x0,K5["state"]=K6["FREE_SPIN_LOOP"],K7["bonus"]=!0x0,K8=K9,!Kv&&Ko["isPlaying"]()&&Ko["stop"](),KK>0x0?(Ko["setVolume"](0x0),!Ko["isPlaying"]()&&(KD['id']=Ko["play"]()),Ko["fade"](0x0,Km,Kl)):(Ko["setVolume"](KV),!Ko["isPlaying"]()&&(KX['id']=Ko["play"]()));
            }
            ;
            vz&&vB(),vj&&vk(),vg>0x0?vT=vu["delayCallback"](vr)(q):q();
          }
        }
        else{
          this["autoSpinDelay"]=x;
        }
      }
      ,y["prototype"]["run"]=function(){
        var pW=py;
        N["prototype"]["run"]["call"](this);
        var x=this['$c'],q=this["defineSystemEventConfigParam"]();
        I["handleSystemEvent"](__assign(__assign({
        }
        ,x),q));
      }
      ,y["prototype"]["exit"]=function(x){
        var ph=py;
        if(this["disposeAutoSpin"](),!this["dataSource"]["isGameReplaying"]){
          var q=O["settingMenuHelper"]["turboSpinOn"]?"Turbo":"Normal",W=x===S["SpinTrigger"]["AUTOSPIN"]?"Auto":"Manual";
          var F={
          }
          ;
          F["actionName"]=''+q+W+("Spin");
          R["sendAnalyticsEvent"](F);
        }
        this["disableAvailableActions"](),this["disableSpinAction"](),this["disableSettingMenu"](),this["removeGamePauseEvent"](),this["removeGameResumeEvent"](),N["prototype"]["exit"]["call"](this);
      }
      ,y["prototype"]["destroy"]=function(){
        var pF=py;
        N.prototype.destroy.call(this),this["spinButtonController"]=void 0x0,this["slotController"]=void 0x0;
      }
      ,y["prototype"]["onReady"]=function(){
      }
      ,y["prototype"]["onRun"]=function(){
      }
      ,y["prototype"]["onForceExit"]=function(x){
        x();
      }
      ,y["prototype"]["onExit"]=function(x){
        var pb=py;
        if("pUxHP"!=="pUxHP"){
          O["setMute"](V);
        }
        else{
          x();
        }
      }
      ,y["prototype"]["onDestroy"]=function(x){
        x();
      }
      ,y["prototype"]["onStateFullyIdle"]=function(){
      }
      ,y["prototype"]["enableAvailableActions"]=function(){
      }
      ,y["prototype"]["disableAvailableActions"]=function(){
      }
      ,y["prototype"]["preStartSpinAction"]=function(x){
        x();
      }
      ,y["prototype"]["defineSystemEventConfigParam"]=function(){
        return{
        }
        ;
      }
      ,y["prototype"]["getCostPerSpin"]=function(x){
        var pJ=py;
        if(x===S["SpinTrigger"]["FEATURE_BUY"])throw Error("overwrite getCostPerSpin function for support feature buy spin");
        var q=this["dataSource"]["systemModel"]["maxLineNumber"],W=this["dataSource"]["transactionModel"],F=W["betSizeValue"],b=W["betLevelValue"];
        return C["toDecimalWithExp"](F*b*q,0x2);
      }
      ,y["prototype"]["onClickSpinButton"]=function(x){
        var pc=py;
        this["spinButtonController"]["isAutoSpin"]()?(this["exitAutoSpin"](),this["idle"]()):this["validateSpin"](x);
      }
      ,y["prototype"]["enableSpinAction"]=function(){
        var pe=py;
        this["spinButtonController"]["setOnClickCallback"](this["onClickSpinButton"]["bind"](this));
      }
      ,y["prototype"]["disableSpinAction"]=function(){
        var pE=py;
        if("osUSa"!=="zwJCp"){
          this["spinButtonController"]["clearOnClickCallback"]();
        }
        else{
          V(X),A();
        }
      }
      ,y["prototype"]["spinCashCredit"]=function(x){
        var pU=py;
        var q=this["spinButtonController"];
        O["settingMenuHelper"]["setWinAmount"](0x0),q["isAutoSpin"]()&&w["decrementAutoSpinCount"](q),this["exit"](x);
      }
      ,y["prototype"]["spinInvalidBet"]=function(){
        var pz=py;
        this["exitAutoSpin"](),this["idle"]();
      }
      ,y["prototype"]["spinInsufficientCredit"]=function(x){
        var pB=py;
        this["spinInvalidBet"](x);
      }
      ,y["prototype"]["tryAutoSpin"]=function(){
        var pj=py;
        var x=this,q=this["spinButtonController"];
        if(this["setupGamePauseEvent"](),q["isAutoSpin"]()){
          var W=this["dataSource"],F=W["playerModel"]["balance"],b=W["transactionModel"]["accumulatedWinAmount"],J=O["settingMenuHelper"]["isBalanceHitTargetInAutoSpinMode"](b,F);
          !w["shouldAutoSpin"]()||J?(this["exitAutoSpin"](),this["idle"]()):this["setupGameResumeEvent"](function(){
            var pk=pj;
            x["enableSpinAction"]();
            var E=Z["isGameStatePaused"]()?0x1:0x0;
            x["delayAndStartAutoSpin"](E);
          }
          );
        }
        else this["idle"]();
      }
      ,y["prototype"]["disposeAutoSpin"]=function(){
        var x=this['tr'];
        this['tr']=void 0x0,x&&x();
      }
      ,y["prototype"]["disableSettingMenu"]=function(){
        var pg=py;
        O["settingMenuHelper"]["autoSpinCallback"]=void 0x0,Y["setSettingMenuButtonsInteractable"](O["settingMenuHelper"],this["dataSource"],!0x1);
      }
      ,y["prototype"]["exitAutoSpin"]=function(){
        var pT=py;
        this["disposeAutoSpin"]();
        var x=this["spinButtonController"];
        w["exitAutoSpin"](x),x["idle"](),this["enableAvailableActions"](),this["enableSettingMenu"](),this["setupGameResumeEvent"](this["enableSpinAction"]["bind"](this));
      }
      ,y["prototype"]["removeGamePauseEvent"]=function(){
        var pu=py;
        Z["removeGamePauseEventCallback"](this["name"]);
      }
      ,y["prototype"]["removeGameResumeEvent"]=function(){
        var pr=py;
        Z["removeGameResumeEventCallback"](this["name"]);
      }
      ,y["prototype"]["emitGameNotifyPause"]=function(){
        var pa=py;
        this["disposeAutoSpin"](),Z["emitGameNotifyPauseEvent"]();
      }
      ,y["prototype"]["setupGamePauseEvent"]=function(){
        var pP=py;
        Z["setGamePauseEventCallback"](this["name"],this["emitGameNotifyPause"]["bind"](this));
      }
      ,y["prototype"]["setupGameResumeEvent"]=function(x){
        var pi=py;
        Z["setGameResumeEventCallback"](this["name"],x);
      }
      ,y["prototype"]["idle"]=function(){
        var pL=py;
        var x=this["spinButtonController"];
        x["enableButton"](),x["idle"](),this["onStateFullyIdle"](),this["enableSettingMenu"](),this["enableAvailableActions"](),this["setupGameResumeEvent"](this["enableSpinAction"]["bind"](this));
      }
      ,y["prototype"]["validateSpin"]=function(x){
        var N0=py;
        var q=this,W=this["spinButtonController"];
        W&&W["mode"]===G["SpinButtonMode"]["DISABLED"]||this["preStartSpinAction"](function(){
          var N1=N0;
          I["checkSpinValidity"]({
            'getCostPerSpinFunction':q["getCostPerSpin"]["bind"](q,x),'dataSource':q["dataSource"],'callback':function(F){
              var N2=N1;
              if("kQFAJ"==="kQFAJ"){
                switch(F){
                  case S["SpinCredits"]["CASH"]:q["spinCashCredit"](x);
                  break;
                  case S["SpinCredits"]["BET_INVALID"]:q["spinInvalidBet"](x);
                  break;
                  case S["SpinCredits"]["INSUFFICIENT"]:q["spinInsufficientCredit"](x);
                }
              }
              else{
                for(var b=0x0;
                b<A['GM']["length"];
                b++)if(S['GM'][b]["positionIndex"]===M){
                  var J=Q['GM'][b];
                  J["playWildIdle"](),J["tintWildItem"](!0x1,!0x1),J["isAtBackground"]||(J["setIsAtBackground"]=!0x0,J["node"]["removeFromParent"](!0x1),S["wildBackgroundMask"]["node"]["addChild"](J["node"]));
                }
              }
            }
          }
          );
        }
        );
      }
      ,y["prototype"]["enableSettingMenu"]=function(){
        var N3=py;
        if("vyyoZ"==="vyyoZ"){
          O["settingMenuHelper"]["autoSpinCallback"]=this["startAutoSpin"]["bind"](this),Y["setSettingMenuButtonsInteractable"](O["settingMenuHelper"],this["dataSource"],!0x0);
        }
        else{
          this["enableMouseHover"](),this["onInit"]&&this["onInit"]();
        }
      }
      ,y["prototype"]["startAutoSpin"]=function(){
        var N4=py;
        var x=this,q=O["settingMenuHelper"]["autoSpinCount"],W=O["settingMenuHelper"]["singleWinAmount"],F=O["settingMenuHelper"]["balanceAmountMoreThan"],b=O["settingMenuHelper"]["balanceAmountLessThan"];
        var J={
        }
        ;
        J["count"]=q;
        J["single_win"]=W;
        J["increment"]=F;
        J["decrement"]=b;
        R["sendEvent"](shell['ga']["CATEGORY_GAME"],shell['ga']["EVENT_SLOT_AUTO_SPIN"],J),this["disableSettingMenu"](),this["disableAvailableActions"](),w["startAutoSpin"](q,this["spinButtonController"],function(){
          var N5=N4;
          x["setupGameResumeEvent"](x["delayAndStartAutoSpin"]["bind"](x,x["autoSpinDelay"]));
        }
        );
      }
      ,y["prototype"]["delayAndStartAutoSpin"]=function(x){
        var N6=py;
        var q=this,W=this["dataSource"]["transactionModel"]["accumulatedWinAmount"];
        this["disposeAutoSpin"]();
        var F=W>0x0?0x0:this["autoSpinDelay"];
        (F=x||F)?this['tr']=C["delayCallback"](F)(function(){
          var N7=N6;
          q['tr']=void 0x0,q["validateSpin"](S["SpinTrigger"]["AUTOSPIN"]);
        }
        ):this["validateSpin"](S["SpinTrigger"]["AUTOSPIN"]);
      }
      ,y;
    }
    (H["default"]);
    A["default"]=p,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["IdleState"]=module.exports;
}).call(this);
