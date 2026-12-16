// Restored from the original Cocos module factory: GamePreference
(function(){
var v=require;
var K=module;
var l=exports;

  'use strict';
  var OV=lf;
  if(!cc["_RF"]["push"](K,"20ce80np/1My5G96NHMYHpu","GamePreference")){
    if("YLIzN"!=="YLIzN"){
      w["buttonShowEffect"](function(){
        var OX=OV;
        G["collectButtonShown"](),O["spaceBarInterrupter"]&&C["spaceBarInterrupter"]["subscribeEventInterrupter"]("total_win_collect",Y["node"],p["onClickCollect"]["bind"](N)),y&&d();
      }
      );
    }
    else{
      l["__esModule"]=!0x0,l["globalPreference"]=l["gamePreference"]=void 0x0;
      var V=require("./Preference"),X=require("./RtConfig"),A=(0x0,V["getPreference"])(X["cs_Config"]["bundleId"]);
      l["gamePreference"]=A;
      var M=(0x0,V["getPreference"])(X["cs_Config"]["globalDomain"]);
      l["globalPreference"]=M,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["GamePreference"]=module.exports;
}).call(this);
