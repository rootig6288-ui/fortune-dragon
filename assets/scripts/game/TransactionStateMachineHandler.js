// Restored from the original Cocos module factory: TransactionStateMachineHandler
(function(){
var v=require;
var K=module;

  'use strict';
  var v7X=lf;
  if(!cc["_RF"]["push"](K,"c42f8INb4ZMyJTA7LnNSlci","TransactionStateMachineHandler")){
    if("hfifP"==="ToVrJ"){
      G["loadAsset"](O)["then"](function(L){
        var v7A=v7X;
        U++;
        var v0=L["config"]["name"];
        z[v0],B[v0]=L,j["splice"](k["indexOf"](g),0x1),T(u,r),a();
      }
      )["catch"](function(){
        var v7o=v7X;
        U["push"](z),B["splice"](j["indexOf"](k),0x1),g();
      }
      );
    }
    else{
      var l=System["get"]("bvframework")["TransactionStateMachineHandler"];
      for(var V in l)l["hasOwnProperty"](V)&&(K["exports"][V]=l[V]);
      K["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["TransactionStateMachineHandler"]=module.exports;
}).call(this);
