// Restored from the original Cocos module factory: UIState
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v8i=lf;
  if(!cc["_RF"]["push"](l,"4267crib8ZEZLPPtFcOTt7i","UIState")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["UIStateStatus"]=void 0x0;
    var A,M=require("./Utils"),w=require("./GeneralSlotTemplate");
    (function(S){
      var v8L=v8i;
      if("OSNJe"==="QYsgS"){
        var f=X(A),I=w(M);
        return f<I?-0x1:f>I?0x1:0x0;
      }
      else{
        S[S["Ready"]=0x0]="Ready",S[S["Running"]=0x1]="Running",S[S["Exiting"]=0x2]="Exiting",S[S["End"]=0x3]="End";
      }
    }
    (A=V["UIStateStatus"]||(V["UIStateStatus"]={
    }
    )));
    var Q=(function(){
      var v91=v8i;
      function S(Z,H,G){
        var v90=m;
        if("UwJWz"==="yDauH"){
          if(R===X["STOP"]){
            this['De']["setSlotState"](w["IDLE"]);
            var O=this['aS'];
            O&&O();
          }
        }
        else{
          this["name"]="UI State",this["uiStateStatus"]=A["Ready"],this["setDataSource"](Z),this["setControllerPool"](H),this["setExitCallback"](G),this["onReady"]();
        }
      }
      var f={
      }
      ;
      f["get"]=function(){
        var v92=v91;
        return this["uiStateStatus"]===A["Ready"];
      }
      ;
      f["enumerable"]=!0x1;
      f["configurable"]=!0x0;
      var I={
      }
      ;
      I["get"]=function(){
        var v93=v91;
        return this["uiStateStatus"]===A["Running"];
      }
      ;
      I["enumerable"]=!0x1;
      I["configurable"]=!0x0;
      var R={
      }
      ;
      R["get"]=function(){
        var v94=v91;
        return this["uiStateStatus"]===A["Exiting"];
      }
      ;
      R["enumerable"]=!0x1;
      R["configurable"]=!0x0;
      return S["prototype"]["eventListener"]=function(){
      }
      ,Object["defineProperty"](S["prototype"],"isStateReady",f),Object["defineProperty"](S["prototype"],"isStateRunning",I),Object["defineProperty"](S["prototype"],"isStateExiting",R),Object["defineProperty"](S["prototype"],"isStateEnd",{
        'get':function(){
          var v95=v91;
          if("sKOVP"==="sKOVP"){
            return this["uiStateStatus"]===A["End"];
          }
          else{
            var Z=function(){
              Z&&H();
            }
            ,H=M["getWinAmountBeforeMultiplier"](I["dataSource"]);
            R["checkOperatorProfit"](H,Z["dataSource"])?H["playWin"](G["InfoBoardType"]["SMALL_WIN"],O["getWinAmountBeforeMultiplier"](C["dataSource"]),!0x1,Y,Z):Z();
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),S["prototype"]["setDataSource"]=function(Z){
        var v96=v91;
        if("YNexY"==="WogMJ"){
          this["sprite"]&&(this["sprite"]["node"]["active"]=f);
        }
        else{
          this["dataSource"]=Z;
        }
      }
      ,S["prototype"]["setControllerPool"]=function(Z){
        var v97=v91;
        this["controllerPool"]=Z;
      }
      ,S["prototype"]["setExitCallback"]=function(Z){
        var v98=v91;
        if("JQqFA"!=="VIgPy"){
          this["finalCallback"]=Z;
        }
        else{
          X['lC'](A,w,M,!0x0);
        }
      }
      ,S["prototype"]["run"]=function(){
        var v99=v91;
        this["uiStateStatus"]=A["Running"],this["onRun"]();
      }
      ,S["prototype"]["exit"]=function(Z){
        var v9v=v91;
        if("ieCBR"!=="kaEzj"){
          var H=this;
          this["isStateExiting"]||this["isStateEnd"]||(this["uiStateStatus"]=A["Exiting"],this["onExit"](function(){
            var v9K=v9v;
            (null==Z?void 0x0:Z["before"])&&Z["before"]();
            var G=H["finalCallback"];
            H["finalCallback"]=void 0x0,H["destroy"](),w["GSTConfig"]["disableStateExitDefer"]?(H["uiStateStatus"]=A["End"],G&&G(),(null==Z?void 0x0:Z["after"])&&Z["after"]()):M["deferCallback"](!0x0)(function(){
              var v9D=v9K;
              if("MegcN"!=="rwTlV"){
                M["deferCallback"](!0x0)(function(){
                  var v9m=v9D;
                  if("kBnre"==="kBnre"){
                    H["uiStateStatus"]=A["End"],G&&G(),(null==Z?void 0x0:Z["after"])&&Z["after"]();
                  }
                  else{
                    var O=X["get"]("automation")&&A["get"]("automation")["GameConfigs"];
                    O&&(O["initNodeConfig"](w["collectButtonNode"],"total_win_collect_button"),O["initNodeConfig"](M["skipButtonNode"],"total_win_skip_button"));
                  }
                }
                );
              }
              else{
                var O={
                }
                ;
                O["scale"]=0x3;
                O["opacity"]=0xff;
                var C={
                }
                ;
                C["scale"]=0x4;
                C["opacity"]=0xff;
                var Y={
                }
                ;
                Y["opacity"]=0x0;
                O["circleGlow"]["scale"]=0x0,cc["tween"](C["circleGlow"])['to'](0.1,O)["call"](function(){
                  G&&w();
                }
                )["parallel"](cc["tween"]()['to'](0x1,C),cc["tween"]()['to'](0x1,Y))["start"]();
              }
            }
            );
          }
          ));
        }
        else{
          X["updateBalance"](),A["spaceBarInterrupter"]["unsubscribeEventInterrupter"]("medium_win"),w["delayCallback"](0.7)(M);
        }
      }
      ,S["prototype"]["forceExit"]=function(Z){
        var v9l=v91;
        var H=this;
        this["uiStateStatus"]=A["Exiting"],this["onForceExit"](function(){
          var v9V=v9l;
          (null==Z?void 0x0:Z["before"])&&Z["before"]();
          var G=H["finalCallback"];
          H["finalCallback"]=void 0x0,H["destroy"](),w["GSTConfig"]["disableStateExitDefer"]?(H["uiStateStatus"]=A["End"],G&&G(),(null==Z?void 0x0:Z["after"])&&Z["after"]()):M["deferCallback"](!0x0)(function(){
            var v9X=v9V;
            M["deferCallback"](!0x0)(function(){
              var v9A=v9X;
              H["uiStateStatus"]=A["End"],G&&G(),(null==Z?void 0x0:Z["after"])&&Z["after"]();
            }
            );
          }
          );
        }
        );
      }
      ,S["prototype"]["destroy"]=function(){
        var v9o=v91;
        var Z=this;
        this["onDestroy"](function(){
          var v9M=v9o;
          Z["dataSource"]=void 0x0,Z["finalCallback"]=void 0x0,Z["controllerPool"]=void 0x0;
        }
        );
      }
      ,S["prototype"]["dispatchEvent"]=function(Z,H){
        var v9s=v91;
        this["eventListener"](Z,H);
      }
      ,S;
    }
    ());
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["UIState"]=module.exports;
}).call(this);
