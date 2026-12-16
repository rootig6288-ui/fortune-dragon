// Restored from the original Cocos module factory: SlotStateMachine
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v1m=lf;
  if(!cc["_RF"]["push"](l,"f1d53JqS5hGVbtNCz0JAnwN","SlotStateMachine")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["StopStyle"]=V["SlotStates"]=void 0x0;
    var A,M,w=require("./Utils");
    (function(S){
      var v1l=v1m;
      S[S["SPINNING"]=0x0]="SPINNING",S[S["STOPPING"]=0x1]="STOPPING",S[S["STOPPED"]=0x2]="STOPPED";
    }
    (A=V["SlotStates"]||(V["SlotStates"]={
    }
    )),function(S){
      var v1V=v1m;
      S[S["NORMAL"]=0x0]="NORMAL",S[S["FAST"]=0x1]="FAST";
    }
    (M=V["StopStyle"]||(V["StopStyle"]={
    }
    )));
    var Q=(function(){
      var v1A=v1m;
      function S(){
        var v1X=m;
        this['P']=A["STOPPED"],this['$S']=M["NORMAL"],this['ig']=!0x1,this['sg']=!0x1,this['eg']=void 0x0,this['ng']=void 0x0;
      }
      return S["prototype"]["getState"]=function(){
        return this['P'];
      }
      ,S["prototype"]["getStopStyle"]=function(){
        var v1o=v1A;
        if("DbiMk"!=="DbiMk"){
          this["infobarEffectAnim"]["stop"](),this["infobarEffectAnim"]["setCurrentTime"](0x0);
          for(var f=0x0;
          f<this["stayParticleAnim"]["length"];
          f++)this["stayParticleAnim"][f]["node"]["stopAllActions"](),this["stayParticleAnim"][f]["stop"](),this["stayParticleAnim"][f]["setCurrentTime"](0x0),this["stayParticleAnim"][f]["node"]["opacity"]=0x0;
          this["multiplierGlowNode"]["opacity"]=0x0,this["cleanupStayEffect"](),this['Ml']=0x0,this["multiplierMask"]["node"]["opacity"]=0xff;
        }
        else{
          return this['$S'];
        }
      }
      ,S["prototype"]["spin"]=function(f,I){
        var v1M=v1A;
        if("dcUet"==="dcUet"){
          this['P']===A["STOPPED"]&&(this['P']=A["SPINNING"],w["delayCallback"](f)(this['og']["bind"](this)),this['eg']=w["delayCallback"](I)(this['cg']["bind"](this)));
        }
        else{
          var R=this,Z=this["slotItems"],H=this["symbolSize"];
          Z["length"]&&(Z["forEach"](function(Y){
            var v1s=v1M;
            return R["releaseItem"](R,Y);
          }
          ),Z["length"]=0x0);
          var G=Z[0x0]=this["getItem"](this,l),O=G["positionIndex"],C=G["node"];
          C["parent"]=this["holder"],C['y']=((G["symbolRow"]-this["functionalRow"])/0x2+O)*H["height"],C['x']=(G["symbolColumn"]-0x1)/0x2*H["width"]+this["offsetX"],this["bottomIndex"]=O,this["topIndex"]=O+G["symbolRow"]-0x1,this["accumulatedPositionY"]=-V*H["height"],this["reviseVisibleItem"]();
        }
      }
      ,S["prototype"]["markFastStop"]=function(){
        var v1w=v1A;
        if("KMcJp"!=="KMcJp"){
          var I={
          }
          ;
          for(var R in w)M["hasOwnProperty"](R)?I[I[R]]=w[R]:I[R]=Q[R];
          return S,I;
        }
        else{
          this['P']===A["SPINNING"]&&(this['$S']=M["FAST"]);
        }
      }
      ,S["prototype"]["unmarkFastStop"]=function(){
        var v1Q=v1A;
        this['$S']===M["FAST"]&&this['P']===A["SPINNING"]&&(this['$S']=M["NORMAL"]);
      }
      ,S["prototype"]["fastStop"]=function(f){
        var v1S=v1A;
        this['P']!==A["SPINNING"]&&this['P']!==A["STOPPING"]||(this['$S']=M["FAST"],this['P']=A["STOPPING"],this['ng']=f,this['ig']&&this['rg']());
      }
      ,S["prototype"]["stop"]=function(f){
        var v1f=v1A;
        if(this['P']===A["SPINNING"]){
          if(this['$S']===M["FAST"])return;
          this['P']=A["STOPPING"],this['ng']=f,this['sg']&&this['hg']();
        }
      }
      ,S["prototype"]["stopped"]=function(){
        var v1n=v1A;
        this['P']=A["STOPPED"],this['Kr']();
      }
      ,S["prototype"]['og']=function(){
        var v1I=v1A;
        this['ig']=!0x0,this['P']===A["STOPPING"]&&this['$S']===M["FAST"]&&this['rg']();
      }
      ,S["prototype"]['cg']=function(){
        var v1R=v1A;
        if("jumEM"!=="jumEM"){
          var f=this['Wr']-l/V;
          this["winDisplayNode"]["scale"]=f;
        }
        else{
          this['sg']=!0x0,this['P']===A["STOPPING"]&&this['$S']===M["NORMAL"]&&this['hg']();
        }
      }
      ,S["prototype"]['rg']=function(){
        var f=this['eg'];
        this['eg']=void 0x0,f&&f(),this['hg']();
      }
      ,S["prototype"]['hg']=function(){
        var f=this['ng'];
        this['ng']=void 0x0,f&&f();
      }
      ,S["prototype"]['Kr']=function(){
        var v1Z=v1A;
        if("TfHNO"==="TfHNO"){
          this['$S']=M["NORMAL"],this['ig']=!0x1,this['sg']=!0x1,this['ng']=void 0x0,this['eg']=void 0x0;
        }
        else{
          this["setButtonLock"](w,Q),S?this['ep'][f]?this['ep'][M]["isInteractable"](!I):this['sp'][R]["isInteractable"]=!Z:this["setButtonInteractable"](H);
        }
      }
      ,S;
    }
    ());
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotStateMachine"]=module.exports;
}).call(this);
