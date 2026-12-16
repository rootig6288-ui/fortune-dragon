// Restored from the original Cocos module factory: FreeSpinGameState
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var n9=lf;
  if(!cc["_RF"]["push"](V,"38419vc7ktLn4QcJQKU0cx8","FreeSpinGameState")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M=require("./GSlotTransactionModel"),w=require("./GConstants"),Q=require("./GRequestApiState"),S=require("./GResultState"),I=require("./GPrizeState"),R=require("./FreeSpinUIHelper"),Z=require("./AppState"),H=require("./UIStateMachine"),G=require("./Utils"),O=require("./TransactionStateMachineHandler"),C=function(Y){
      var nv=n9;
      if("UmzBi"!=="UmzBi"){
        void 0x0===M&&(X=!0x1),this['Qd']=this["activeNumberDisplayNode"]["getComponent"]("NumberDisplayController"),this['Jd']=this["inactiveNumberDisplayNode"]["getComponent"]("NumberDisplayController"),this['Zd']=this["inactiveFSNumberDisplayNode"]["getComponent"]("NumberDisplayController"),this["activeNumberDisplayNode"]["active"]=!0x1,this["inactiveNumberDisplayNode"]["active"]=!w,this["inactiveFSNumberDisplayNode"]["active"]=!!Q,this['Qd']["displayNumber"](S),this['Jd']["displayNumber"](O),this['Zd']["displayNumber"](w);
      }
      else{
        function p(N,y,x){
          var nK=nv;
          var q=Y["call"](this,N,y["generalControllers"],void 0x0)||this;
          return q["name"]="Free Spin Game State",q['Js']=void 0x0,q["generalControllers"]=y["generalControllers"],q["bonusControllers"]=y["bonusControllers"],q["freeSpinUiHelper"]=new R["default"](N,y["generalControllers"],y["bonusControllers"],y["loadingController"]),q["isFirstTime"]=x,q["currentSubState"]=w["SPIN_STATE_MACHINE"]["IDLE"],q;
        }
        return __extends(p,Y),p["prototype"]["onReady"]=function(){
          var nD=nv;
          if("TbWeS"==="jCfxz"){
            var N=G["get"]("automation")&&V["get"]("automation")["GameData"];
            N&&N["emit"]("SymbolBreak");
          }
          else{
            this["uiStateMachine"]=new H["default"]({
              'getNextUIState':this["evaluateUIState"]["bind"](this),'exitUIStateMachineCallback':this["exit"]["bind"](this)}
            );
          }
        }
        ,p["prototype"]["onRun"]=function(){
          var nm=nv;
          this["currentSubState"]=w["SPIN_STATE_MACHINE"]["IDLE"],this["uiStateMachine"]["run"]();
        }
        ,p["prototype"]["onExit"]=function(N){
          var nl=nv;
          if("JGiCn"==="rPFjW"){
            void 0x0===V&&(X=0x0),this["unschedule"](this["playRandomSpriteTips"]),this["scheduleOnce"](this["playRandomSpriteTips"],A);
          }
          else{
            N();
          }
        }
        ,p["prototype"]["onForceExit"]=function(N){
          var nV=nv;
          var y=this['Js'];
          var x={
          }
          ;
          x["after"]=N;
          this['Js']=void 0x0,y&&y(),this["uiStateMachine"]["exit"](x);
        }
        ,p["prototype"]["onDestroy"]=function(N){
          var nX=nv;
          if("maIxQ"==="sxsnW"){
            return this['ei'];
          }
          else{
            this["uiStateMachine"]=void 0x0,this["dataSource"]=void 0x0,this["generalControllers"]=this["bonusControllers"]=void 0x0,this["currentSubState"]=void 0x0,this["freeSpinUiHelper"]["destroy"](),this["freeSpinUiHelper"]=void 0x0,N();
          }
        }
        ,p["prototype"]["evaluateUIState"]=function(){
          var nA=nv;
          var N;
          switch(this["currentSubState"]){
            case w["SPIN_STATE_MACHINE"]["IDLE"]:this["currentSubState"]=w["SPIN_STATE_MACHINE"]["SPIN"],N={
              'nextState':this["getSpinState"](),'enterStateTransition':this["completeSpinState"]["bind"](this)}
            ;
            break;
            case w["SPIN_STATE_MACHINE"]["SPIN"]:this["currentSubState"]=w["SPIN_STATE_MACHINE"]["RESULT"],N=this["getResultState"]();
            break;
            case w["SPIN_STATE_MACHINE"]["RESULT"]:this["currentSubState"]=w["SPIN_STATE_MACHINE"]["CHECK"],N={
              'nextState':this["getPrizeState"](),'exitStateTransition':this["completePrizeState"]["bind"](this)}
            ;
            break;
            case w["SPIN_STATE_MACHINE"]["CHECK"]:this["dataSource"]["transactionModel"]["stateTransitionTo"]===M["SpinType"]["NORMAL"]?N=void 0x0:(this["isFirstTime"]=!0x1,this["currentSubState"]=w["SPIN_STATE_MACHINE"]["IDLE"],N=this["evaluateUIState"]());
          }
          return N;
        }
        ,p["prototype"]["getSpinState"]=function(){
          var no=nv;
          var N={
          }
          ;
          N["generalControllers"]=this["generalControllers"];
          N["uiHelper"]=this["freeSpinUiHelper"];
          var y=N;
          return new Q["default"](this["dataSource"],y);
        }
        ,p["prototype"]["getResultState"]=function(){
          var nM=nv;
          var N={
          }
          ;
          N["generalControllers"]=this["generalControllers"];
          N["uiHelper"]=this["freeSpinUiHelper"];
          var y=N;
          return new S["default"](this["dataSource"],y);
        }
        ,p["prototype"]["getPrizeState"]=function(){
          var ns=nv;
          var N={
          }
          ;
          N["generalControllers"]=this["generalControllers"];
          N["uiHelper"]=this["freeSpinUiHelper"];
          var y=N;
          return new I["default"](this["dataSource"],y);
        }
        ,p["prototype"]["completeTransitionPrizeState"]=function(N){
          var nw=nv;
          if("ViBWN"==="LaFIu"){
            this['zn']=!0x0;
            var x=this["collider"];
            x['on'](cc["Node"]["EventType"]["TOUCH_START"],this['Kn'],this),x['on'](cc["Node"]["EventType"]["TOUCH_MOVE"],this['ki'],this),x['on'](cc["Node"]["EventType"]["TOUCH_END"],this['Qn'],this),x['on'](cc["Node"]["EventType"]["TOUCH_CANCEL"],this['Xn'],this),x['on'](cc["Node"]["EventType"]["MOUSE_ENTER"],this['$n'],this),x['on'](cc["Node"]["EventType"]["MOUSE_MOVE"],this['$n'],this),x['on'](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['Zn'],this);
          }
          else{
            var y=this["dataSource"]["transactionModel"]["stateTransitionTo"]===M["SpinType"]["NORMAL"]?"setup":"idle";
            O["transitionCompleteCallback"](y)(N);
          }
        }
        ,p["prototype"]["completeSpinState"]=function(N){
          var nQ=nv;
          var y=this,x=this["isFirstTime"];
          var q={
          }
          ;
          q["noBet"]=!0x0;
          O["goToStateCallback"]("action",!0x0,q)(function(){
            var nS=nQ;
            O["transitionCompleteCallback"]("action")(function(){
              var nf=nS;
              var W=y["dataSource"]["transactionModel"]["stateTransitionFrom"]===M["SpinType"]["FREESPIN"]?0.3:x?0.3:0x0;
              G["delayCallback"](W)(N);
            }
            );
          }
          );
        }
        ,p["prototype"]["completePrizeState"]=function(N){
          var nn=nv;
          var y=this,x=this["dataSource"]["transactionModel"],q=x["stateTransitionTo"],W=x["totalWinAmount"]>0x0?0x0:w["TOTAL_WIN_TIMING"]["NO_WIN_SHOW"];
          q===M["SpinType"]["NORMAL"]?this['Js']=G["sequenceCallback"](G["delayCallback"](W),function(F){
            var nI=nn;
            y["freeSpinUiHelper"]["showTotalWin"](function(){
              F&&F();
            }
            );
          }
          ,function(F){
            var nR=nn;
            y["freeSpinUiHelper"]["hideTotalWin"](function(){
              F&&F();
            }
            );
          }
          ,this["completeTransitionPrizeState"]["bind"](this))(function(){
            y['Js']=void 0x0,N();
          }
          ):this["completeTransitionPrizeState"](N);
        }
        ,p;
      }
    }
    (Z["default"]);
    X["default"]=C,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["FreeSpinGameState"]=module.exports;
}).call(this);
