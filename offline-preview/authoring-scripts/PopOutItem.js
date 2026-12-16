// Restored from the original Cocos module factory: PopOutItem
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var U1=lf;
  if(!cc["_RF"]["push"](l,"5beaedmutZIkKPi8z2EJ82d","PopOutItem")){
    if("FOeob"==="UvGkK"){
      var Q=q["SLOT_SIZE"]["column"]-(W+0x1),S=function(){
        v5&&v6();
      }
      ;
      if(b)J&&c(),A['vd']=E["sequenceCallback"](U["delayCallback"](z['qf']),B(j["SLOT_SIZE"]["column"]-Q))(k['ld']["bind"](g,T,Q));
      else{
        for(var f=[];
        Q>0x0;
        ){
          var I=vV['qf']+vX["LONG_SPIN_REEL_STOP_DELAY"];
          f["push"](vA["delayCallback"](I)),f["push"](vo(vM["SLOT_SIZE"]["column"]-Q)),vs['vd']=vw["sequenceCallback"](vQ["delayCallback"](0.25))(S),Q--;
        }
        vm['vd']=vl["sequenceCallback"]["apply"](void 0x0,__spread(f))(S);
      }
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=cc["_decorator"],M=A["ccclass"],w=(A["property"],function(Q){
        var U3=U1;
        function S(){
          var U2=m;
          if("kYUkJ"==="kYUkJ"){
            return null!==Q&&Q["apply"](this,arguments)||this;
          }
          else{
            V['mv']&&w['mv'](),Q['mv']=void 0x0;
            var f=S["wildSpine"]["setAnimation"](0x0,f["SPINE_ANIME"]["WIN_IDLE"],!0x0);
            M['Sv']=I["delayCallback"](0x3*f["animation"]["duration"])(R);
          }
        }
        return __extends(S,Q),S["prototype"]["show"]=function(f,I,R,Z,H,G,O,C,Y){
          var U4=U3;
          this["showItem"](f,I,R,Z,H,G,O,C,Y);
        }
        ,S["prototype"]["hide"]=function(){
          var U5=U3;
          if("cRTRi"==="cRTRi"){
            this["hideItem"]();
          }
          else{
            void 0x0===l&&(V=!0x1),this['Sp']["emit"]("History.QuickVerify"),this['Cb']();
          }
        }
        ,S["prototype"]["showItem"]=function(f,I,R,Z,H){
          var U6=U3;
          this["setPayoutValue"](Z,I),this["node"]["active"]=!0x0,this["node"]["setPosition"](H),f&&f();
        }
        ,S["prototype"]["hideItem"]=function(){
          var U7=U3;
          if("AEbzq"==="Jsdlp"){
            var f=this["generalControllers"],I=f["slotController"],R=f["symbolPayoutController"],Z=this["dataSource"]["transactionModel"],H=Z["reels"],G=Z["multiplierTrain"];
            I["setReelData"](H,G),R["setReelData"](H);
          }
          else{
            this["node"]["active"]=!0x1;
          }
        }
        ,S["prototype"]["destroy"]=function(){
          var U8=U3;
          if("ygInT"!=="UJLNz"){
            this["node"]["destroy"](),Q.prototype.destroy.call(this);
          }
          else{
            var f={
            }
            ;
            f["error"]=V;
            l=f;
          }
        }
        ,S["prototype"]["setPayoutValue"]=function(f,I){
          var U9=U3;
          var R=I[f];
          Object["keys"](R)["reverse"]();
        }
        ,S["prototype"]["setCancelCallback"]=function(f){
          var Uv=U3;
          if("cTGuW"!=="cTGuW"){
            this["removeExternalContents"](),this["symbolImage"]["spriteFrame"]=void 0x0,this["symbolImage"]["node"]["opacity"]=0xff,this["visible"]=!0x0,this['Ze']=void 0x0,this["offPositionChangedEvent"](),this["symbolSpine"]["clearTracks"](),this["symbolSpine"]["skeletonData"]=void 0x0,this["symbolSpine"]["node"]["opacity"]=0xff,this["symbolSpine"]["node"]["active"]=!0x1,this["shadowSpine"]["clearTracks"](),this["shadowSpine"]["skeletonData"]=void 0x0,this["shadowSpine"]["node"]["opacity"]=0xff,this["shadowSpine"]["node"]["active"]=!0x1,this["node"]["scale"]=0x1,this["symbolContentNode"]["opacity"]=0xff,K["prototype"]["unuse"]["call"](this);
          }
          else{
            this['Gv']=f;
          }
        }
        ,S["prototype"]["cancalCallback"]=function(){
          this['Gv']&&this['Gv']();
        }
        ,__decorate([M],S);
      }
      (cc["Component"]));
      V["default"]=w,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["PopOutItem"]=module.exports;
}).call(this);
