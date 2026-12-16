// Restored from the original Cocos module factory: SlotTransactionModel
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v1T=lf;
  if(!cc["_RF"]["push"](l,"d5629sKgMRK16ZrOMxnkzm9","SlotTransactionModel")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./BetRepository"),M=require("./TransactionModel"),w=require("./Protoutils"),Q=require("./WinLinesModel"),S=require("./WinValuesModel"),f=function(I){
      var v1u=v1T;
      if("PiSou"!=="PbECc"){
        function H(){
          var v1r=v1u;
          return null!==I&&I["apply"](this,arguments)||this;
        }
        var R;
        var Z={
        }
        ;
        Z["get"]=function(){
          return this['fg'];
        }
        ;
        Z["enumerable"]=!0x1;
        Z["configurable"]=!0x0;
        return __extends(H,I),R=H,Object["defineProperty"](H["prototype"],"winLines",Z),Object["defineProperty"](H["prototype"],"winValues",{
          'get':function(){
            var v1a=v1u;
            if("pdIMt"==="pdIMt"){
              return this['dg'];
            }
            else{
              var G=w["gameDataSource"]["transactionModel"],O=G["stateTransitionTo"],C=G["stateTransitionFrom"],Y=void 0x0===G["freeSpin"]?"setup":"idle";
              C===M["SpinType"]["FREESPIN"]&&O===O["SpinType"]["NORMAL"]&&(Y="setup"),w["initState"](Y),Q&&S();
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"multiplier",{
          'get':function(){
            return this['dn'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"coinSize",{
          'get':function(){
            var v1P=v1u;
            if("Tneuj"==="Tneuj"){
              return this['vg'];
            }
            else{
              R["deferCallback"](!0x0)(function(){
                var v1i=v1P;
                Z["uiStateStatus"]=H["End"],G&&O(),(null==C?void 0x0:Y["after"])&&p["after"]();
              }
              );
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"reels",{
          'get':function(){
            return this['_g'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"gameWinType",{
          'get':function(){
            var v1L=v1u;
            if("AEuEh"!=="ekiAq"){
              return this['pg'];
            }
            else{
              l&&V();
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"featureBuy",{
          'get':function(){
            var v20=v1u;
            if("epwKR"!=="epwKR"){
              if(this["touchPos"]['y']>w["touch"]["getLocation"]()['y'])this['ao']&&0x2===this["pullDir"]&&this['ao'](0x0),this['ro']&&this['Eo']()<=this['Lo']&&(this["pauseUpdate"]||(this["beginPullPos"]=Q["touch"]["getLocation"]()),(G=this["beginPullPos"]['y']-S["touch"]["getLocation"]()['y'])<0x0&&(G=0x0),this['ro'](G),this["pauseUpdate"]=!0x0,this["pullDir"]=0x1),this["content"]["children"][0x0]["zIndex"]>0x0&&(this["elastic"]=!0x0);
              else if(this["touchPos"]['y']<f["touch"]["getLocation"]()['y']){
                var G;
                this['ro']&&0x1===this["pullDir"]&&this['ro'](0x0),this['ao']&&G["round"](this['Po']())>=O["round"](this['Ro'])&&(this["content"]["children"]["length"]&&this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]!==this['vo']-0x1||(this["pauseUpdate"]||(this["beginPullPos"]=C["touch"]["getLocation"]()),(G=this["beginPullPos"]['y']-Y["touch"]["getLocation"]()['y'])>0x0&&(G=0x0),this['ao'](p["abs"](G)),this["pauseUpdate"]=!0x0,this["pullDir"]=0x2)),this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]<this['vo']-0x1&&(this["elastic"]=!0x0);
              }
            }
            else{
              return this['bg'];
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"currentTotalWin",{
          'get':function(){
            var v21=v1u;
            if("FpjCo"==="GIQfM"){
              this['Sp']["emit"]("SlotMenu.SetFeatureBuyThreshold",l),this['jb']=V,this["preCalculateCombination"]();
            }
            else{
              return this['mg'];
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"comboWinCount",{
          'get':function(){
            return this['Sg'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"featureSpinTypeCount",{
          'get':function(){
            return this['gg'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"parentComboWinCount",{
          'get':function(){
            return this['yg'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"winSymbolsPayout",{
          'get':function(){
            return this['Cg'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"hashResult",{
          'get':function(){
            return this['Mg'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"betLevelValue",{
          'get':function(){
            var v22=v1u;
            if("zXWWK"!=="UBkEv"){
              return this['Ig']["selectedBetLevelValue"];
            }
            else{
              Q["snapFinish"]&&S["snapFinish"](f["constChildList"][M["content"]["children"][I["currIndex"]]["slotID"]]["cellIndex"]),R["reloadCells"]&&(Z["reloadCells"]=!0x1,H["speed"]=G["originalSpeed"],O['Bi']());
            }
          }
          ,'set':function(G){
            var v23=v1u;
            this['Ig']["selectedBetLevelValue"]=G;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](H["prototype"],"betSizeValue",{
          'get':function(){
            var v24=v1u;
            return this['Ig']["selectedBetSizeValue"];
          }
          ,'set':function(G){
            var v25=v1u;
            this['Ig']["selectedBetSizeValue"]=G;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),H["prototype"]["updateTransactionInfo"]=function(G){
          var v26=v1u;
          var O=G['wp'],C=G['lw'],Y=G['ml'],N=G['cs'],y=G['rl'],x=G["gwt"],q=G['fb'],W=G["ctw"],F=G["cwc"],b=G["fstc"],J=G["pcwc"],E=G["rwsp"],U=G["hashr"];
          this['fg']=O?new Q["WinLinesModel"](O):void 0x0,this['dg']=C?new S["WinValuesModel"](C):void 0x0,this['dn']=Y,this['vg']=N,this['_g']=y,this['pg']=x,this['bg']=q,this['mg']=W,this['Sg']=F,this['gg']=b,this['yg']=J,this['Cg']=E,this['Mg']=U,this['Ig']||(this['Ig']=new A["BetRepository"](this['dn'],this["coinSize"])),this['Ig']["updateRemoteBets"](this['dn'],this["coinSize"]),this["updateSlotGameTransactionInfo"](G);
        }
        ,H["prototype"]["getProtoMessage"]=function(){
          var v27=v1u;
          if("pmlLz"==="OGeSc"){
            return this["accumulatedPositionY"];
          }
          else{
            var G={
            }
            ;
            G["ctor"]=R;
            G["givenName"]="Data";
            G["isRoot"]=!0x0;
            var O=G;
            return w["createProtoMessages"](O)["concat"](this["getGameProtoMessage"]());
          }
        }
        ,H["prototype"]["getGameProtoMessage"]=function(){
          var v28=v1u;
          if("DZAUC"!=="velCm"){
            return[];
          }
          else{
            if(!this['Xp'])throw Z("SettingMenuHelper :: historyButtonLocaleIcon : Cannot find historyButtonLocaleIcon. Please setup using settingMenuLocaleIcons setter first!");
            return this['Xp'];
          }
        }
        ,H["registryKey"]="GeneralSlotTransactionModel",__decorate([w["api"]('wp',0x65,"Int32ListCollection",!0x1,!0x1,!0x1,"int32")],H["prototype"],"_winLines",void 0x0),__decorate([w["api"]('lw',0x66,"double",!0x1,!0x1,!0x1,"int32")],H["prototype"],"_winValues",void 0x0),__decorate([w["api"]('ml',0x33,"int32",!0x1,!0x1,!0x1)],H["prototype"],"_multiplier",void 0x0),__decorate([w["api"]('cs',0x34,"double",!0x1,!0x1,!0x1)],H["prototype"],"_coinSize",void 0x0),__decorate([w["api"]('rl',0x35,"int32",!0x0,!0x1,!0x1)],H["prototype"],"_reels",void 0x0),__decorate([w["api"]("ctw",0x36,"double",!0x1,!0x1,!0x1)],H["prototype"],"_currentTotalWin",void 0x0),__decorate([w["api"]("cwc",0x37,"int32",!0x1,!0x1,!0x1)],H["prototype"],"_comboWinCount",void 0x0),__decorate([w["api"]("fstc",0x38,"int32",!0x1,!0x1,!0x1,"int32")],H["prototype"],"_featureSpinTypeCount",void 0x0),__decorate([w["api"]("pcwc",0x39,"int32",!0x1,!0x1,!0x1)],H["prototype"],"_parentComboWinCount",void 0x0),__decorate([w["api"]("rwsp",0x3a,"string",!0x1,!0x1,!0x1)],H["prototype"],"_winSymbolsPayout",void 0x0),__decorate([w["api"]("hashr",0x3b,"string",!0x1,!0x1,!0x1)],H["prototype"],"_hashResult",void 0x0),__decorate([w["api"]('fb',0x3c,"int32",!0x1,!0x1,!0x0)],H["prototype"],"_featureBuy",void 0x0),__decorate([w["api"]("gwt",0x47,"int32",!0x1,!0x1,!0x1)],H["prototype"],"_gameWinType",void 0x0),R=__decorate([w["messageName"]("SlotCommonResponse")],H);
      }
      else{
        for(var G=H['x'],O=G['y'],C=O,Y=-C,p=0x0;
        p<Y;
        p++){
          var N=p/(A-0x1)*E,y=U(N)*z,d=B(N)*j;
          this['na'](G-C*y-k*d,O-Y*y-g*d,0x1),this['na'](G,O,0x0);
        }
        this['na'](G+C*F,O+Y*b,0x1),this['na'](G-C*J,O-Y*O,-0x1);
      }
    }
    (M["default"]);
    V["default"]=f,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotTransactionModel"]=module.exports;
}).call(this);
