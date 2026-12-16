// Restored from the original Cocos module factory: TransitionContext
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v7M=lf;
  if(!cc["_RF"]["push"](l,"9fd10r5SF9AY7ViKPJFg+fR","TransitionContext")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["TransitionContext"]=void 0x0;
    var A=(function(){
      var v7s=v7M;
      if("eDJBT"!=="ymySn"){
        function o(M,w,Q,S,f){
          var v7w=v7s;
          if("kXwsN"!=="kXwsN"){
            var I=this["content"]["children"][this["currIndex"]]["children"][0x0]["cellIndex"];
            if(I!==I&&!(R>this['Ci']-0x1||Z<0x0))if(H>I)if(G===I+0x1)0x0===this["currIndex"]?this["toRightItem"]():(this["dir"]=O["RIGHT"],this["itemOffSet"]=this["cellSize"],this['wi']());
            else if(0x0===this["currIndex"]){
              var R=this["content"]["children"]["length"]-0x1;
              this['Oi'](this["content"]["children"][R]["children"][0x0]);
              var Z=this['pi']["getItem"](this,W,this['Si']);
              this["constChildList"][this["content"]["children"][R]["slotID"]]=Z,this["constChildList"][this["content"]["children"][R]["slotID"]]["cellIndex"]=h,Z["parent"]=this["content"]["children"][R],this["speed"]=0xa,this["currIndex"]=0x2,this["reloadCells"]=!0x0,this['Mi'](this["currIndex"]);
            }
            else{
              for(var H=F,G=this["content"]["children"]["length"]-0x1;
              G>=0x0;
              G--)0x0===G?(this["content"]["children"][G]["zIndex"]=0x2,this['Oi'](this["content"]["children"][G]["children"][0x0]),Z=this['pi']["getItem"](this,H,this['Si']),this["constChildList"][this["content"]["children"][G]["slotID"]]=Z,this["constChildList"][this["content"]["children"][G]["slotID"]]["cellIndex"]=H,Z["parent"]=this["content"]["children"][G]):this["content"]["children"][G]["zIndex"]=0x1===G?0x0:0x1;
              this["currIndex"]=0x0,this["changeIndexTo"]=0x2,this["changeContentPos"]=!0x0;
            }
            else if(N===I-0x1)0x2===this["currIndex"]?this["toLeftItem"]():(this["dir"]=y["LEFT"],this["itemOffSet"]=-this["cellSize"],this['wi']());
            else if(this["currIndex"]===this["content"]["children"]["length"]-0x1)H=0x0,this['Oi'](this["content"]["children"][H]["children"][0x0]),Z=this['pi']["getItem"](this,d,this['Si']),this["constChildList"][this["content"]["children"][H]["slotID"]]=Z,this["constChildList"][this["content"]["children"][H]["slotID"]]["cellIndex"]=x,Z["parent"]=this["content"]["children"][H],this["speed"]=0xa,this["currIndex"]=0x0,this["reloadCells"]=!0x0,this['Mi'](this["currIndex"]);
            else{
              for(R=b,G=this["content"]["children"]["length"]-0x1;
              G>=0x0;
              G--)0x2===G?(this["content"]["children"][G]["zIndex"]=0x0,this['Oi'](this["content"]["children"][G]["children"][0x0]),Z=this['pi']["getItem"](this,R,this['Si']),this["constChildList"][this["content"]["children"][G]["slotID"]]=Z,this["constChildList"][this["content"]["children"][G]["slotID"]]["cellIndex"]=R,Z["parent"]=this["content"]["children"][G]):this["content"]["children"][G]["zIndex"]=0x1===G?0x2:0x1;
              this["currIndex"]=0x2,this["changeIndexTo"]=0x0,this["changeContentPos"]=!0x0;
            }
          }
          else{
            this['YC']=M,this['JC']=w,this['QC']=Q,this['ZC']=S,this['XC']=f;
          }
        }
        return o["prototype"]["getFromController"]=function(){
          return this['YC'];
        }
        ,o["prototype"]["getToController"]=function(){
          return this['JC'];
        }
        ,o["prototype"]["getFromView"]=function(){
          return this['QC'];
        }
        ,o["prototype"]["getToView"]=function(){
          return this['ZC'];
        }
        ,o["prototype"]["getContainer"]=function(){
          var v7Q=v7s;
          if("xAwrS"!=="xAwrS"){
            return this['kg']===K["AUTOSPIN"];
          }
          else{
            return this['XC'];
          }
        }
        ,o;
      }
      else{
        var M=this['ie'];
        M&&this["dataSource"]["updateTransactionInfo"](M);
      }
    }
    ());
    V["TransitionContext"]=A,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["TransitionContext"]=module.exports;
}).call(this);
