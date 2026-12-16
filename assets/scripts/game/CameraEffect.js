// Restored from the original Cocos module factory: CameraEffect
(function(){
var X=require;
var A=module;
var M=exports;

  'use strict';
  var S8=lf;
  if(!cc["_RF"]["push"](A,"8acae+NoYVP+Iin0ypBHDZA","CameraEffect")){
    var w={
    }
    ;
    w["value"]=!0x0;
    Object["defineProperty"](M,"__esModule",w),M["cameraEffect"]=void 0x0;
    var Q={
    }
    ;
    Q["zoomRatio"]=1.05;
    Q["easing"]="cubicOut";
    var S={
    }
    ;
    S["duration"]=0.5;
    S["zoomRatio"]=0x1;
    S["easing"]="cubicOut";
    var f={
    }
    ;
    f["speed"]=0x32;
    f["xRange"]=0x4;
    var I=require("./ShakeEffect"),R=Q,Z=S,H=f,G=new(function(){
      var S9=S8;
      if("gtsUE"!=="RIwbd"){
        function O(){
          var Sv=S9;
          if("akYzD"!=="akYzD"){
            Z["mainAvatarSpine"]["setCompleteListener"](M["emptyFunc"]),M["mainAvatarSpine"]["setAnimation"](0x0,w["MAIN_SPINE_ANIM"]["TEASE_SUCCESS_LOOP"],!0x0),Q&&S();
          }
          else{
            this['Ms']=new I["ShakeEffect"](),this['Is']=!0x1,this['Os']=H,this['As']=void 0x0,this['ws']=void 0x0;
          }
        }
        return O["prototype"]["shakeOnce"]=function(C,Y){
          var SK=S9;
          if("TZeiM"!=="KcxxQ"){
            void 0x0===C&&(C=0.2),this['Bs'](C,Y);
          }
          else{
            var p=[];
            this["reels"]["forEach"](function(N,y){
              var SD=SK;
              N===p["SLOT_INDEX"]["WILD"]&&p["push"](y);
            }
            ),this['gn']=p;
          }
        }
        ,O["prototype"]["shake"]=function(){
          this['Bs']();
        }
        ,O["prototype"]["stopShake"]=function(){
          var Sm=S9;
          this['Is']&&this['Ms']["stop"]();
        }
        ,O["prototype"]["setShakeConfig"]=function(C){
          var Sl=S9;
          this['Os']=C,this['Is']&&this['Ms']["setConfig"](C);
        }
        ,O["prototype"]["zoomIn"]=function(C,Y){
          var SV=S9;
          var p={
          }
          ;
          p["duration"]=C;
          var N=__assign(__assign({
          }
          ,R),p);
          this['Hs'](N,Y);
        }
        ,O["prototype"]["zoomOut"]=function(C){
          this['Hs'](Z,C);
        }
        ,O["prototype"]["zoomTo"]=function(C,Y){
          var SX=S9;
          if("bKLbH"==="OOYhN"){
            void 0x0===f&&(X=!0x0),A?this["reloadItemsToIndex"](0x0):this["reloadItemsToIndex"](this["getBottomSlotIndex"]());
          }
          else{
            this['Hs'](C,Y);
          }
        }
        ,O["prototype"]["skipZoom"]=function(){
          var SA=S9;
          var C=cc["Camera"]["main"];
          cc["Tween"]["stopAllByTarget"](C);
          var Y=this['ws'];
          Y&&(this['ws']=void 0x0,C["zoomRatio"]=Y);
          var p=this['As'];
          this['As']=void 0x0,p&&p();
        }
        ,O["prototype"]["stopZoom"]=function(){
          var So=S9;
          var C=cc["Camera"]["main"];
          cc["Tween"]["stopAllByTarget"](C),C["zoomRatio"]=Z["zoomRatio"],this['ws']=void 0x0,this['As']=void 0x0;
        }
        ,O["prototype"]['Bs']=function(C,Y){
          var SM=S9;
          if(!this['Is']){
            this['Is']=!0x0;
            var p=cc["Camera"]["main"],N=this['Os'];
            this['Ms']["setup"](p["node"],N);
          }
          this['Ms']["play"](C,Y);
        }
        ,O["prototype"]['Hs']=function(C,Y){
          var Ss=S9;
          var p=this,N=cc["Camera"]["main"];
          cc["Tween"]["stopAllByTarget"](N);
          var y=C["duration"],d=C["zoomRatio"],x=C["easing"];
          var q={
          }
          ;
          q["easing"]=x;
          this['As']=Y||void 0x0,this['ws']=d,cc["tween"](N)['to'](y,{
            'zoomRatio':d}
          ,q)["call"](function(){
            var W=p['As'];
            p['As']=void 0x0,W&&W();
          }
          )["start"]();
        }
        ,O;
      }
      else{
        return(0x0,f["getRandomFromRange"])(X,A);
      }
    }
    ())();
    M["cameraEffect"]=G,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["CameraEffect"]=module.exports;
}).call(this);
