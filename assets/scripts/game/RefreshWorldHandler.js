// Restored from the original Cocos module factory: RefreshWorldHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var UE=lf;
  if(!cc["_RF"]["push"](l,"6ceb9tJLeFCsapzAf/3bD7m","RefreshWorldHandler")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./SettingMenuHelper"),M=require("./Utils"),w=require("./RequestHandler"),Q=(function(){
      var UU=UE;
      if("gphXa"==="gphXa"){
        function S(f,I,R){
          void 0x0===R&&(R=!0x1),this['Rv']=!0x1,this['pi']=f,this['Dv']=I,this['Rv']=R;
        }
        return S["prototype"]["refreshWorldByChangeWalletIdle"]=function(f){
          var Uz=UU;
          M["sequenceCallback"](this['Uv'](),this['kv'](),this['jv'](),this['xv'](),this['lt'](),M["deferCallback"](),this['Wv'](),this['Fv']())(function(){
            var UB=Uz;
            if("fAtlZ"==="fAtlZ"){
              f&&f();
            }
            else{
              if(void 0x0===q&&(W=0.2),void 0x0===h&&(F=0x0),!(b["state"]!==J["MAIN_INTRO"]&&Q["state"]!==A["MAIN_LOOP"]||E["bonus"])){
                v5&&v6(),v7&&v8();
                var I=v9["adapter"];
                if(I&&vv['id'])if(vK>0x0){
                  var R=I["getInstantVolume"](vS['id']);
                  R>0x0?(0x0===vf&&I["once"]("fade",function(){
                    var Uj=UB;
                    I["stop"](I['id']);
                  }
                  ,vI['id']),I["fade"](R,vR,R/0x1*vZ)):I["stop"]();
                }
                else I["stop"]();
                vo["state"]=void 0x0,vM["adapter"]=void 0x0,vs["bonus"]=!0x1,vw["key"]=void 0x0,vQ['id']=void 0x0;
              }
            }
          }
          );
        }
        ,S["prototype"]["refreshWorldByBetOptionsIdle"]=function(f){
          var Uk=UU;
          M["sequenceCallback"](this['Uv'](),this['Vv'](),this['lt'](),M["deferCallback"](),this['zv'](A["settingMenuHelper"]["betSizeValue"],A["settingMenuHelper"]["betLevelValue"]),this['kv'](),this['xv'](),this['Wv'](),this['qv'](),this['Fv']())(function(){
            f&&f();
          }
          );
        }
        ,S["prototype"]["refreshWorldByBetOptionsPreIdle"]=function(f){
          var Ug=UU;
          if("reWpm"==="ikNqW"){
            var I,R=this['De']["indexOfScroller"](l),Z=this['Re'][R];
            return I=V["getRunTimeConfig"]()["maxSpeed"]>0x0?Z["getNextBottomIndex"](this['je']):Z["getNextTopIndex"](this['xe']),this['qe']["setReelDataPosition"](R,I),Z["getDistanceToIndex"](I);
          }
          else{
            M["sequenceCallback"](this['Uv'](),this['Vv'](),this['lt'](),M["deferCallback"](),this['zv'](A["settingMenuHelper"]["betSizeValue"],A["settingMenuHelper"]["betLevelValue"]),this['kv'](),this['xv'](),this['Wv'](),this['qv']())(function(){
              f&&f();
            }
            );
          }
        }
        ,S["prototype"]["refreshWorldByFeatureMode"]=function(f){
          var UT=UU;
          M["sequenceCallback"](this['Uv'](),this['kv'](),this['xv'](),this['lt'](),M["deferCallback"](),this['Kv'](),this['Yv'](),this['Wv']())(function(){
            var Uu=UT;
            if("eYrpE"!=="eYrpE"){
              this['Ie']=K;
            }
            else{
              f&&f();
            }
          }
          );
        }
        ,S["prototype"]['xv']=function(){
          var f=this;
          return function(I){
            var Ur=m;
            var R=f['pi'],Z=R["transactionModel"],H=R["playerModel"],G=Z["accumulatedWinAmount"],O=H["balance"];
            A["settingMenuHelper"]["setBalance"](O),A["settingMenuHelper"]["setWinAmount"](G),I&&I();
          }
          ;
        }
        ,S["prototype"]['jv']=function(){
          var f=this;
          return function(I){
            var Ua=m;
            if("Fhjas"==="Fhjas"){
              A["settingMenuHelper"]["reevaluateBet"]()?f['Rv']?f['Jv'](I):(A["settingMenuHelper"]["updateBetValues"](),I()):I();
            }
            else{
              return this['sI'];
            }
          }
          ;
        }
        ,S["prototype"]['kv']=function(){
          var UP=UU;
          if("MxWeh"!=="FETGM"){
            var f=this;
            return function(I){
              var Ui=UP;
              var R=f['pi'],Z=R["systemModel"],H=R["transactionModel"],G=R["playerModel"],O=Z["betSizeList"],C=Z["betLevelList"],Y=Z["featureBuy"],p=H["betLevelValue"],N=H["betSizeValue"],y=G["minimumBetAmount"];
              A["settingMenuHelper"]["betSizeList"]=O,A["settingMenuHelper"]["betSizeValue"]=N,A["settingMenuHelper"]["betLevelList"]=C,A["settingMenuHelper"]["betLevelValue"]=p,A["settingMenuHelper"]["minimumBetAmount"]=y,Y&&Y["isSupported"]?A["settingMenuHelper"]["featureBuyThreshold"]=Y["threshold"]:A["settingMenuHelper"]["featureBuyThreshold"]=void 0x0,A["settingMenuHelper"]["updateBetValues"](),I&&I();
            }
            ;
          }
          else{
            this['oy']=w["getSpriteFrame"]("sw_title_on"),this['hy']=M["getSpriteFrame"]("sw_title_off"),this["descriptionSprite"]["spriteFrame"]=V["getSpriteFrame"]("sw_desc"),this["betSprite"]["spriteFrame"]=w["getSpriteFrame"]("sw_bet"),this["onSprite"]["spriteFrame"]=Q["getSpriteFrame"]("sw_on"),this["offSprite"]["spriteFrame"]=S["getSpriteFrame"]("sw_off");
          }
        }
        ,S["prototype"]['zv']=function(f,I){
          var R=this;
          return function(Z){
            var H={
            }
            ;
            H['cs']=f;
            H['ml']=I;
            var G=H;
            R['Qv'](G,Z);
          }
          ;
        }
        ,S["prototype"]['lt']=function(){
          var f=this;
          return function(I){
            var UL=m;
            f["cleanup"](),I&&I();
          }
          ;
        }
        ,S["prototype"]['Fv']=function(){
          var f=this;
          return function(I){
            var z0=m;
            if("IzFFU"==="IzFFU"){
              f["enableSpinButton"](),I&&I();
            }
            else{
              var G=M["callback"],O=O["getCostPerSpinFunction"],C=w["dataSource"],Y=O();
              var p={
              }
              ;
              p["totalBet"]=Y;
              Q["emitRequestPlayEvent"](p,function(N){
                var z1=z0;
                N?G(G["SpinCredits"]["CASH"]):Y>C["playerModel"]["balance"]?G(O["SpinCredits"]["INSUFFICIENT"]):G(C["SpinCredits"]["BET_INVALID"]);
              }
              );
            }
          }
          ;
        }
        ,S["prototype"]['Uv']=function(){
          var f=this;
          return function(I){
            var z2=m;
            f["disableSpinButton"](),I&&I();
          }
          ;
        }
        ,S["prototype"]['qv']=function(){
          var f=this;
          return function(I){
            var z3=m;
            f["hideLoadingPage"](I);
          }
          ;
        }
        ,S["prototype"]['Vv']=function(){
          var f=this;
          return function(I){
            var z4=m;
            f["showLoadingPage"](I);
          }
          ;
        }
        ,S["prototype"]['Wv']=function(){
          var f=this;
          return function(I){
            var z5=m;
            f["setupNewWorld"](I);
          }
          ;
        }
        ,S["prototype"]['Kv']=function(){
          var f=this;
          return function(I){
            var z6=m;
            f["releaseResource"](I);
          }
          ;
        }
        ,S["prototype"]['Yv']=function(){
          var f=this;
          return function(I){
            var z7=m;
            if("jBvbd"==="jBvbd"){
              f["loadResource"](I);
            }
            else{
              return this["symbolSize"]["height"]*-K;
            }
          }
          ;
        }
        ,S["prototype"]['Qv']=function(f,I){
          var z8=UU;
          w["doAPIRequest"]({
            'name':"Update Game Info",'apiRequest':this['Dv']["updateGameInfo"]["bind"](this['Dv']),'apiRequestParam':f}
          ,function(R,Z){
            var z9=z8;
            if("vVQNp"!=="yXkft"){
              Z&&Z['dt']&&I&&I();
            }
            else{
              this["nodePool"]["clear"]();
            }
          }
          );
        }
        ,S["prototype"]['Jv']=function(f){
          var zv=UU;
          if("mXZHB"!=="mXZHB"){
            var I=this["clickCallback"],R=l;
            this['Mn']&&(R=V["SpinTrigger"]["FEATURE_BUY"]),I&&I(R);
          }
          else{
            M["sequenceCallback"](this['zv'](A["settingMenuHelper"]["betSizeValue"],A["settingMenuHelper"]["betLevelValue"]),this['kv']())(f);
          }
        }
        ,S;
      }
      else{
        var f;
        this["unsubscribeSkip"]&&this["unsubscribeSkip"](),this["unsubscribeSkip"]=void 0x0,this["disableCustomSkipEvent"](),null===(f=this["spaceBarInterrupter"])||void 0x0===f||f["unsubscribeEventInterrupter"]("big_win");
      }
    }
    ());
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["RefreshWorldHandler"]=module.exports;
}).call(this);
