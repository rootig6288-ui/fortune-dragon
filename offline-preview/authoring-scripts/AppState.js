// Restored from the original Cocos module factory: AppState
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var VB=lf;
  if(!cc["_RF"]["push"](l,"d2312uy7dZCAaD3zr1W6wqW","AppState")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["APPStateStatus"]=void 0x0;
    var A,M=require("./Utils"),w=require("./GeneralSlotTemplate");
    (function(S){
      var Vj=VB;
      S[S["Ready"]=0x0]="Ready",S[S["Running"]=0x1]="Running",S[S["Exiting"]=0x2]="Exiting",S[S["End"]=0x3]="End";
    }
    (A=V["APPStateStatus"]||(V["APPStateStatus"]={
    }
    )));
    var Q=(function(){
      var Vk=VB;
      if("bmbHy"!=="bmbHy"){
        for(var Z=0x0;
        Z<S;
        Z++)this['$d']["put"](cc["instantiate"](this["paySelectItemPrefab"]));
      }
      else{
        function Z(H,G,O){
          var Vg=Vk;
          if("CvtWH"==="CvtWH"){
            this["name"]="App State",this["appStateStatus"]=A["Ready"],this["setDataSource"](H),this["setControllerPool"](G),this["setExitCallback"](O),this["onReady"]();
          }
          else{
            var C=this["beginPullPos"]['y']-f["touch"]["getLocation"]()['y'];
            this['ho']&&0x1===this["pullDir"]?(C<0x0&&(C=0x0),this['ho'](C)):this['uo']&&0x2===this["pullDir"]&&(C>0x0&&(C=0x0),this['uo'](I["abs"](C)));
          }
        }
        var S={
        }
        ;
        S["get"]=function(){
          var VT=Vk;
          if("LPsdC"!=="VQMMa"){
            return this["appStateStatus"]===A["Ready"];
          }
          else{
            V[w["Ready"]=0x0]="Ready",Q[S["Running"]=0x1]="Running",f[M["Exiting"]=0x2]="Exiting",I[R["End"]=0x3]="End";
          }
        }
        ;
        S["enumerable"]=!0x1;
        S["configurable"]=!0x0;
        var f={
        }
        ;
        f["get"]=function(){
          var Vu=Vk;
          return this["appStateStatus"]===A["Running"];
        }
        ;
        f["enumerable"]=!0x1;
        f["configurable"]=!0x0;
        var I={
        }
        ;
        I["get"]=function(){
          var Vr=Vk;
          return this["appStateStatus"]===A["Exiting"];
        }
        ;
        I["enumerable"]=!0x1;
        I["configurable"]=!0x0;
        var R={
        }
        ;
        R["get"]=function(){
          var Va=Vk;
          return this["appStateStatus"]===A["End"];
        }
        ;
        R["enumerable"]=!0x1;
        R["configurable"]=!0x0;
        return Z["prototype"]["eventListener"]=function(){
        }
        ,Object["defineProperty"](Z["prototype"],"isStateReady",S),Object["defineProperty"](Z["prototype"],"isStateRunning",f),Object["defineProperty"](Z["prototype"],"isStateExiting",I),Object["defineProperty"](Z["prototype"],"isStateEnd",R),Z["prototype"]["setDataSource"]=function(H){
          var VP=Vk;
          if("OvhKV"!=="SwbAC"){
            this["dataSource"]=H;
          }
          else{
            var G=this['De'];
            G["getSlotState"]()===I["SlotState"]["START"]&&G["setSlotState"](R["SlotState"]["STOP"],A);
          }
        }
        ,Z["prototype"]["setControllerPool"]=function(H){
          var Vi=Vk;
          if("YRUjH"==="YRUjH"){
            this["controllerPool"]=H;
          }
          else{
            this['Jm']=S;
          }
        }
        ,Z["prototype"]["setExitCallback"]=function(H){
          var VL=Vk;
          if("oVwTL"!=="oVwTL"){
            f&&I();
          }
          else{
            this["finalCallback"]=H;
          }
        }
        ,Z["prototype"]["run"]=function(){
          var X0=Vk;
          this["appStateStatus"]=A["Running"],this["onRun"]();
        }
        ,Z["prototype"]["exit"]=function(H){
          var X1=Vk;
          var G=this;
          this["isStateExiting"]||this["isStateEnd"]||(this["appStateStatus"]=A["Exiting"],this["onExit"](function(){
            var X2=X1;
            (null==H?void 0x0:H["before"])&&H["before"]();
            var O=G["finalCallback"];
            G["finalCallback"]=void 0x0,G["destroy"](),w["GSTConfig"]["disableStateExitDefer"]?(G["appStateStatus"]=A["End"],O&&O(),(null==H?void 0x0:H["after"])&&H["after"]()):M["deferCallback"](!0x0)(function(){
              var X3=X2;
              if("SWURL"==="SWURL"){
                M["deferCallback"](!0x0)(function(){
                  var X4=X3;
                  G["appStateStatus"]=A["End"],O&&O(),(null==H?void 0x0:H["after"])&&H["after"]();
                }
                );
              }
              else{
                var C=cc["view"]["getVisibleSize"]()["height"],Y=I['yp']();
                R["subControllerHolder"]["height"]=C-Y,A["subControllerBG"]["height"]=C;
              }
            }
            );
          }
          ));
        }
        ,Z["prototype"]["forceExit"]=function(H){
          var X5=Vk;
          var G=this;
          this["appStateStatus"]=A["Exiting"],this["onForceExit"](function(){
            var X6=X5;
            (null==H?void 0x0:H["before"])&&H["before"]();
            var O=G["finalCallback"];
            G["finalCallback"]=void 0x0,G["destroy"](),w["GSTConfig"]["disableStateExitDefer"]?(G["appStateStatus"]=A["End"],O&&O(),(null==H?void 0x0:H["after"])&&H["after"]()):M["deferCallback"](!0x0)(function(){
              var X7=X6;
              if("dFqjB"!=="AofkT"){
                M["deferCallback"](!0x0)(function(){
                  var X8=X7;
                  G["appStateStatus"]=A["End"],O&&O(),(null==H?void 0x0:H["after"])&&H["after"]();
                }
                );
              }
              else{
                'use strict';
                if(!cc["_RF"]["push"](R,"12eedGFUCVPu7lTHrspCNtZ","GameTitle")){
                  var C=C["get"]("bvframework")["GameTitle"];
                  for(var Y in C)w["exports"][Y]=C[Y];
                  Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
                }
              }
            }
            );
          }
          );
        }
        ,Z["prototype"]["destroy"]=function(){
          var X9=Vk;
          var H=this;
          this["onDestroy"](function(){
            var Xv=X9;
            H["dataSource"]=void 0x0,H["finalCallback"]=void 0x0,H["controllerPool"]=void 0x0;
          }
          );
        }
        ,Z["prototype"]["dispatchEvent"]=function(H,G){
          var XK=Vk;
          this["eventListener"](H,G);
        }
        ,Z;
      }
    }
    ());
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["AppState"]=module.exports;
}).call(this);
