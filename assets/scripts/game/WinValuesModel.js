// Restored from the original Cocos module factory: WinValuesModel
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var vKf=lf;
  if(!cc["_RF"]["push"](l,"501f6RTfh9LVInQJ/Y+n54G","WinValuesModel")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["WinValuesModel"]=void 0x0;
    var A=(function(){
      var vKI=vKf;
      function o(M){
        var vKn=m;
        M&&(this['in']=JSON["parse"](JSON["stringify"](M)),this['eI']=Object["keys"](this['in']));
      }
      return o["prototype"]["getWinValueByPosition"]=function(M){
        return this['in'][M];
      }
      ,Object["defineProperty"](o["prototype"],"winValuePositions",{
        'get':function(){
          var vKR=vKI;
          if("EqDUG"!=="EqDUG"){
            K();
          }
          else{
            return this['eI'];
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](o["prototype"],"rawData",{
        'get':function(){
          var vKZ=vKI;
          return JSON["parse"](JSON["stringify"](this['in']));
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),o;
    }
    ());
    V["WinValuesModel"]=A,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["WinValuesModel"]=module.exports;
}).call(this);
