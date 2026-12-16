// Restored from the original Cocos module factory: InfoboardMessageController.spec
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Nz=lf;
  var X={
  }
  ;
  X["value"]=!0x0;
  cc["_RF"]["push"](l,"9a894aU+wtPzI8aYY1BbeiI","InfoboardMessageController.spec")||(Object["defineProperty"](V,"__esModule",X),V["setWinAmount"]=V["setTotalAndWinText"]=void 0x0,V["setTotalAndWinText"]=function(A,o){
    var NB=Nz;
    if(A||o){
      var M=System["get"]("automation")&&System["get"]("automation")["GameData"];
      M&&M["emit"](A?"ShowTotalWin":"ShowWin");
    }
  }
  ,V["setWinAmount"]=function(A,o){
    var Nj=Nz;
    if("nInhx"==="nInhx"){
      if(A&&A>0x0){
        var M=System["get"]("automation")&&System["get"]("automation")["GameData"];
        M&&M["emit"](o?"ShowTotalWin":"ShowWin");
      }
    }
    else{
      var w=A["ceil"]((o-M)/this["symbolSize"]["height"]);
      return this["bottomSlotIndex"]=M["positionIndex"]+w["symbolRow"]-w;
    }
  }
  ,cc["_RF"]["pop"]());

window.__FD_MODULES["InfoboardMessageController.spec"]=module.exports;
}).call(this);
