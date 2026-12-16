// Restored from the original Cocos module factory: NoSoundAdapter
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var bW=lf;
  if(!cc["_RF"]["push"](l,"d85610Qhw9DzLM9jdvZsDKB","NoSoundAdapter")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./Utils"),M=require("./AudioAdapter"),w={
      'load':function(I,R){
        var bh=bW;
        if("nByhw"!=="tfWTL"){
          setTimeout(R,0x0);
        }
        else{
          var Z=null!==l&&V["apply"](this,arguments)||this;
          return Z['vi']={
          }
          ,Z['_i']={
          }
          ,Z['pi']=void 0x0,Z;
        }
      }
      ,'unload':function(){
      }
    }
    ,Q=0x2,S=function(I){
      var bF=bW;
      if("ncGDN"!=="ncGDN"){
        var R=this["spinButtonController"];
        R["isAutoSpin"]()||V["featureConfig"]["fastStopFeature"]&&!X["settingMenuHelper"]["turboSpinOn"]?this["enableSpinAction"]():R["disableButton"](),this["startSlotController"](A);
      }
      else{
        function R(Z){
          var bb=bF;
          var H=I["call"](this)||this;
          return H['bf']=!0x1,H['U']=0x1,H['W']=!0x1,H['k']=0x1,H['Sf']=Q,H['gf']=0x0,H['yf']=0x0,H['Cf']=H['Cf']["bind"](H),H['Mf']=H['Mf']["bind"](H),H["reset"](Z),H;
        }
        return __extends(R,I),R["prototype"]["reset"]=function(Z){
          var bJ=bF;
          if(this['gf']=0x0,this['yf']=0x0,void 0x0!==Z){
            var H=Z["loop"],G=Z["volume"],O=Z["muted"],C=Z["rate"],Y=Z["duration"];
            "boolean"==typeof H&&(this['W']=H),"number"==typeof G&&G>=0x0&&G<=0x1&&(this['U']=G),"boolean"==typeof O&&(this['bf']=O),"number"==typeof C&&C>0x0&&(this['k']=C),"number"==typeof Y&&Y>0x0&&(this['Sf']=Y);
          }
        }
        ,R["prototype"]["destroy"]=function(){
          var bc=bF;
          this["reset"](),this["removeAll"]();
        }
        ,Object["defineProperty"](R["prototype"],"instantVolume",{
          'get':function(){
            var be=bF;
            if("WRXHc"==="WRXHc"){
              return this['U'];
            }
            else{
              this["leftSpecialInfoLayout"]["horizontalDirection"]=K?cc["Layout"]["HorizontalDirection"]["LEFT_TO_RIGHT"]:cc["Layout"]["HorizontalDirection"]["RIGHT_TO_LEFT"];
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](R["prototype"],"volume",{
          'get':function(){
            return this['U'];
          }
          ,'set':function(Z){
            this['U']=Z,this['If'](void 0x0);
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](R["prototype"],"loop",{
          'get':function(){
            return this['W'];
          }
          ,'set':function(Z){
            Z!==this['W']&&(this['W']=Z,Z?this['Of'](void 0x0):this['Af']());
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](R["prototype"],"paused",{
          'get':function(){
            return this['gf']>0x0&&this['yf']>0x0;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](R["prototype"],"playing",{
          'get':function(){
            var bE=bF;
            if("ADNMG"==="ADNMG"){
              return this['gf']>0x0&&0x0===this['yf'];
            }
            else{
              var Z=Q['N'][S];
              Z["off"](f["WebAudioEvent"]["FADED"]),Z["once"](M["WebAudioEvent"]["FADED"],function(){
                var bU=bE;
                Z['q'](Y["AUDIO_ADAPTER_EVENT"]["FADED"],+p);
              }
              ),Z["fade"](H,G,O);
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](R["prototype"],"stopped",{
          'get':function(){
            var bz=bF;
            if("RiYIw"==="euJdc"){
              var Z=w(M[0x0]),H=this['Md'](Z,V);
              return "number"==typeof w?H:Q["replace"](S[0x0],H);
            }
            else{
              return 0x0===this['gf']&&0x0===this['yf'];
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](R["prototype"],"rate",{
          'get':function(){
            return this['k'];
          }
          ,'set':function(Z){
            var bB=bF;
            "number"==typeof Z&&Z>0x0&&Z!==this['k']&&(this['k']=Z);
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),R["prototype"]["pause"]=function(){
          var bj=bF;
          this["paused"]||(this['yf']=Date["now"](),this['If'](void 0x0),this['Of'](void 0x0));
        }
        ,R["prototype"]["resume"]=function(){
          var bk=bF;
          this["paused"]&&(this['gf']+=Date["now"]()-this['yf'],this['yf']=0x0,this['W']||this['Af']());
        }
        ,Object["defineProperty"](R["prototype"],"muted",{
          'get':function(){
            return this['bf'];
          }
          ,'set':function(Z){
            this['bf']=Z;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](R["prototype"],"duration",{
          'get':function(){
            return this['Sf'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](R["prototype"],"currentTime",{
          'get':function(){
            var bg=bF;
            return this['yf']>0x0?(this['yf']-this['gf'])/0x3e8%this['Sf']:(Date["now"]()-this['gf'])/0x3e8%this['Sf'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),R["prototype"]["seek"]=function(Z){
          var bT=bF;
          if(this['If'](void 0x0),Z>=this['Sf']&&!this['W'])return this['Of'](void 0x0),this['gf']=0x0,this['yf']=0x0,this['Mf'](),void this["emit"](shell["WebAudioEvent"]["ENDED"]);
          this["paused"]&&this["resume"](),this['gf']=Date["now"]()-0x3e8*Z,this['W']||this['Af'](),this["emit"](shell["WebAudioEvent"]["SEEK"]);
        }
        ,R["prototype"]["play"]=function(Z,H){
          var bu=bF;
          this['gf']=Date["now"](),this['Sf']="number"==typeof H&&H>0x0?H:this['Sf'],this['W']||this['Af']();
        }
        ,R["prototype"]['Cf']=function(){
          var br=bF;
          if("DMUVa"!=="hwpmJ"){
            this['wf']&&(this['If'](void 0x0),this['Mf']()),this['gf']=0x0,this['yf']=0x0,this["emit"](shell["WebAudioEvent"]["ENDED"]);
          }
          else{
            this["graphics"]=this["node"]["addComponent"](cc["Graphics"]),this['Ys'](),this["node"]['on']("size-changed",this['Ys'],this);
          }
        }
        ,R["prototype"]["stop"]=function(){
          var ba=bF;
          this['If'](void 0x0),this['Of'](void 0x0),this['gf']=0x0,this['yf']=0x0,this["emit"](shell["WebAudioEvent"]["STOP"]);
        }
        ,R["prototype"]["fade"]=function(Z,H,G){
          this['U']=H,this['If'](G);
        }
        ,R["prototype"]['Mf']=function(){
          var bP=bF;
          this["emit"](shell["WebAudioEvent"]["FADED"]);
        }
        ,R["prototype"]['Af']=function(){
          var bi=bF;
          var Z=this['Sf']-this["currentTime"];
          Z>=0x0?this['Of'](Z):this['Of'](void 0x0);
        }
        ,R["prototype"]['Of']=function(Z){
          var bL=bF;
          var H=this['Bf'];
          H&&H(),this['Bf']=null==Z?void 0x0:A["delayCallback"](Z)(this['Cf']);
        }
        ,R["prototype"]['If']=function(Z){
          var J0=bF;
          if("tUNSd"==="TIZRm"){
            this["titleLabel"]["node"]["color"]=K;
          }
          else{
            var H=this['wf'];
            H&&H(),this['wf']=null==Z?void 0x0:A["delayCallback"](Z)(this['Mf']);
          }
        }
        ,R;
      }
    }
    (shell["CustomEventTarget"]),f=function(I){
      var J2=bW;
      function R(Z){
        var J1=m;
        if("XlUoo"==="xNtqB"){
          l["stop"](V['id']);
        }
        else{
          var H=this;
          return Z["loader"]=w,(H=I["call"](this,Z)||this)['Hf']=Z["estimatedDuration"]||Q,H;
        }
      }
      return __extends(R,I),R["prototype"]["getDuration"]=function(Z){
        var J3=J2;
        return "number"==typeof Z?I["prototype"]["getDuration"]["call"](this,Z):this['Hf'];
      }
      ,R["prototype"]["getAudioFromPool"]=function(){
        var J4=J2;
        var Z=this["factory"]["get"]();
        var H={
        }
        ;
        H["duration"]=this['Hf'];
        var G={
        }
        ;
        G["duration"]=this['Hf'];
        return Z?(Z["reset"](H),Z):new S(G);
      }
      ,R;
    }
    (M["default"]);
    V["default"]=f,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["NoSoundAdapter"]=module.exports;
}).call(this);
