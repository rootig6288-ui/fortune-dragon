// Restored from the original Cocos module factory: SlotItemHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v0M=lf;
  if(!cc["_RF"]["push"](l,"cbfb0c2igtO8oHCc6bYN0xe","SlotItemHandler")){
    if("rZMkB"==="rGDtU"){
      'use strict';
      var o={
      }
      ;
      o["value"]=!0x0;
      var M={
      }
      ;
      M["disableStateExitDefer"]=!0x1;
      cc["_RF"]["push"](w,"e12d8fBWfBCyboZWCaBLXDu","GeneralSlotTemplate")||(Q["defineProperty"](S,"__esModule",o),f["initGeneralSlotGameTemplate"]=n["GSTConfig"]=void 0x0,I["GSTConfig"]=M,R["initGeneralSlotGameTemplate"]=function(Y){
        var v0s=v0M;
        G["GSTConfig"]=O["freeze"](Y);
      }
      ,cc["_RF"]["pop"]());
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=(function(){
        var v0Q=v0M;
        function o(){
          var v0w=m;
          this["numberOfRow"]=void 0x0,this["functionalSlotItems"]=void 0x0;
        }
        return o["prototype"]["init"]=function(M){
          var v0S=v0Q;
          this["numberOfRow"]=M,this["functionalSlotItems"]=[];
        }
        ,o["prototype"]["reset"]=function(){
          var v0f=v0Q;
          this["functionalSlotItems"]["length"]=0x0;
        }
        ,o["prototype"]["setSlotItem"]=function(M,w,Q){
          var v0n=v0Q;
          void 0x0===Q&&(Q=0x0);
          var S=this["numberOfRow"],f=S-0x1-(w["positionIndex"]-Q);
          if(0x1===w["symbolRow"]&&0x1===w["symbolColumn"])this["functionalSlotItems"][M*this["numberOfRow"]+f]=w;
          else for(var I=Math["min"](S-0x1,f),R=Math["max"](0x0,f-w["symbolRow"]+0x1),Z=M+w["symbolColumn"]-0x1,H=M;
          H<=Z;
          H++)for(var G=R;
          G<=I;
          G++)this["functionalSlotItems"][H*S+G]=w;
        }
        ,o["prototype"]["getSlotItems"]=function(){
          var v0I=v0Q;
          for(var M=[],w=0x0;
          w<arguments["length"];
          w++)M[w]=arguments[w];
          var Q=this["functionalSlotItems"];
          if(M["length"]){
            var S=[];
            return M["forEach"](function(f){
              var v0R=v0I;
              S["push"](Q[f]);
            }
            ),S;
          }
          return __spread(Q);
        }
        ,o;
      }
      ());
      V["default"]=A,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["SlotItemHandler"]=module.exports;
}).call(this);
