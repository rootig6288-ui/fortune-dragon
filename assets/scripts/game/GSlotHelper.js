// Restored from the original Cocos module factory: GSlotHelper
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var Z6=lf;
  if(!cc["_RF"]["push"](X,"b309cwqYnJOGZozHq3RFAF1","GSlotHelper")){
    var M={
    }
    ;
    M["value"]=!0x0;
    Object["defineProperty"](A,"__esModule",M);
    var w=require("./SlotDataHandler"),Q=require("./SlotHelper"),S=require("./SlotItemHandler"),I=require("./BaseScroller"),R=require("./DefaultStartScroller"),Z=require("./DefaultStopScroller"),H=require("./SlotItem"),G=require("./SlotItemPool"),O=require("./SlotProperties"),C=cc["_decorator"]["ccclass"],Y={
      'spinType':void 0x0,'reelData':void 0x0,'symbolSize':void 0x0,'numberOfColumn':void 0x0,'numberOfRow':void 0x0,'normalSymbolSpriteFrame':void 0x0,'blurSymbolSpriteFrame':void 0x0,'slotViews':void 0x0,'slotScrollerController':void 0x0,'getSymbolSize':void 0x0,'getRandomSymbol':void 0x0,'runScroller':void 0x0,'topBufferRow':0x1,'bottomBufferRow':0x1,'normalSymbolScale':0x1,'blurSymbolScale':0x1,'blurSpeedFactor':0.9,'unblurSpeedFactor':0.9,'slotItem':H["default"],'startScroller':R["default"],'stopScroller':Z["default"]}
    ,p=function(N){
      var Z7=Z6;
      if("vYctH"==="mGUwh"){
        if(void 0x0===G&&(O=0x0),void 0x0===C&&(Y=!0x1),p["isArray"](N)){
          this['$y']=U,this['cf']=z,this['eC'](),this['Zy']=[];
          for(var y=this['Zy'],x=0x0;
          x<B["length"];
          x++){
            var q=L[x];
            q["node"]["parent"]=this["content"],this['nC'](x);
            var W=q["tabBarItem"];
            if(!(W&&W instanceof v0["default"])){
              var F=q["title"];
              (W=cc["instantiate"](this["tabBarItemPrefab"])["getComponent"](v4["default"]))["init"](F,void 0x0,void 0x0,x),q["tabBarItem"]=W;
            }
            W["selectAction"]=this['oC']["bind"](this,x,v2),y["push"](W),q["enabled"]=x===v3;
          }
          this["tabBar"]["setItems"](y,W);
          var b=b[P];
          this['Xy']=b,b["viewWillAppear"](!0x1),b["viewDidAppear"](!0x1),b["tabBarItem"]&&b["tabBarItem"]["animFinish"]&&b["tabBarItem"]["animFinish"](),this['cC'](X);
        }
      }
      else{
        function y(){
          var Z8=Z7;
          if("UMbPY"==="CXOpS"){
            var x=null!==O&&V["apply"](this,arguments)||this;
            return x["symbolRow"]=0x1,x["symbolColumn"]=0x1,x['Tu']=!0x0,x['Nu']=!0x1,x;
          }
          else{
            return null!==N&&N["apply"](this,arguments)||this;
          }
        }
        return __extends(y,N),y["prototype"]["init"]=function(x){
          var Z9=Z7;
          Y["getScroller"]=this["getScroller"]["bind"](this),Y["willChangeSlotState"]=this["willChangeSlotState"]["bind"](this),Y["onSlotStateEnd"]=this["onScrollerEnd"]["bind"](this),Y["slotViewGetItem"]=this["slotViewGetItem"]["bind"](this),Y["slotViewReleaseItem"]=this["slotViewReleaseItem"]["bind"](this),Y["onScrollerAccelerate"]=this["onScrollerAccelerate"]["bind"](this),Y["onScrollerDecelerate"]=this["onScrollerDecelerate"]["bind"](this),Y["onScrollerStop"]=this["onScrollerStop"]["bind"](this);
          var q=(x=__assign(__assign({
          }
          ,Y),x))["symbolSize"],W=this['Le']=x["numberOfColumn"],F=this['Pe']=x["numberOfRow"],J=this['Re']=x["slotViews"],E=this['De']=x["slotScrollerController"],U=!!x["getSymbolSize"];
          this['Ue']=x["blurSpeedFactor"],this['ke']=x["unblurSpeedFactor"];
          var z=x["topBufferRow"],B=x["bottomBufferRow"];
          this['je']=z*(U?0x2:0x1)+this['Pe'],this['xe']=B*(U?0x2:0x1)+0x1;
          for(var j=this['We']=[],k=0x0;
          k<F;
          k++)j[k]=!0x1;
          this['Fe']=x["isHorizontal"],(this['Ve']=x["slotItemPool"]?x["slotItemPool"]:new G["default"]())["init"]({
            'isHorizontal':x["isHorizontal"],'slotItem':x["slotItem"],'normalSpriteFrame':x["normalSymbolSpriteFrame"],'blurSpriteFrame':x["blurSymbolSpriteFrame"],'normalScale':x["normalSymbolScale"],'blurScale':x["blurSymbolScale"],'getSymbolZOrder':x["getSymbolZOrder"]}
          ),(this['ze']=x["slotItemHandler"]?x["slotItemHandler"]:new S["default"]())["init"](F),(this['qe']=x["slotDataHandler"]?x["slotDataHandler"]:new w["default"]())["init"]({
            'slotViews':J,'reelData':x["reelData"],'largeSymbolDatas':x["largeSymbolDatas"],'spinType':x["spinType"],'numberOfColumn':W,'numberOfRow':F,'topBufferRow':z,'bottomBufferRow':B,'getSymbolSize':x["getSymbolSize"],'getRandomSymbol':x["getRandomSymbol"]}
          );
          var T=this['Ke']=[],P=this['Ye']=[],L=this["scrollerGetStopDistance"]["bind"](this),v0=this["scrollerScroll"]["bind"](this);
          for(k=0x0;
          k<J["length"];
          k++){
            var v1={
            }
            ;
            v1["scrollCallback"]=v0;
            J[k]["init"]({
              'functionalRow':F,'offsetX':O["offsetX"][k],'symbolSize':q,'getItem':x["slotViewGetItem"],'releaseItem':x["slotViewReleaseItem"],'sortBottomItemToFront':x["sortBottomItemToFront"]}
            ),(T[k]=new x["startScroller"](__assign(v1,x["startScrollerConfig"])))['on'](I["SCROLLER_EVENT"]["ACCELERATE"],x["onScrollerAccelerate"]);
            var v2={
            }
            ;
            v2["scrollCallback"]=v0;
            v2["getStopDistance"]=L;
            var v3=P[k]=new x["stopScroller"](__assign(v2,x["stopScrollerConfig"]));
            v3['on'](I["SCROLLER_EVENT"]["DECELERATE"],x["onScrollerDecelerate"]),v3['on'](I["SCROLLER_EVENT"]["END"],x["onScrollerStop"]);
          }
          var v4={
          }
          ;
          v4["getScroller"]=x["getScroller"];
          v4["releaseScroller"]=x["releaseScroller"];
          v4["runScroller"]=x["runScroller"];
          v4["willChangeSlotState"]=x["willChangeSlotState"];
          v4["didChangeSlotState"]=x["didChangeSlotState"];
          v4["onSlotStateEnd"]=x["onSlotStateEnd"];
          this['Je'](),E["init"](J,v4),E["setSlotState"](Q["SlotState"]["IDLE"]),this["reloadSlot"]();
        }
        ,y["prototype"]["setOnReelReachBottomCallback"]=function(x){
          var Zv=Z7;
          this["onReelReachBottomCallback"]=x;
        }
        ,y["prototype"]["startScroll"]=function(x){
          var ZK=Z7;
          var q=this['De'];
          q["getSlotState"]()===Q["SlotState"]["IDLE"]&&(this['qe']["reset"](),q["setSlotState"](Q["SlotState"]["START"],x));
        }
        ,y["prototype"]["stopScroll"]=function(x){
          var ZD=Z7;
          var q=this['De'];
          q["getSlotState"]()===Q["SlotState"]["START"]&&q["setSlotState"](Q["SlotState"]["STOP"],x);
        }
        ,y["prototype"]["instantStopScroll"]=function(x){
          var Zm=Z7;
          var q=this['De'];
          q["getSlotState"]()!==Q["SlotState"]["IDLE"]&&(q["setSlotState"](Q["SlotState"]["STOP"],x),q["endCurrentState"]());
        }
        ,y["prototype"]["updateRespinSlotHelperConfig"]=function(){
          var Zl=Z7;
          if("DqjuZ"==="DqjuZ"){
            this['Ye']["forEach"](function(x){
              var ZV=Zl;
              x["isRespin"]=!0x0;
            }
            );
          }
          else{
            this['Re']["forEach"](function(x){
              var ZX=Zl;
              return x["setSlotAnchor"](O);
            }
            );
          }
        }
        ,y["prototype"]["updateNormalSpinSlotHelperConfig"]=function(){
          var ZA=Z7;
          this['Ye']["forEach"](function(x){
            var Zo=ZA;
            x["isRespin"]=!0x1;
          }
          );
        }
        ,y["prototype"]["setStopScrollerEndSpeed"]=function(x,q){
          var ZM=Z7;
          this['Ye'][x]["updateEndSpeed"](q);
        }
        ,y["prototype"]["setOnScrollerReachesBouncePointCallback"]=function(x){
          var Zs=Z7;
          this['Ye']["forEach"](function(q){
            var Zw=Zs;
            q["setOnScrollerReachesBouncePointCallback"](x);
          }
          );
        }
        ,y["prototype"]["onScrollerDecelerate"]=function(x){
          var ZQ=Z7;
          var q=x["speedFactor"],W=(this['De']["indexOfScroller"](x["scroller"]),this["indexOfScroller"](x["scroller"]));
          N["prototype"]["onScrollerDecelerate"]["call"](this,x),0x0===q&&this["onReelReachBottomCallback"]&&this["onReelReachBottomCallback"](W);
        }
        ,y["prototype"]["setOnScrollerReachesSlowDownPointCallback"]=function(x){
          var ZS=Z7;
          this['Ye']["forEach"](function(q){
            var Zf=ZS;
            if("hDhxS"!=="dPTKB"){
              q["setOnScrollerReachesSlowDownPointCallback"](x);
            }
            else{
              this['ys']=this["node"]["parent"]["convertToWorldSpaceAR"](V["touch"]["getLocation"]()),X["prototype"]['Gi']["call"](this,A);
            }
          }
          );
        }
        ,y["prototype"]["setReelData"]=function(x){
          var Zn=Z7;
          this['qe']["setReelData"](x);
        }
        ,y["prototype"]["getSlotItemByReel"]=function(x){
          var ZI=Z7;
          return this['Re'][x]["getVisibleItems"]();
        }
        ,Object["defineProperty"](y["prototype"],"isFreeSpin",{
          'set':function(x){
            var ZR=Z7;
            this["slotItemPool"]["isFreeSpin"]=x;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),__decorate([C],y);
      }
    }
    (Q["default"]);
    A["default"]=p,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GSlotHelper"]=module.exports;
}).call(this);
