// Restored from the original Cocos module factory: WinLinesModel
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var vvB=lf;
  if(!cc["_RF"]["push"](l,"24a5eWztK9Pkb2VKy4b0JAV","WinLinesModel")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["WinLinesModel"]=void 0x0;
    var A=(function(){
      var vvj=vvB;
      if("hlaKq"==="rwhsG"){
        this["removeExternalContents"](),this["symbolImage"]["spriteFrame"]=void 0x0,this["symbolImage"]["node"]["opacity"]=0xff,this["visible"]=!0x0,this["node"]["scale"]=0x1,this["symbolContentNode"]["opacity"]=0xff,K["prototype"]["reuse"]["call"](this);
      }
      else{
        function o(M){
          var vvk=vvj;
          M&&(this['in']=JSON["parse"](JSON["stringify"](M)),this['DM']=Object["keys"](this['in']));
        }
        return o["prototype"]["getWinLinesByPosition"]=function(M){
          return this['in'][M];
        }
        ,Object["defineProperty"](o["prototype"],"winPositions",{
          'get':function(){
            return this['DM'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](o["prototype"],"rawData",{
          'get':function(){
            var vvg=vvj;
            return JSON["parse"](JSON["stringify"](this['in']));
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),o;
      }
    }
    ());
    V["WinLinesModel"]=A,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["WinLinesModel"]=module.exports;
}).call(this);
