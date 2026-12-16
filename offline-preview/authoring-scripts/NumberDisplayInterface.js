// Restored from the original Cocos module factory: NumberDisplayInterface
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var cq=lf;
  if(!cc["_RF"]["push"](l,"6e9deOwoQZHDb/Mv4FAbr3R","NumberDisplayInterface")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./Utils"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(f){
      var ch=cq;
      function I(){
        var cW=m;
        var G=null!==f&&f["apply"](this,arguments)||this;
        return G["numberContainer"]=void 0x0,G["maxContainerSize"]=0x476,G["enableComma"]=!0x0,G["enableDecimal"]=!0x0,G["enableShortenNumber"]=!0x1,G;
      }
      var R={
      }
      ;
      R["tooltip"]='';
      var Z={
      }
      ;
      Z["tooltip"]='';
      var H={
      }
      ;
      H["tooltip"]='';
      return __extends(I,f),I["prototype"]["numberWithComma"]=function(G){
        var cF=ch;
        if("eGruX"!=="eGruX"){
          return this['yf']>0x0?(this['yf']-this['gf'])/0x3e8%this['Sf']:(R["now"]()-this['gf'])/0x3e8%this['Sf'];
        }
        else{
          var O=A["getDefaultCurrencyFormat"]()["groupSeparator"];
          return G["toString"]()["replace"](/\B(?=(\d{3})+(?!\d))/g,O);
        }
      }
      ,I["prototype"]["setResizeAnimation"]=function(G){
        this['Gd']=G;
      }
      ,I["prototype"]["displayNumber"]=function(G,O){
        var cb=ch;
        throw void 0x0===O&&(O=!0x0),Error("NumberDisplayInterface: method must be overriden");
      }
      ,I["prototype"]["clear"]=function(){
        var cJ=ch;
        throw Error("NumberDisplayInterface: method must be overriden");
      }
      ,I["prototype"]["resizeNumberIfNeeded"]=function(){
        var ce=ch;
        throw Error("NumberDisplayInterface: method must be overriden");
      }
      ,__decorate([Q(cc["Node"])],I["prototype"],"numberContainer",void 0x0),__decorate([Q(cc["Float"])],I["prototype"],"maxContainerSize",void 0x0),__decorate([Q(R)],I["prototype"],"enableComma",void 0x0),__decorate([Q(Z)],I["prototype"],"enableDecimal",void 0x0),__decorate([Q(H)],I["prototype"],"enableShortenNumber",void 0x0),__decorate([w],I);
    }
    (cc["Component"]);
    V["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["NumberDisplayInterface"]=module.exports;
}).call(this);
