// Restored from the original Cocos module factory: GSlotTransactionModel
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Hm=lf;
  if(!cc["_RF"]["push"](l,"91467UtbXJMXpQyPrI8eLwW","GSlotTransactionModel")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["SpinType"]=void 0x0;
    var A=require("./SlotTransactionModel"),M=require("./SlotProperties"),w=require("./Protoutils"),Q=require("./WinLinesModel");
    (function(R){
      var Hl=Hm;
      R[R["NORMAL"]=0x1]="NORMAL",R[R["FREESPIN"]=0x2]="FREESPIN";
    }
    (V["SpinType"]||(V["SpinType"]={
    }
    )));
    var S=(function(){
      var HX=Hm;
      function R(O){
        var HV=m;
        if("jdPGb"!=="tcojF"){
          this['in']=JSON["parse"](JSON["stringify"](O));
          var C=this['in'],Y=C['s'],p=C['ts'],N=C['aw'];
          this['sn']=Y,this['en']=p,this['nn']=N;
        }
        else{
          X[A["ONE_MORE_SCATTER"]=0x0]="ONE_MORE_SCATTER",w[M["FREESPIN_WON"]=0x1]="FREESPIN_WON";
        }
      }
      var Z={
      }
      ;
      Z["get"]=function(){
        return this['sn'];
      }
      ;
      Z["enumerable"]=!0x1;
      Z["configurable"]=!0x0;
      var H={
      }
      ;
      H["get"]=function(){
        return this['en'];
      }
      ;
      H["enumerable"]=!0x1;
      H["configurable"]=!0x0;
      var G={
      }
      ;
      G["get"]=function(){
        return this['nn'];
      }
      ;
      G["enumerable"]=!0x1;
      G["configurable"]=!0x0;
      return Object["defineProperty"](R["prototype"],"step",Z),Object["defineProperty"](R["prototype"],"totalStep",H),Object["defineProperty"](R["prototype"],"accumulatedWin",G),Object["defineProperty"](R["prototype"],"rawData",{
        'get':function(){
          var HA=HX;
          return this['in']?JSON["parse"](JSON["stringify"](this['in'])):void 0x0;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),R["registryKey"]="FortuneDragonFreeSpin",__decorate([w["api"]('s',0x1,"int32",!0x1,!0x1,!0x1)],R["prototype"],"_step",void 0x0),__decorate([w["api"]('ts',0x2,"int32",!0x1,!0x1,!0x1)],R["prototype"],"_totalStep",void 0x0),__decorate([w["api"]('aw',0x3,"double",!0x1,!0x1,!0x1)],R["prototype"],"_accumulatedWin",void 0x0),__decorate([w["messageName"]("FortuneDragonFreeSpin")],R);
    }
    ()),f=(function(){
      var HM=Hm;
      function R(G){
        var Ho=m;
        this['in']=JSON["parse"](JSON["stringify"](G));
        var O=this['in'],C=O['mt'],Y=O['ms'],p=O['mi'];
        this['cn']=C,this['rn']=Y,this['hn']=p;
      }
      var Z={
      }
      ;
      Z["get"]=function(){
        return this['cn'];
      }
      ;
      Z["enumerable"]=!0x1;
      Z["configurable"]=!0x0;
      var H={
      }
      ;
      H["get"]=function(){
        return this['rn'];
      }
      ;
      H["enumerable"]=!0x1;
      H["configurable"]=!0x0;
      return Object["defineProperty"](R["prototype"],"multiplierTrain",Z),Object["defineProperty"](R["prototype"],"multiplierSize",H),Object["defineProperty"](R["prototype"],"multiplierIndex",{
        'get':function(){
          var Hs=HM;
          if("cBtKr"!=="vRMOc"){
            return this['hn'];
          }
          else{
            var G=A(w({
            }
            ,M),{
              'duration':G}
            );
            this['Hs'](G,w);
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"rawData",{
        'get':function(){
          var Hw=HM;
          if("GRINq"==="GRINq"){
            return this['in']?JSON["parse"](JSON["stringify"](this['in'])):void 0x0;
          }
          else{
            var G=null!==H&&V["apply"](this,arguments)||this;
            return G['ns']=void 0x0,G;
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),R["registryKey"]="FortuneDragonMultiplierFeature",__decorate([w["api"]('mt',0x1,"int32",!0x0,!0x1,!0x1)],R["prototype"],"_multiplierTrain",void 0x0),__decorate([w["api"]('ms',0x2,"bool",!0x0,!0x1,!0x1)],R["prototype"],"_multiplierSize",void 0x0),__decorate([w["api"]('mi',0x3,"int32",!0x0,!0x1,!0x1)],R["prototype"],"_multiplierIndex",void 0x0),__decorate([w["messageName"]("FortuneDragonMultiplierFeature")],R);
    }
    ()),I=function(R){
      var HS=Hm;
      function Z(){
        var HQ=m;
        return null!==R&&R["apply"](this,arguments)||this;
      }
      var H;
      return __extends(Z,R),H=Z,Z["prototype"]["getGameProtoMessage"]=function(){
        var Hf=HS;
        var G={
        }
        ;
        G["ctor"]=H;
        G["givenName"]="SlotCommonResponse";
        G["isRoot"]=!0x0;
        var O={
        }
        ;
        O["ctor"]=S;
        O["givenName"]="FortuneDragonFreeSpin";
        var C={
        }
        ;
        C["ctor"]=f;
        C["givenName"]="FortuneDragonMultiplierFeature";
        var Y=G,p=O,N=C;
        return w["createProtoMessages"]([Y,p,N]);
      }
      ,Z["prototype"]["updateSlotGameTransactionInfo"]=function(G){
        var Hn=HS;
        var O=G['wp'],C=G['fs'],Y=G["ssaw"],p=G['gm'],N=G["twb"],y=G['it'],d=G['mf'],x=G["swf"];
        this['an']=O?new Q["WinLinesModel"](O):void 0x0,this['un']=C?new S(C):void 0x0,this['ln']=Y,this['dn']=p,this['vn']=N,this['_n']=null!=x?x:0x0,this['pn']=y,this['bn']=d?new f(d):void 0x0,this['mn']();
      }
      ,Object["defineProperty"](Z["prototype"],"winLines",{
        'get':function(){
          var HI=HS;
          if("qBHuU"!=="qBHuU"){
            X["active"]=!0x0,A["opacity"]=0xff,w&&M();
          }
          else{
            return this['an'];
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"singleSpinTotalwinBeforeMultiply",{
        'get':function(){
          var HR=HS;
          if("FBTgy"!=="FBTgy"){
            var G={
            }
            ;
            G["opacity"]=0xff;
            var O={
            }
            ;
            O["opacity"]=0xff;
            var C={
            }
            ;
            C["easing"]=Z["TweenEasingTypes"]["circularOut"];
            var Y={
            }
            ;
            Y["easing"]=O["TweenEasingTypes"]["cubicOut"];
            cc["tween"](this["discoBallMaskHolder"])['to'](S["GOLD_DISCOBALL_FADE_OUT_DURATION"],G)["start"](),f["playSfx"](M["GENERAL_AUDIO"]["teaseFail"]),cc["tween"](this["multiplierMask"]["node"])["parallel"](cc["tween"]()["delay"](I["ZOOM_IN_DURATION"]+0.1)['to'](R["ZOOM_IN_DURATION"]+0.1,O,C),cc["tween"]()['to'](H["ZOOM_IN_DURATION"]+0.2,{
              'position':cc['v3'](G["DISCOBALL_FAILED_PATH"][0x2])}
            ,Y))["call"](function(){
              p&&N();
            }
            )["start"]();
          }
          else{
            return this['vn'];
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"freeSpin",{
        'get':function(){
          var HZ=HS;
          if("npFDu"!=="npFDu"){
            l&&V();
          }
          else{
            return this['un'];
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"previousWinPos",{
        'get':function(){
          return this['Sn'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"isTease",{
        'get':function(){
          return this['pn'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"multiplierTrain",{
        'get':function(){
          var HH=HS;
          return this['bn']?this['bn']["multiplierTrain"]:[];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"multiplierSize",{
        'get':function(){
          var HG=HS;
          if("sWFJX"==="sWFJX"){
            return this['bn']?this['bn']["multiplierSize"]:[];
          }
          else{
            M<=H&&(w["push"](Q),S>=f&&(M=!0x0));
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"multiplierIndex",{
        'get':function(){
          var HO=HS;
          return this['bn']?this['bn']["multiplierIndex"]:[];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"singleSpinAccumulatedWin",{
        'get':function(){
          return this['ln'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"sureWinState",{
        'get':function(){
          return this['_n'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"multiplier",{
        'get':function(){
          return this['dn'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](Z["prototype"],"wildPositions",{
        'get':function(){
          return this['gn'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Z["prototype"]['mn']=function(){
        var HC=HS;
        var G=[];
        this["reels"]["forEach"](function(O,C){
          var HY=HC;
          O===M["SLOT_INDEX"]["WILD"]&&G["push"](C);
        }
        ),this['gn']=G;
      }
      ,Z["registryKey"]="SlotCommonResponse",__decorate([w["api"]('wp',0x65,"Int32List",!0x1,!0x1,!0x1,"int32")],Z["prototype"],"_winLine",void 0x0),__decorate([w["api"]('fs',0x6a,"FortuneDragonFreeSpin",!0x1,!0x1,!0x1)],Z["prototype"],"_freeSpin",void 0x0),__decorate([w["api"]("ssaw",0x6c,"double",!0x1,!0x1,!0x1)],Z["prototype"],"_singleSpinAccumulatedWin",void 0x0),__decorate([w["api"]("tbb",0x10,"double",!0x1,!0x1,!0x1)],Z["prototype"],"_singleSpinTotalwinBeforeMultiply",void 0x0),__decorate([w["api"]('it',0x68,"bool",!0x1,!0x1,!0x1)],Z["prototype"],"_isTease",void 0x0),__decorate([w["api"]('mf',0x6b,"FortuneDragonMultiplierFeature",!0x1,!0x1,!0x1)],Z["prototype"],"_multiplierFeature",void 0x0),__decorate([w["api"]('gm',0x67,"int32",!0x1,!0x1,!0x1)],Z["prototype"],"_multiplier",void 0x0),__decorate([w["api"]("swf",0x4a,"int32",!0x1,!0x1,!0x0)],Z["prototype"],"_sureWinState",void 0x0),H=__decorate([w["messageName"]("SlotCommonResponse")],Z);
    }
    (A["default"]);
    V["default"]=I,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GSlotTransactionModel"]=module.exports;
}).call(this);
