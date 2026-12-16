// Restored from the original Cocos module factory: GSlotItemPool
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var ZZ=lf;
  if(!cc["_RF"]["push"](l,"c3945B52WRGyaBU+4WagykF","GSlotItemPool")){
    if("yuLIY"!=="cqHgJ"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./NodePoolHandler"),M=require("./SlotItemPool"),w=require("./SlotProperties"),Q=require("./SpineConfigHandler"),S=function(f){
        var ZH=ZZ;
        if("wmdwZ"!=="uKhHr"){
          function I(){
            var ZG=ZH;
            var R=null!==f&&f["apply"](this,arguments)||this;
            return R["slotItemNodeName"]="slotItem",R["slotItemScript"]="GSlotItem",R['Fe']=!0x1,R;
          }
          return __extends(I,f),I["prototype"]["init"]=function(R){
            var ZO=ZH;
            if("Rdzrs"==="mCkaI"){
              var G={
              }
              ;
              G["distanceTravel"]=0x172;
              G["speedUpDistnace"]=0x10e;
              G["bwState"]=V["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"];
              var O=this,C=G;
              this['fi']["resetSystem"](),(function(){
                var ZC=ZO;
                var Y={
                }
                ;
                Y["opacity"]=0xff;
                for(var p=cc["tween"]()['to'](0.3,Y),N=0x0;
                N<O["bigCircleRaysAnim"]["length"];
                N++)O["bigCircleRaysAnim"][N]["play"](),p["clone"](O["bigCircleRaysAnim"][N]["node"])["start"]();
              }
              ()),(function(){
                var ZY=ZO;
                for(var q=0x0,W=0x0;
                W<O["config"]["MEGA_WIN_ROLL_DURATION"]["length"];
                W++)q+=O["config"]["MEGA_WIN_ROLL_DURATION"][W];
                var h={
                }
                ;
                h["scale"]=0x1;
                var F={
                }
                ;
                F["scale"]=0x1;
                var b={
                }
                ;
                b["easing"]=C["TweenEasingTypes"]["cubicOut"];
                var J={
                }
                ;
                J["scale"]=0x1;
                var E={
                }
                ;
                E["easing"]=O["TweenEasingTypes"]["cubicOut"];
                O["mwCoin"]&&O["mwMoney"]&&(cc["tween"](O["mwCoin"])['to'](0.4,h)['to'](q+0x2,{
                  'scale':O["MONEY_COIN_RAY_SCALE"]}
                ,{
                  'easing':O["TweenEasingTypes"]["cubicOut"]}
                )["start"](),cc["tween"](O["mwMoney"])['to'](0.4,F)['to'](q+0x5,{
                  'scale':O["MONEY_COIN_RAY_SCALE"]}
                ,b)["start"]()),O["moneyRays"]["length"]>0x0&&cc["tween"](O["moneyRays"][G["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]])['to'](0.4,J)['to'](q+0x2,{
                  'scale':O["MONEY_COIN_RAY_SCALE"]}
                ,E)["start"]();
              }
              ()),this['ue'](),this['le'](M["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]),this['fe'](C),this['de'](I["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]),this['ve'](R["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]);
            }
            else{
              this["slotItemConstructor"]=R["slotItem"],this["normalSpriteFrames"]=R["normalSpriteFrame"],this["blurSpriteFrames"]=R["blurSpriteFrame"]?R["blurSpriteFrame"]:R["normalSpriteFrame"],this["normalScale"]=void 0x0===R["normalScale"]?0x1:R["normalScale"],this["blurScale"]=void 0x0===R["blurScale"]?0x1:R["blurScale"],this["getSymbolZOrder"]=R["getSymbolZOrder"]?R["getSymbolZOrder"]:0x0,this['Fe']=R["isHorizontal"];
            }
          }
          ,I["prototype"]["setIsFreeSpin"]=function(R){
            var Zp=ZH;
            if("DcRkE"!=="DcRkE"){
              var Z={
              }
              ;
              Z["width"]=I["SLOT_ITEM_SIZE"]["width"]*R["SLOT_SIZE"]["column"]+0x23;
              Z["height"]=Z["SLOT_ITEM_SIZE"]["height"]*H["SLOT_SIZE"]["row"];
              var H=this["generalControllers"]["symbolPayoutController"],G=Q["gameDataSource"]["transactionModel"]["reels"],O={
                'numberOfColumn':S["SLOT_SIZE"]["column"],'numberOfRow':f["SLOT_SIZE"]["row"],'payoutData':O["PAY_OUT_DATA"],'containerSize':Z}
              ;
              var N={
              }
              ;
              N["height"]=O["containerSize"]["height"]+0x78;
              N["width"]=O["containerSize"]["width"]+0x19;
              H["setReelData"](G),H["setTintConfig"](N),H["init"](O),H["disablePanel"](),G&&O();
            }
            else{
              this["isFreeSpin"]=R;
            }
          }
          ,I["prototype"]["getSlotItem"]=function(R,Z,H){
            var ZN=ZH;
            void 0x0===Z&&(Z=!0x1),void 0x0===H&&(H=void 0x0);
            var G=A["nodePoolHandler"]["dequeueReusableItem"](this["slotItemNodeName"])["getComponent"](this["slotItemScript"]);
            if(R===w["SLOT_INDEX"]["NONE"]){
              if("DhtCy"!=="DhtCy"){
                this["winCashIconNode"]["spriteFrame"]=A["getSpriteFrame"]("win");
                var y=w["getSpriteFrame"]("win_shape");
                y?(this["winCashIconMask"]["node"]["scale"]=0x1,this["winCashIconMask"]["node"]["anchorX"]=0.5,this["winCashIconMask"]["node"]["anchorY"]=0.5):(y=M["getSpriteFrame"]("win_shape_zh"),this["winCashIconMask"]["node"]["scale"]=1.1,this["winCashIconMask"]["node"]["anchorX"]=0.45,this["winCashIconMask"]["node"]["anchorY"]=0.47),this["winCashIconMask"]["spriteFrame"]=y,this['G_']=H["getSpriteFrame"]("bet_options"),this['T_']=w["getSpriteFrame"]("bet_options_grey");
              }
              else{
                var O=G;
                return O["symbolIndex"]=R,O;
              }
            }
            G["init"]({
              'sprite':G["symbolImage"],'normalScale':this["normalScale"],'blurScale':this["blurScale"],'getSymbolZOrder':this["getSymbolZOrder"]}
            ),G["setHorizontal"](this['Fe']);
            var C=R;
            if(this['Fe']){
              if("VJWvA"!=="xUAXk"){
                var Y=0x0;
                switch(R){
                  case w["SLOT_INDEX"]["MULTIPLIER_TWO"]:Y=0x2;
                  break;
                  case w["SLOT_INDEX"]["MULTIPLIER_FIVE"]:Y=0x5;
                  break;
                  case w["SLOT_INDEX"]["MULTIPLIER_TEN"]:Y=0xa;
                }
                G["displayMultiplierItem"](),G["multiplierSetup"](Y,R);
              }
              else{
                this['U']=N,this['If'](V);
              }
            }
            else{
              G["displaySlotItem"](),G["setup"](R,this["normalSpriteFrames"][C],this["blurSpriteFrames"][C],Z,H);
              var p=Q["spineConfigHandler"]["getSymbolSpine"](C),N=Q["spineConfigHandler"]["getShadowSpine"](C);
              G["setupSpine"](p,N);
            }
            return G;
          }
          ,I["prototype"]["releaseSlotItem"]=function(R){
            var Zy=ZH;
            R["symbolIndex"]<0x0?R["node"]["destroy"]():(this['Fe']||(R["callEnqueuePaySelectCallback"](),R["callEnqueueWildItemCallback"]()),A["nodePoolHandler"]["enqueueReusableItem"](R["node"],this["slotItemNodeName"]));
          }
          ,I;
        }
        else{
          this['Sp']["emit"]("SlotMenu.SetBetLineValue",l),this['Ep']=V,this["preCalculateCombination"]();
        }
      }
      (M["default"]);
      V["default"]=S,cc["_RF"]["pop"]();
    }
    else{
      this["mainAvatarSpine"]["clearTracks"](),this["mainAvatarSpine"]["setToSetupPose"]();
    }
  }

window.__FD_MODULES["GSlotItemPool"]=module.exports;
}).call(this);
