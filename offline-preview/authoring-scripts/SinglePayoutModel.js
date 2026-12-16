// Restored from the original Cocos module factory: SinglePayoutModel
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var af=lf;
  if(!cc["_RF"]["push"](l,"029b1Bdw8RM4ZEeOX8HEoFh","SinglePayoutModel")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=(function(){
      var an=af;
      if("ZMZFu"==="tABrO"){
        this['xc']=!0x0,this['Wc']=!0x1;
        var o=this['kc'],M=function(){
          var aI=an;
          o["instantStopScroll"]();
          var E=y["gameDataSource"]["transactionModel"]["multiplierTrain"];
          d["reloadData"](E),x['qc']&&q['qc'](W["slotHelper"]["slotItemHandler"]["getSlotItems"]());
        }
        ;
        if(o["getSlotState"]()===H["SlotState"]["START"]){
          var w,Q=(y["now"]()-this['jc'])/0x3e8;
          if(w=d["settingMenuHelper"]["turboSpinOn"]||this['xc']?x["TURBO_SPIN_TIME"]-Q:q["FAST_STOP_DELAY"]-Q)return void W["delayCallback"](w)(M);
        }
        o["getSlotState"]()!==N["SlotState"]["IDLE"]&&M();
      }
      else{
        function o(){
          var aR=an;
          if("moaoX"!=="moaoX"){
            var M=V["floor"](X/A*0x64);
            this['yt']["displayNumber"](M);
          }
          else{
            this['Vm']=[];
          }
        }
        return Object["defineProperty"](o["prototype"],"reelData",{
          'get':function(){
            return this['Vm'];
          }
          ,'set':function(M){
            this['Vm']=M;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](o["prototype"],"payoutData",{
          'get':function(){
            return this['zm'];
          }
          ,'set':function(M){
            this['zm']=M;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](o["prototype"],"extendSymbolData",{
          'get':function(){
            var aZ=an;
            if("RXRhM"==="RXRhM"){
              return this['qm'];
            }
            else{
              V["node"]["opacity"]=0x0,X["stop"](),A["setCurrentTime"](0x0);
            }
          }
          ,'set':function(M){
            this['qm']=M;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](o["prototype"],"extendBlockData",{
          'get':function(){
            return this['Km'];
          }
          ,'set':function(M){
            this['Km']=M;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](o["prototype"],"positionArray",{
          'get':function(){
            return this['Ym'];
          }
          ,'set':function(M){
            var aH=an;
            if("kJERn"!=="kJERn"){
              var w=Q?S['sr']:f['ir'];
              n["infoboardMessageController"]["setSprites"](w),I&&(R["infoboardMessageController"]["sprite"]["spriteFrame"]=void 0x0),Z["infoboardMessageController"]["playScheduleRandomSpriteTips"](),H["infoboardMessageController"]["showInfoboardMessage"](),G['Ds']=O["SHOWING_MESSAGE"];
            }
            else{
              this['Ym']=M;
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](o["prototype"],"additionalData",{
          'get':function(){
            return this['Jm'];
          }
          ,'set':function(M){
            this['Jm']=M;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),o;
      }
    }
    ());
    V["default"]=A,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SinglePayoutModel"]=module.exports;
}).call(this);
