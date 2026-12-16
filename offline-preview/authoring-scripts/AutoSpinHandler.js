// Restored from the original Cocos module factory: AutoSpinHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var AR=lf;
  if(!cc["_RF"]["push"](l,"6a62eVFmd1Ng5ghvfVXBlUq","AutoSpinHandler")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["exitAutoSpin"]=V["decrementAutoSpinCount"]=V["resetAutoSpinCount"]=V["startAutoSpin"]=V["getAutoSpinCount"]=V["shouldAutoSpin"]=void 0x0;
    var A=require("./GameEventHandler"),M=-0x1;
    V["shouldAutoSpin"]=function(){
      var AZ=AR;
      if("NbRAO"!=="NbRAO"){
        if(X["setAnchorPoint"](0.5,A["anchorY"]),w['x']=0x0,!this['Er'])return;
        M["deferCallback"](!0x0)(this["playScheduleRandomSpriteTipsOverride"]["bind"](this));
      }
      else{
        return M>0x0;
      }
    }
    ,V["getAutoSpinCount"]=function(){
      var AH=AR;
      if("OGsMQ"!=="GDCtE"){
        return M;
      }
      else{
        if(!this['Bo']){
          if(this["pauseUpdate"]){
            if(this["vertical"]){
              var Q=this["beginPullPos"]['y']-this['zi']["getScrollY"]();
              this['ho']&&0x1===this["pullDir"]?(Q>0x0&&(Q=0x0),this['ho'](V["abs"](Q))):this['uo']&&0x2===this["pullDir"]&&(Q<0x0&&(Q=0x0),this['uo'](Q));
            }
            else Q=this["beginPullPos"]['x']-this['zi']["getScrollY"](),this['co']&&0x1===this["pullDir"]?(Q>0x0&&(Q=0x0),this['co'](M["abs"](Q))):this['no']&&0x2===this["pullDir"]&&(Q<0x0&&(Q=0x0),this['no'](Q));
            this["pullDir"]=null;
          }
          this["snapPause"]=!0x1,this["requestSnap"]=!0x0,this["autoSnap"]&&this['xo'](),this['zi']=void 0x0;
        }
      }
    }
    ,V["startAutoSpin"]=function(Q,S,f){
      var AG=AR;
      M=Q,S["enterAutoSpinMode"](Q,f),A["emitAutoplayStarted"](function(){
        w(S);
      }
      );
    }
    ,V["resetAutoSpinCount"]=function(){
      var AO=AR;
      if("GNMMa"!=="GNMMa"){
        var Q=l["payload"];
        V['Yp'](Q["data"]);
      }
      else{
        M=-0x1;
      }
    }
    ,V["decrementAutoSpinCount"]=function(Q){
      var AC=AR;
      M-=0x1,Q["updateAutoSpinCount"](M);
    }
    ,V["exitAutoSpin"]=function(Q){
      var AY=AR;
      w(Q),A["emitAutoplayStopped"]();
    }
    ,cc["_RF"]["pop"]();
  }
  function w(Q){
    var Ap=AR;
    M=-0x1,Q["exitAutoSpinMode"]();
  }

window.__FD_MODULES["AutoSpinHandler"]=module.exports;
}).call(this);
