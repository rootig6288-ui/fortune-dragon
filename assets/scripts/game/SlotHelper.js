// Restored from the original Cocos module factory: SlotHelper
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var LR=lf;
  if(!cc["_RF"]["push"](X,"f967cJUpgBPeZxa4E081RBj","SlotHelper")){
    var M={
    }
    ;
    M["value"]=!0x0;
    Object["defineProperty"](A,"__esModule",M),A["SlotState"]=void 0x0;
    var w,Q=require("./SlotItem"),S=require("./SlotItemPool"),I=require("./SlotItemHandler"),R=require("./SlotDataHandler"),Z=require("./BaseScroller"),H=require("./DefaultStartScroller"),G=require("./DefaultStopScroller");
    (function(p){
      var LZ=LR;
      p[p["IDLE"]=0x0]="IDLE",p[p["START"]=0x1]="START",p[p["STOP"]=0x2]="STOP";
    }
    (w=A["SlotState"]||(A["SlotState"]={
    }
    )));
    var O={
    }
    ;
    O["spinType"]=void 0x0;
    O["reelData"]=void 0x0;
    O["symbolSize"]=void 0x0;
    O["numberOfColumn"]=void 0x0;
    O["numberOfRow"]=void 0x0;
    O["normalSymbolSpriteFrame"]=void 0x0;
    O["blurSymbolSpriteFrame"]=void 0x0;
    O["slotViews"]=void 0x0;
    O["slotScrollerController"]=void 0x0;
    O["getSymbolSize"]=void 0x0;
    O["getRandomSymbol"]=void 0x0;
    O["runScroller"]=void 0x0;
    O["topBufferRow"]=0x1;
    O["bottomBufferRow"]=0x1;
    O["normalSymbolScale"]=0x1;
    O["blurSymbolScale"]=0x1;
    O["blurSpeedFactor"]=0.9;
    O["unblurSpeedFactor"]=0.9;
    O["slotItem"]=Q["default"];
    O["startScroller"]=H["default"];
    O["stopScroller"]=G["default"];
    var C=O,Y=(function(){
      var LH=LR;
      if("ajmoT"==="NgpSs"){
        var y=this["generalControllers"],d=y["spinButtonController"],x=y["settingMenuFooterController"];
        d["show"](),N["setSettingMenuButtonsInteractable"](A["settingMenuHelper"],S["gameDataSource"],!0x0),M["settingMenuHelper"]["setHidden"](!0x1),x["returnHolder"]();
      }
      else{
        function y(){
          var LG=LH;
          if("OAjzH"!=="aroHc"){
            this['Le']=void 0x0,this['Pe']=void 0x0,this['We']=void 0x0,this['Ue']=void 0x0,this['ke']=void 0x0,this['je']=void 0x0,this['xe']=void 0x0,this['Re']=void 0x0,this['De']=void 0x0,this['Ke']=void 0x0,this['Ye']=void 0x0,this['qe']=void 0x0,this['Ve']=void 0x0,this['ze']=void 0x0,this['Nf']=void 0x0,this['aS']=void 0x0;
          }
          else{
            var d=this['kc'];
            this['xc']?(this["instantStopScroll"](),this['zc']=C):(d["stopScroll"](),p());
          }
        }
        var p={
        }
        ;
        p["get"]=function(){
          var LO=LH;
          if("aBftx"!=="aBftx"){
            return this['kb'];
          }
          else{
            return this['qe'];
          }
        }
        ;
        p["enumerable"]=!0x1;
        p["configurable"]=!0x0;
        var N={
        }
        ;
        N["get"]=function(){
          return this['Ve'];
        }
        ;
        N["enumerable"]=!0x1;
        N["configurable"]=!0x0;
        return Object["defineProperty"](y["prototype"],"slotDataHandler",p),Object["defineProperty"](y["prototype"],"slotItemPool",N),Object["defineProperty"](y["prototype"],"slotItemHandler",{
          'get':function(){
            var LC=LH;
            if("fbiqk"!=="ntgnZ"){
              return this['ze'];
            }
            else{
              var d={
              }
              ;
              d["error"]=p;
              C=d;
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](y["prototype"],"slotViews",{
          'get':function(){
            var LY=LH;
            if("csRbq"!=="csRbq"){
              this["node"]["off"](cc["Node"]["EventType"]["MOUSE_ENTER"],this["mouseHovered"],this),this["node"]["off"](cc["Node"]["EventType"]["MOUSE_LEAVE"],this["mouseLeave"],this);
            }
            else{
              return this['Re'];
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](y["prototype"],"isSlotViewBlur",{
          'get':function(){
            var Lp=LH;
            if("QqivB"!=="WQAFN"){
              return this['We'];
            }
            else{
              this['sd']=void 0x0;
              var d=this['Ef'];
              this['Ef']=void 0x0,d&&d(),this['hd']&&this['hd'](this['xc']);
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),y["prototype"]["init"]=function(x){
          var LN=LH;
          if("Txkkx"!=="XuPxQ"){
            C["getScroller"]=this["getScroller"]["bind"](this),C["willChangeSlotState"]=this["willChangeSlotState"]["bind"](this),C["onSlotStateEnd"]=this["onScrollerEnd"]["bind"](this),C["slotViewGetItem"]=this["slotViewGetItem"]["bind"](this),C["slotViewReleaseItem"]=this["slotViewReleaseItem"]["bind"](this),C["onScrollerAccelerate"]=this["onScrollerAccelerate"]["bind"](this),C["onScrollerDecelerate"]=this["onScrollerDecelerate"]["bind"](this),C["onScrollerStop"]=this["onScrollerStop"]["bind"](this);
            var q=(x=__assign(__assign({
            }
            ,C),x))["symbolSize"],W=this['Le']=x["numberOfColumn"],F=this['Pe']=x["numberOfRow"],J=this['Re']=x["slotViews"],E=this['De']=x["slotScrollerController"],U=!!x["getSymbolSize"];
            this['Ue']=x["blurSpeedFactor"],this['ke']=x["unblurSpeedFactor"];
            var z=x["topBufferRow"],B=x["bottomBufferRow"];
            this['je']=z*(U?0x2:0x1)+this['Pe'],this['xe']=B*(U?0x2:0x1)+0x1;
            for(var j=this['We']=[],k=0x0;
            k<F;
            k++)j[k]=!0x1;
            (this['Ve']=x["slotItemPool"]?x["slotItemPool"]:new S["default"]())["init"]({
              'slotItem':x["slotItem"],'normalSpriteFrame':x["normalSymbolSpriteFrame"],'blurSpriteFrame':x["blurSymbolSpriteFrame"],'normalScale':x["normalSymbolScale"],'blurScale':x["blurSymbolScale"],'getSymbolZOrder':x["getSymbolZOrder"]}
            ),(this['ze']=x["slotItemHandler"]?x["slotItemHandler"]:new I["default"]())["init"](F),(this['qe']=x["slotDataHandler"]?x["slotDataHandler"]:new R["default"]())["init"]({
              'slotViews':J,'reelData':x["reelData"],'largeSymbolDatas':x["largeSymbolDatas"],'spinType':x["spinType"],'numberOfColumn':W,'numberOfRow':F,'topBufferRow':z,'bottomBufferRow':B,'getSymbolSize':x["getSymbolSize"],'getRandomSymbol':x["getRandomSymbol"]}
            );
            var T=this['Ke']=[],P=this['Ye']=[],L=this["scrollerGetStopDistance"]["bind"](this),v0=this["scrollerScroll"]["bind"](this);
            for(k=0x0;
            k<J["length"];
            k++){
              var v1={
              }
              ;
              v1["functionalRow"]=F;
              v1["symbolSize"]=q;
              v1["getItem"]=x["slotViewGetItem"];
              v1["releaseItem"]=x["slotViewReleaseItem"];
              v1["sortBottomItemToFront"]=x["sortBottomItemToFront"];
              var v2={
              }
              ;
              v2["scrollCallback"]=v0;
              J[k]["init"](v1),(T[k]=new x["startScroller"](__assign(v2,x["startScrollerConfig"])))['on'](Z["SCROLLER_EVENT"]["ACCELERATE"],x["onScrollerAccelerate"]);
              var v3={
              }
              ;
              v3["scrollCallback"]=v0;
              v3["getStopDistance"]=L;
              var v4=P[k]=new x["stopScroller"](__assign(v3,x["stopScrollerConfig"]));
              v4['on'](Z["SCROLLER_EVENT"]["DECELERATE"],x["onScrollerDecelerate"]),v4['on'](Z["SCROLLER_EVENT"]["END"],x["onScrollerStop"]);
            }
            var v5={
            }
            ;
            v5["getScroller"]=x["getScroller"];
            v5["releaseScroller"]=x["releaseScroller"];
            v5["runScroller"]=x["runScroller"];
            v5["willChangeSlotState"]=x["willChangeSlotState"];
            v5["didChangeSlotState"]=x["didChangeSlotState"];
            v5["onSlotStateEnd"]=x["onSlotStateEnd"];
            this['Je'](),E["init"](J,v5),E["setSlotState"](w["IDLE"]);
          }
          else{
            this["preSetMustEmptySlot"](C);
            var v6=this['kc'],v7=this['Yc'](p);
            v6["setReelData"](v7),v6["reloadSlot"]();
          }
        }
        ,y["prototype"]["changeSymbol"]=function(d,x){
          var Ly=LH;
          var q=this['ze']["getSlotItems"](d)[0x0];
          this['Ve']["updateSlotItemSymbolIndex"](q,x);
        }
        ,y["prototype"]["setOnReelStopCallback"]=function(d){
          var Ld=LH;
          if("DMOhM"!=="DMOhM"){
            this["soundEnable"]&&this['Sp']["emit"]("Game.PlayUISound",O["BUTTON_CLICK"]);
          }
          else{
            this['Nf']=d;
          }
        }
        ,y["prototype"]["setOnSlotStopCallback"]=function(d){
          this['aS']=d;
        }
        ,y["prototype"]["setSpinType"]=function(d){
          var Lt=LH;
          if("gNSPe"==="mEVXh"){
            p["setProgress"](N,A);
          }
          else{
            this['qe']["setSpinType"](d);
          }
        }
        ,y["prototype"]["setReelData"]=function(d,x){
          var Lx=LH;
          this['qe']["setReelData"](d,x);
        }
        ,y["prototype"]["updateReelData"]=function(d,x){
          var Lq=LH;
          this['qe']["updateReelData"](d,x);
        }
        ,y["prototype"]["getReelStopPosition"]=function(d){
          var LW=LH;
          if("KQkTB"==="DAymh"){
            var x={
            }
            ;
            x["error"]=p;
            C=x;
          }
          else{
            return this['qe']["getReelDataPosition"](d);
          }
        }
        ,y["prototype"]["getFormattedData"]=function(d){
          var Lh=LH;
          return this['qe']["getFormattedData"](d);
        }
        ,y["prototype"]["overwriteFormattedData"]=function(d,x,q){
          var LF=LH;
          if("YIcLs"!=="YIcLs"){
            'use strict';
            if(!cc["_RF"]["push"](N,"b3a04bieS1EsYWkuqlKhqB3","GameInitializationHandler")){
              var W=W["get"]("bvframework")["GameInitializationHandler"];
              for(var F in W)w["exports"][F]=W[F];
              Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
            }
          }
          else{
            this['qe']["overwriteFormattedData"](d,x,q);
          }
        }
        ,y["prototype"]["reloadSlot"]=function(){
          var Lb=LH;
          for(var d=this['qe'],x=this['Re'],q=0x0,W=this['Re']["length"];
          q<W;
          q++)d["setReelDataPosition"](q,0x0),x[q]["reloadItems"]();
          this['Je']();
        }
        ,y["prototype"]["setFunctionalRow"]=function(d){
          var LJ=LH;
          this['Re']["forEach"](function(x){
            var Lc=LJ;
            return x["setFunctionalRow"](d);
          }
          );
        }
        ,y["prototype"]["setSlotAnchor"]=function(d){
          var Le=LH;
          this['Re']["forEach"](function(x){
            var LE=Le;
            return x["setSlotAnchor"](d);
          }
          );
        }
        ,y["prototype"]["setItemsVisible"]=function(d){
          var LU=LH;
          if("lCTvn"==="XITUz"){
            var F={
            }
            ;
            F["opacity"]=0xff;
            var b={
            }
            ;
            b["easing"]=S["TweenEasingTypes"]["cubicOut"];
            var J={
            }
            ;
            J["opacity"]=0x0;
            this["swGoldenFrameGlow"]["stopAllActions"](),this["swGoldenFrameGlow"]["opacity"]=0x0,cc["tween"](this["swGoldenFrameGlow"])["call"](function(){
              var Lz=LU;
              q["playSfx"](J["GENERAL_AUDIO"]["sureWinHover"]);
            }
            )['to'](0.3,F,b)['to'](0.5,J,{
              'easing':b["TweenEasingTypes"]["sineOut"]}
            )["delay"](0.2)["union"]()["repeatForever"]()["start"]();
          }
          else{
            for(var x,q=[],W=0x1;
            W<arguments["length"];
            W++)q[W-0x1]=arguments[W];
            (x=this['ze'])["getSlotItems"]["apply"](x,__spread(q))["forEach"](function(F){
              var LB=LU;
              return F["visible"]=d;
            }
            );
          }
        }
        ,y["prototype"]["setItemsBlur"]=function(d,x){
          var Lj=LH;
          if("SsEIr"!=="SsEIr"){
            this['qn']&&(this['In']?this['Vn']||(C["stopPropagation"](),this['Jn'](!0x1),this["onClick"](),this["willHideOnceClick"]&&this['Zn']()):p["stopPropagation"]());
          }
          else{
            var q=this['Re'][x];
            this['We'][x]=d;
            for(var W=q["getVisibleItems"](),F=0x0,b=W["length"];
            F<b;
            F++)W[F]["setBlur"](d);
          }
        }
        ,y["prototype"]["getItemsVisible"]=function(){
          var Lk=LH;
          if("QTNyN"==="jdrid"){
            this["attributesForNumberContainer"]=void 0x0;
          }
          else{
            for(var d,x=[],q=0x0;
            q<arguments["length"];
            q++)x[q]=arguments[q];
            var W=[];
            return(d=this['ze'])["getSlotItems"]["apply"](d,__spread(x))["forEach"](function(F){
              var Lg=Lk;
              if("mCcvI"!=="mCcvI"){
                this['Sp']["emit"]("SlotMenu.SetMinimumBetAmount",C),this['kb']=p,this["preCalculateCombination"]();
              }
              else{
                return W["push"](F["visible"]);
              }
            }
            ),W;
          }
        }
        ,y["prototype"]["getItemsWorldPositionAR"]=function(){
          var LT=LH;
          for(var d,x=[],q=0x0;
          q<arguments["length"];
          q++)x[q]=arguments[q];
          var W=cc['v2'](),F=[];
          return(d=this['ze'])["getSlotItems"]["apply"](d,__spread(x))["forEach"](function(b){
            var Lu=LT;
            return F["push"](b["node"]["convertToWorldSpaceAR"](W));
          }
          ),F;
        }
        ,y["prototype"]["scrollerAtIndex"]=function(d){
          var Lr=LH;
          if("PpMcz"!=="ZiDoM"){
            return this['De']["scrollerAtIndex"](d);
          }
          else{
            S[Y['Uh']](),E["node"]=I["node"],R["material"]=Z[H['kh']][0x0];
            for(var b=this["getBuffers"](),J=0x0,E=b["length"];
            J<E;
            J++){
              var U=b[J],z=U["meshbuffer"];
              U['ia'][p[N['vh']]]=U["indiceStart"],y[d['Eh']](U['ia']),z["uploadData"]();
            }
          }
        }
        ,y["prototype"]["indexOfScroller"]=function(d){
          var La=LH;
          return this['De']["indexOfScroller"](d);
        }
        ,y["prototype"]["getSlotState"]=function(){
          var LP=LH;
          return this['De']["getSlotState"]();
        }
        ,y["prototype"]["startScroll"]=function(){
          var Li=LH;
          if("zIQsC"!=="zIQsC"){
            p["push"](N[A]);
          }
          else{
            var d=this['De'];
            d["getSlotState"]()===w["IDLE"]&&(this['qe']["reset"](),d["setSlotState"](w["START"]));
          }
        }
        ,y["prototype"]["stopScroll"]=function(){
          var LL=LH;
          if("OCVAx"==="OCVAx"){
            var d=this['De'];
            d["getSlotState"]()===w["START"]&&d["setSlotState"](w["STOP"]);
          }
          else{
            return this['bn']?this['bn']["multiplierSize"]:[];
          }
        }
        ,y["prototype"]["instantStopScroll"]=function(){
          var v00=LH;
          var d=this['De'];
          d["getSlotState"]()!==w["IDLE"]&&(d["setSlotState"](w["STOP"]),d["endCurrentState"]());
        }
        ,y["prototype"]["setStartScrollerConfig"]=function(d,x){
          var v01=LH;
          this['Ke'][d]["setConfig"](x);
        }
        ,y["prototype"]["setStopScrollerConfig"]=function(d,x){
          var v02=LH;
          this['Ye'][d]["setConfig"](x);
        }
        ,y["prototype"]["updateStartScrollerRunTimeConfig"]=function(d,x){
          var v03=LH;
          this['Ke'][d]["updateRunTimeConfig"](x);
        }
        ,y["prototype"]["updateStopScrollerRunTimeConfig"]=function(d,x){
          var v04=LH;
          if("ZiyOn"!=="ZiyOn"){
            this["pauseUpdate"]||this['Bo']||this["content"]["children"]["length"]&&(this["vertical"]?this["content"]['y']!==this["prevContentY"]&&this['Go']():-0x1*this["content"]['x']!==this["prevContentX"]&&this['To']());
          }
          else{
            this['Ye'][d]["updateRunTimeConfig"](x);
          }
        }
        ,y["prototype"]['Je']=function(){
          var v05=LH;
          var d=this['ze'];
          d["reset"](),this['Re']["forEach"](function(x,q){
            var v06=v05;
            x["getFunctionalItems"]()["forEach"](function(W){
              var v07=v06;
              -0x1!==W["symbolIndex"]&&d["setSlotItem"](q,W);
            }
            );
          }
          );
        }
        ,y["prototype"]["slotViewGetItem"]=function(d,x){
          var v08=LH;
          var q=this['qe']["getItemInfo"](d,x),W=this['Re']["indexOf"](d),F=this['Ve']["getSlotItem"](q["symbolIndex"],this['We'][W]);
          return F["positionIndex"]=q["positionIndex"],F["symbolColumn"]=q["symbolColumn"],F["symbolRow"]=q["symbolRow"],F;
        }
        ,y["prototype"]["slotViewReleaseItem"]=function(d,x){
          var v09=LH;
          this['Ve']["releaseSlotItem"](x);
        }
        ,y["prototype"]["scrollerScroll"]=function(d,x){
          var v0v=LH;
          var q=this['De']["indexOfScroller"](d);
          this['Re'][q]["changePositionY"](x);
        }
        ,y["prototype"]["scrollerGetStopDistance"]=function(d){
          var v0K=LH;
          var x,q=this['De']["indexOfScroller"](d),W=this['Re'][q];
          return x=d["getRunTimeConfig"]()["maxSpeed"]>0x0?W["getNextBottomIndex"](this['je']):W["getNextTopIndex"](this['xe']),this['qe']["setReelDataPosition"](q,x),W["getDistanceToIndex"](x);
        }
        ,y["prototype"]["onScrollerAccelerate"]=function(d){
          var v0D=LH;
          var x=d["speedFactor"],q=this['We'],W=this['De']["indexOfScroller"](d["scroller"]);
          x>this['Ue']&&!q[W]&&this["setItemsBlur"](!0x0,W);
        }
        ,y["prototype"]["onScrollerDecelerate"]=function(d){
          var v0m=LH;
          if("xzLwz"==="xzLwz"){
            var x=d["speedFactor"],q=this['We'],W=this['De']["indexOfScroller"](d["scroller"]);
            x<this['ke']&&q[W]&&this["setItemsBlur"](!0x1,W);
          }
          else{
            var F={
            }
            ;
            F["opacity"]=0x0;
            F["node"]["stopAllActions"](),S["numberHolder"]["stopAllActions"](),cc["tween"](M["node"])['to'](0.3,F)["call"](function(){
              Q&&S();
            }
            )["start"]();
          }
        }
        ,y["prototype"]["onScrollerStop"]=function(d){
          var v0l=LH;
          var x=this['De']["indexOfScroller"](d["scroller"]),q=this['Re'][x],W=this['ze'];
          q["resetPositionIndex"](),q["getFunctionalItems"]()["forEach"](function(b){
            var v0V=v0l;
            if("QHGDx"!=="QHGDx"){
              var J={
              }
              ;
              J["opacity"]=0xaa;
              var E={
              }
              ;
              E["opacity"]=0x0;
              var U={
              }
              ;
              U["opacity"]=0xff;
              var z={
              }
              ;
              z["opacity"]=0x0;
              var B={
              }
              ;
              B["opacity"]=0x0;
              var j={
              }
              ;
              j["opacity"]=0x0;
              var k={
              }
              ;
              k["opacity"]=0x0;
              var g={
              }
              ;
              g["opacity"]=0x0;
              var T={
              }
              ;
              T["opacity"]=0xff;
              var P={
              }
              ;
              P["opacity"]=0x0;
              cc["tween"](this["btnFrameNode"])['to'](0.1,J)['to'](0.4,E)["delay"](0.3)["union"]()["repeatForever"]()["start"](),cc["tween"](this["edgeCircleHolder"])["set"](U)["delay"](0.3)["set"](z)["delay"](0.3)["set"](B)["delay"](0.3)["set"](j)["delay"](0.3)["union"]()["repeatForever"]()["start"](),cc["tween"](this["edgeDiamondHolder"])["set"](k)["delay"](0.3)["set"](g)["delay"](0.3)["set"](T)["delay"](0.3)["set"](P)["delay"](0.3)["union"]()["repeatForever"]()["start"]();
            }
            else{
              -0x1!==b["symbolIndex"]&&W["setSlotItem"](x,b);
            }
          }
          );
          var F=this['Nf'];
          F&&F(x);
        }
        ,y["prototype"]["getScroller"]=function(d,x,q){
          var v0X=LH;
          return q===w["START"]?this['Ke'][d]:q===w["STOP"]?this['Ye'][d]:void 0x0;
        }
        ,y["prototype"]["willChangeSlotState"]=function(d,x){
          var v0A=LH;
          d===w["IDLE"]&&x===w["STOP"]&&this['De']["endCurrentState"]();
        }
        ,y["prototype"]["onScrollerEnd"]=function(d){
          var v0o=LH;
          if("ejHJU"!=="LIkTG"){
            if(d===w["STOP"]){
              this['De']["setSlotState"](w["IDLE"]);
              var x=this['aS'];
              x&&x();
            }
          }
          else{
            return this['I']===O["Running"];
          }
        }
        ,y;
      }
    }
    ());
    A["default"]=Y,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotHelper"]=module.exports;
}).call(this);
