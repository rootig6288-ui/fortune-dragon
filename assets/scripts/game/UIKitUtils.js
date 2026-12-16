// Restored from the original Cocos module factory: UIKitUtils
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v8Y=lf;
  function X(){
    var v8C=m;
    return cc["sys"]['os']===cc["sys"]["OS_IOS"];
  }
  var A={
  }
  ;
  A["value"]=!0x0;
  cc["_RF"]["push"](l,"b3045XdzRhDNrJLCqWLZ6eT","UIKitUtils")||(Object["defineProperty"](V,"__esModule",A),V["isNotBrowserMode"]=V["deviceHasNotch"]=V["isIphoneX"]=V["isIphone"]=void 0x0,V["isIphone"]=X,V["isIphoneX"]=function(){
    var v8p=v8Y;
    var o=cc["view"]["getFrameSize"]();
    return X()&&(0x32c===o["width"]&&0x177===o["height"]||0x177===o["width"]&&0x32c===o["height"]);
  }
  ,V["deviceHasNotch"]=function(){
    var v8N=v8Y;
    return shell["environment"]["hasNotch"]();
  }
  ,V["isNotBrowserMode"]=function(){
    var v8y=v8Y;
    return window["navigator"]["standalone"]||"app"===shell["getEnvironment"]();
  }
  ,cc["_RF"]["pop"]());

window.__FD_MODULES["UIKitUtils"]=module.exports;
}).call(this);
