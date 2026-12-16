// Restored from the original Cocos module factory: NormalGameState
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var Jm=lf;
  if(!cc["_RF"]["push"](V,"05faa+eRGJPQbZH3RT0GwHp","NormalGameState")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M=require("./GSlotTransactionModel"),w=require("./GConstants"),Q=require("./GIdleState"),S=require("./GRequestApiState"),I=require("./GResultState"),R=require("./GPrizeState"),Z=require("./BaseUIHelper"),H=require("./UIStateMachine"),G=require("./AppState"),O=require("./TransactionStateMachineHandler"),C=function(Y){
      var Jl=Jm;
      if("bvuqs"!=="bvuqs"){
        var p=this,N=this["isFirstTime"];
        var y={
        }
        ;
        y["noBet"]=!0x0;
        A["goToStateCallback"]("action",!0x0,y)(function(){
          var JV=Jl;
          p["transitionCompleteCallback"]("action")(function(){
            var JX=JV;
            var x=p["dataSource"]["transactionModel"]["stateTransitionFrom"]===I["SpinType"]["FREESPIN"]?0.3:N?0.3:0x0;
            R["delayCallback"](x)(Z);
          }
          );
        }
        );
      }
      else{
        function p(N,y,x){
          var JA=Jl;
          var q=Y["call"](this,N,y["generalControllers"],void 0x0)||this;
          return q["name"]="Normal Game State",q["generalControllers"]=y["generalControllers"],q["normalUiHelper"]=new Z["default"](N,y["generalControllers"],y["bonusControllers"],y["loadingController"]),q["isFirstTime"]=x,q["currentSubState"]=w["SPIN_STATE_MACHINE"]["NONE"],q;
        }
        return __extends(p,Y),p["prototype"]["onReady"]=function(){
          var Jo=Jl;
          if("AAdhk"!=="AAdhk"){
            var N=this;
            void 0x0===M&&(N=0x0),this["fullScreenTint"]["stopAllActions"]();
            var y=void 0x0!==w?Q:S["SLOT_TINT_TIMING"]["FADE_OUT_DURATION"];
            var x={
            }
            ;
            x["opacity"]=0x0;
            cc["tween"](this["fullScreenTint"])['to'](y,x)["call"](function(){
              var JM=Jo;
              N["cleanup"](),N&&y();
            }
            )["start"]();
          }
          else{
            this["uiStateMachine"]=new H["default"]({
              'getNextUIState':this["evaluateUIState"]["bind"](this),'exitUIStateMachineCallback':this["exit"]["bind"](this)}
            );
          }
        }
        ,p["prototype"]["onRun"]=function(){
          var Js=Jl;
          if("fMMTn"!=="EWOTW"){
            this["currentSubState"]=w["SPIN_STATE_MACHINE"]["NONE"],this["uiStateMachine"]["run"]();
          }
          else{
            G&&V();
          }
        }
        ,p["prototype"]["onExit"]=function(N){
          var Jw=Jl;
          if("rdOpF"==="dJLTl"){
            this['Ry']=K;
          }
          else{
            N();
          }
        }
        ,p["prototype"]["onForceExit"]=function(N){
          var JQ=Jl;
          var y={
          }
          ;
          y["after"]=N;
          this["uiStateMachine"]["exit"](y);
        }
        ,p["prototype"]["onDestroy"]=function(N){
          var JS=Jl;
          if("QlYXw"==="RauCN"){
            this['lp']=!0x0;
            var y=this["subControllerHolder"],x=this["subControllerHolder"]["height"],q=y["parent"]["convertToNodeSpaceAR"](cc['v2'](0x0,X))['y'],W=A["abs"](this['_p']-Q);
            this['vp']?(y['y']=q-x,y['y']>=0x0&&(y['y']=0x0)):W>0x3c?M>this['_p']&&(this['vp']=!0x0,this["subControllerBG"]["opacity"]=0xff,this['Bp']&&this['Bp']()):y['y']=q-x;
          }
          else{
            this["uiStateMachine"]=void 0x0,this["dataSource"]=void 0x0,this["generalControllers"]=void 0x0,this["currentSubState"]=void 0x0,this["normalUiHelper"]["destroy"](),this["normalUiHelper"]=this["respinUiHelper"]=void 0x0,N();
          }
        }
        ,p["prototype"]["evaluateUIState"]=function(){
          var Jf=Jl;
          var N;
          switch(this["currentSubState"]){
            case w["SPIN_STATE_MACHINE"]["NONE"]:this["dataSource"]["transactionModel"]["stateTransitionTo"]===M["SpinType"]["NORMAL"]&&(this["currentSubState"]=w["SPIN_STATE_MACHINE"]["IDLE"],N=this["getIdleState"]());
            break;
            case w["SPIN_STATE_MACHINE"]["RESPIN"]:case w["SPIN_STATE_MACHINE"]["IDLE"]:this["currentSubState"]=w["SPIN_STATE_MACHINE"]["SPIN"],N=this["getSpinState"]();
            break;
            case w["SPIN_STATE_MACHINE"]["SPIN"]:this["currentSubState"]=w["SPIN_STATE_MACHINE"]["RESULT"],N=this["getResultState"]();
            break;
            case w["SPIN_STATE_MACHINE"]["RESULT"]:this["currentSubState"]=w["SPIN_STATE_MACHINE"]["CHECK"],N={
              'nextState':this["getPrizeState"](),'exitStateTransition':this["completePrizeState"]["bind"](this)}
            ;
            break;
            case w["SPIN_STATE_MACHINE"]["CHECK"]:this["dataSource"]["transactionModel"]["stateTransitionTo"]===M["SpinType"]["NORMAL"]?(this["isFirstTime"]=!0x1,this["currentSubState"]=w["SPIN_STATE_MACHINE"]["NONE"],N=this["evaluateUIState"]()):N=void 0x0;
          }
          return N;
        }
        ,p["prototype"]["getIdleState"]=function(){
          var Jn=Jl;
          var N={
          }
          ;
          N["generalControllers"]=this["generalControllers"];
          N["uiHelper"]=this["normalUiHelper"];
          var y=N;
          return new Q["default"](this["dataSource"],y,void 0x0);
        }
        ,p["prototype"]["getSpinState"]=function(){
          var JI=Jl;
          var N={
          }
          ;
          N["generalControllers"]=this["generalControllers"];
          N["uiHelper"]=this["normalUiHelper"];
          var y=N;
          return new S["default"](this["dataSource"],y);
        }
        ,p["prototype"]["getResultState"]=function(){
          var JR=Jl;
          if("hluEP"==="cXFIp"){
            return X["type"]===A["CUSTOM"]?this['t_'](Q):this['i_'](M);
          }
          else{
            var N={
            }
            ;
            N["generalControllers"]=this["generalControllers"];
            N["uiHelper"]=this["normalUiHelper"];
            var y=N;
            return new I["default"](this["dataSource"],y);
          }
        }
        ,p["prototype"]["getPrizeState"]=function(){
          var JZ=Jl;
          if("zGGKH"!=="zGGKH"){
            for(C=0x0,x=q-0x1,W=-R*this['ga'];
            F>=0x0&&x<this["view"]["height"];
            ){
              var x;
              (x=this['pi']["getItem"](this,v1))&&(x["lv_type"],x['x']=0x0,x['y']=v2+x["height"]*(0x1-x["anchorY"]),x["listViewIndex"]=v3,v4+=x["height"],this["content"]["addChild"](x),v5["unshift"](x),v6=v7(x),v8--);
            }
            k=0x0,g>this["view"]["height"]?T=H-this["view"]["height"]:I<this["view"]["height"]&&this['xa'](!0x0);
            var q=this["content"]["originY"]+Z;
            this["content"]["runAction"](cc["sequence"](cc["moveTo"](0.2,cc['v2'](0x0,q)),cc["callFunc"](function(){
              var JH=JZ;
              x["content"]['y']=q,q["content"]["oldY"]=q,vK['ya']=!0x1,vD['ja']();
            }
            )));
          }
          else{
            var N={
            }
            ;
            N["generalControllers"]=this["generalControllers"];
            N["uiHelper"]=this["normalUiHelper"];
            var y=N;
            return new R["default"](this["dataSource"],y);
          }
        }
        ,p["prototype"]["completePrizeState"]=function(N){
          var JG=Jl;
          var y=this["dataSource"]["transactionModel"]["stateTransitionTo"]===M["SpinType"]["NORMAL"]?"setup":"idle";
          O["transitionCompleteCallback"](y)(N);
        }
        ,p;
      }
    }
    (G["default"]);
    X["default"]=C,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["NormalGameState"]=module.exports;
}).call(this);
