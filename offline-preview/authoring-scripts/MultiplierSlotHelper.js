// Restored from the original Cocos module factory: MultiplierSlotHelper
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var hc=lf;
  if(!cc["_RF"]["push"](V,"44a75y/IYNAvIj355q5PmUX","MultiplierSlotHelper")){
    if("sMsnk"==="sMsnk"){
      var A={
      }
      ;
      A["value"]=!0x0;
      Object["defineProperty"](X,"__esModule",A);
      var M=require("./SlotDataHandler"),w=require("./SlotHelper"),Q=require("./SlotItemHandler"),S=require("./BaseScroller"),I=require("./DefaultStartScroller"),R=require("./DefaultStopScroller"),Z=require("./SlotItem"),H=require("./SlotItemPool"),G=cc["_decorator"]["ccclass"],O={
        'spinType':void 0x0,'reelData':void 0x0,'symbolSize':void 0x0,'numberOfColumn':void 0x0,'numberOfRow':void 0x0,'normalSymbolSpriteFrame':void 0x0,'blurSymbolSpriteFrame':void 0x0,'slotViews':void 0x0,'slotScrollerController':void 0x0,'getSymbolSize':void 0x0,'getRandomSymbol':void 0x0,'runScroller':void 0x0,'topBufferRow':0x1,'bottomBufferRow':0x1,'normalSymbolScale':0x1,'blurSymbolScale':0x1,'blurSpeedFactor':0.9,'unblurSpeedFactor':0.9,'slotItem':Z["default"],'startScroller':I["default"],'stopScroller':R["default"]}
      ,C=function(Y){
        var hE=hc;
        function p(){
          var he=m;
          return null!==Y&&Y["apply"](this,arguments)||this;
        }
        return __extends(p,Y),p["prototype"]["init"]=function(N){
          var hU=hE;
          if("XBnZd"==="DzIek"){
            var v5=R;
            Z["bigWinThreshold"]&&H>=G["bigWinThreshold"]?O["instantEffect"](v5["InfoBoardType"]["BIG_WIN"],v5,!0x0):Y["mediumWinThreshold"]&&j>=N["mediumWinThreshold"]?v3["instantEffect"](U["InfoBoardType"]["MEDIUM_WIN"],v5,!0x0):x["instantEffect"](q["InfoBoardType"]["SMALL_WIN"],v5,!0x0),W["playSfx"](F["GENERAL_AUDIO"]["infobarAfterBigwin"]);
          }
          else{
            O["getScroller"]=this["getScroller"]["bind"](this),O["willChangeSlotState"]=this["willChangeSlotState"]["bind"](this),O["onSlotStateEnd"]=this["onScrollerEnd"]["bind"](this),O["slotViewGetItem"]=this["slotViewGetItem"]["bind"](this),O["slotViewReleaseItem"]=this["slotViewReleaseItem"]["bind"](this),O["onScrollerAccelerate"]=this["onScrollerAccelerate"]["bind"](this),O["onScrollerDecelerate"]=this["onScrollerDecelerate"]["bind"](this),O["onScrollerStop"]=this["onScrollerStop"]["bind"](this);
            var x=(N=__assign(__assign({
            }
            ,O),N))["symbolSize"],q=this['Le']=N["numberOfColumn"],W=this['Pe']=N["numberOfRow"],F=this['Re']=N["slotViews"],J=this['De']=N["slotScrollerController"],E=!!N["getSymbolSize"];
            this['Ue']=N["blurSpeedFactor"],this['ke']=N["unblurSpeedFactor"];
            var U=N["topBufferRow"],z=N["bottomBufferRow"];
            this['je']=U*(E?0x2:0x1)+this['Pe'],this['xe']=z*(E?0x2:0x1)+0x1;
            for(var B=this['We']=[],j=0x0;
            j<W;
            j++)B[j]=!0x1;
            this['Fe']=N["isHorizontal"],(this['Ve']=N["slotItemPool"]?N["slotItemPool"]:new H["default"]())["init"]({
              'isHorizontal':N["isHorizontal"],'slotItem':N["slotItem"],'normalSpriteFrame':N["normalSymbolSpriteFrame"],'blurSpriteFrame':N["blurSymbolSpriteFrame"],'normalScale':N["normalSymbolScale"],'blurScale':N["blurSymbolScale"],'getSymbolZOrder':N["getSymbolZOrder"]}
            ),(this['ze']=N["slotItemHandler"]?N["slotItemHandler"]:new Q["default"]())["init"](W),(this['qe']=N["slotDataHandler"]?N["slotDataHandler"]:new M["default"]())["init"]({
              'slotViews':F,'reelData':N["reelData"],'largeSymbolDatas':N["largeSymbolDatas"],'spinType':N["spinType"],'numberOfColumn':q,'numberOfRow':W,'topBufferRow':U,'bottomBufferRow':z,'getSymbolSize':N["getSymbolSize"],'getRandomSymbol':N["getRandomSymbol"]}
            );
            var k=this['Ke']=[],T=this['Ye']=[],P=this["scrollerGetStopDistance"]["bind"](this),L=this["scrollerScroll"]["bind"](this);
            for(j=0x0;
            j<F["length"];
            j++){
              if("rFNBa"!=="rFNBa"){
                var v5={
                }
                ;
                v5["isInteractable"]=Q;
                this['ip'][v2]=!0x1,this['ep'][v4]=v5,this['np'][M]=!0x1;
              }
              else{
                var v0={
                }
                ;
                v0["functionalRow"]=W;
                v0["symbolSize"]=x;
                v0["getItem"]=N["slotViewGetItem"];
                v0["releaseItem"]=N["slotViewReleaseItem"];
                v0["sortBottomItemToFront"]=N["sortBottomItemToFront"];
                var v1={
                }
                ;
                v1["scrollCallback"]=L;
                F[j]["init"](v0),(k[j]=new N["startScroller"](__assign(v1,N["startScrollerConfig"])))['on'](S["SCROLLER_EVENT"]["ACCELERATE"],N["onScrollerAccelerate"]);
                var v2={
                }
                ;
                v2["scrollCallback"]=L;
                v2["getStopDistance"]=P;
                var v3=T[j]=new N["stopScroller"](__assign(v2,N["stopScrollerConfig"]));
                v3['on'](S["SCROLLER_EVENT"]["DECELERATE"],N["onScrollerDecelerate"]),v3['on'](S["SCROLLER_EVENT"]["END"],N["onScrollerStop"]);
              }
            }
            var v4={
            }
            ;
            v4["getScroller"]=N["getScroller"];
            v4["releaseScroller"]=N["releaseScroller"];
            v4["runScroller"]=N["runScroller"];
            v4["willChangeSlotState"]=N["willChangeSlotState"];
            v4["didChangeSlotState"]=N["didChangeSlotState"];
            v4["onSlotStateEnd"]=N["onSlotStateEnd"];
            this['Je'](),J["init"](F,v4),J["setSlotState"](w["SlotState"]["IDLE"]),this["reloadSlot"]();
          }
        }
        ,p["prototype"]["setOnReelReachBottomCallback"]=function(N){
          var hz=hE;
          this["onReelReachBottomCallback"]=N;
        }
        ,p["prototype"]["setIsOddItemEmptySlot"]=function(N){
          var hB=hE;
          this["slotDataHandler"]["setIsOddItemEmptySlot"](N);
        }
        ,p["prototype"]["setOnScrollerReachesLowestPointCallback"]=function(N){
          var hj=hE;
          if("FsRDS"==="XiSJx"){
            w["runAction"](cc["sequence"](I,cc["callFunc"](function(){
              var hk=hj;
              F["active"]=!0x1;
            }
            )));
            var F=Z["node"],b=H["node"];
            b["active"]=!0x1,F["opacity"]=0x0,G["addChild"](O),F['x']-=0x2*C;
            var J=cc["spawn"](cc["moveBy"](0.2,cc['v2'](0x2*Y,0x0))["easing"](cc["easeOut"](0x3)),cc["fadeIn"](0.2)["easing"](cc["easeIn"](0x3)));
            F["runAction"](cc["sequence"](cc["delayTime"](0.2),J,cc["callFunc"](function(){
              var hg=hj;
              F["opacity"]=0xff,b["active"]=!0x0,F&&b["removeFromParent"](!0x1),J&&R();
            }
            )));
          }
          else{
            var y=this,x=function(q,W){
              var hT=hj;
              var F=[];
              y['Re'][q]["getFunctionalItems"]()["forEach"](function(b){
                var hu=hT;
                b["symbolIndex"];
              }
              ),N&&F["length"]>0x0&&N(q,W,F);
            }
            ;
            this['Ye']["forEach"](function(q){
              var hr=hj;
              q["setOnScrollerReachesLowestPointCallback"](x);
            }
            );
          }
        }
        ,p["prototype"]["setOnScrollerReachesSlowDownPointCallback"]=function(N){
          var ha=hE;
          this['Ye']["forEach"](function(y){
            var hP=ha;
            y["setOnScrollerReachesSlowDownPointCallback"](N);
          }
          );
        }
        ,p["prototype"]["setReelData"]=function(N){
          var hi=hE;
          this['qe']["setReelData"](N);
        }
        ,p["prototype"]["getSlotItemByReel"]=function(N){
          var hL=hE;
          return this['Re'][N]["getVisibleItems"]();
        }
        ,p["prototype"]["isFreeSpin"]=function(N){
          var F0=hE;
          if("JOdEi"!=="JOdEi"){
            this["setSnapDone"](!0x0);
            var x=this['pi'],q=x["getCount"](this,this['Si']),W=this['vo'];
            W!==q?(this["setMasterControl"](!0x0),q<W?this['mo'](q):(this['do'](q),this["reloadCurrentData"](),this['So']())):this["reloadCurrentData"](),x["didReloadData"]&&x["didReloadData"]();
          }
          else{
            this["slotItemPool"]["isFreeSpin"]=N;
            for(var y=0x0;
            y<this['Re']["length"];
            y++)this['Re'][y]["setIsFreeSpin"](N);
          }
        }
        ,p["prototype"]["scrollerGetStopDistance"]=function(N){
          var F1=hE;
          if("MjRSg"==="SjgIe"){
            var F=this['Xb'][K["toFixed"](this['Zb'],0x2)];
            this["betSizeValue"]=F["betSize"],this["betLevelValue"]=F["betLevel"];
          }
          else{
            var y,x=this['De']["indexOfScroller"](N),q=this['Re'][x],W=this["slotDataHandler"]["isOddItemEmptySlot"]===this["slotDataHandler"]["isPreviousOddItemEmptySlot"]?0x0:0x1;
            return y=N["getRunTimeConfig"]()["maxSpeed"]>0x0?q["getNextBottomIndex"](this['je']+W):q["getNextTopIndex"](this['xe']+W),this['qe']["setReelDataPosition"](x,y),q["getDistanceToIndex"](y);
          }
        }
        ,__decorate([G],p);
      }
      (w["default"]);
      X["default"]=C,cc["_RF"]["pop"]();
    }
    else{
      Q["ellipse"](this,M,X,w,Q),this[S['Oh']]["complex"]=!0x1;
    }
  }

window.__FD_MODULES["MultiplierSlotHelper"]=module.exports;
}).call(this);
