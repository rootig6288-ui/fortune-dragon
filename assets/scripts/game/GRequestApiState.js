// Restored from the original Cocos module factory: GRequestApiState
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var RF=lf;
  if(!cc["_RF"]["push"](V,"5a1696nmxlCNoRM7uSv+g8j","GRequestApiState")){
    if("UaSbj"==="GmhsV"){
      V["active"]=X===A;
    }
    else{
      var A={
      }
      ;
      A["value"]=!0x0;
      Object["defineProperty"](X,"__esModule",A);
      var M=require("./GSlotTransactionModel"),w=require("./GApiClient"),Q=require("./AutoSpinHandler"),S=require("./RequestHandler"),I=require("./Utils"),R=require("./TransactionStateMachineHandler"),Z=require("./RequestApiState"),H=require("./SettingMenuHelper"),G=require("./SpinConfigHandler"),O=function(C){
        var RJ=RF;
        function Y(p,N,y){
          var Rb=m;
          var d=C["call"](this,p,N["generalControllers"],y)||this;
          return d["generalControllers"]=N["generalControllers"],d["uiHelper"]=N["uiHelper"],d["setSlotController"](d["generalControllers"]["slotController"]),d["setSpinButtonController"](d["generalControllers"]["spinButtonController"]),d;
        }
        return __extends(Y,C),Y["prototype"]["run"]=function(){
          var Rc=RJ;
          this["onRun"](),I["sequenceCallback"](this["spin"]["bind"](this),this["callApi"]["bind"](this))(this["exit"]["bind"](this));
        }
        ,Y["prototype"]["spin"]=function(p){
          var Re=RJ;
          var N=this["spinButtonController"];
          N["isAutoSpin"]()||G["featureConfig"]["fastStopFeature"]&&!H["settingMenuHelper"]["turboSpinOn"]?this["enableSpinAction"]():N["disableButton"](),this["startSlotController"](p);
        }
        ,Y["prototype"]["onRun"]=function(){
          var RE=RJ;
          this["uiHelper"]["preSpinningCleanup"]();
        }
        ,Y["prototype"]["callApi"]=function(p){
          var RU=RJ;
          I["sequenceCallback"](R["goToStateCallback"]("result",!0x0),this['Ee']["bind"](this))(p);
        }
        ,Y["prototype"]["startSlotController"]=function(p){
          var Rz=RJ;
          var N=this["dataSource"]["transactionModel"]["stateTransitionTo"],y=this["generalControllers"],d=y["slotBackgroundController"],x=y["sureWinController"];
          switch(N){
            case M["SpinType"]["NORMAL"]:this["spinButtonController"]["spin"](),this["slotController"]["spin"](H["settingMenuHelper"]["turboSpinOn"]),x["hideInfo"](),d["playMainFrameAnim"](),p&&p();
            break;
            case M["SpinType"]["FREESPIN"]:this["slotController"]["spin"](!0x1),d["playBonusFrameAnim"](),p&&p();
          }
        }
        ,Y["prototype"]['Ee']=function(p){
          var RB=RJ;
          if("ydUmG"!=="ydUmG"){
            this['mS']["setReelData"](V),X["horizontalMultiplierHandler"]["setReelData"](A);
          }
          else{
            var N=this;
            S["doTransactionAPIRequest"]({
              'name':this["name"],'apiRequest':w["gameApiClient"]["spin"]["bind"](w["gameApiClient"]),'errorTitle':'','fallbackRequest':w["gameApiClient"]["getGameInfo"]["bind"](w["gameApiClient"])}
            ,this["dataSource"],function(y,d){
              var Rj=RB;
              d&&(y&&Q["shouldAutoSpin"]()&&Q["exitAutoSpin"](N["generalControllers"]["spinButtonController"]),R["transitionCompleteCallback"]("result")(p));
            }
            );
          }
        }
        ,Y["prototype"]["onDestroy"]=function(p){
          var Rk=RJ;
          this["uiHelper"]=this["generalControllers"]=void 0x0,p();
        }
        ,Y;
      }
      (Z["default"]);
      X["default"]=O,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["GRequestApiState"]=module.exports;
}).call(this);
