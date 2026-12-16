// Restored from the original Cocos module factory: GridView
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var CZ=lf;
  if(!cc["_RF"]["push"](l,"2a349Sf9h1Dw6gCmtoNZ3ZP","GridView")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./ScrollViewEx"),M=function(I,R,Z){
      var CH=CZ;
      return I["fuzzyEquals"](R,Z);
    }
    ,w=function(I,R){
      var CG=CZ;
      return I["sub"](R)["mag"]();
    }
    ,Q=cc["_decorator"],S=Q["ccclass"],f=(Q["property"],function(I){
      var CC=CZ;
      function R(){
        var CO=m;
        if("wxUKe"!=="wxUKe"){
          return this["disableHover"](),this["node"]["destroy"](),Z.prototype.destroy.call(this);
        }
        else{
          var G=null!==I&&I["apply"](this,arguments)||this;
          return G["autoSnap"]=!0x0,G['vi']={
          }
          ,G['_i']={
          }
          ,G;
        }
      }
      var Z={
      }
      ;
      Z["get"]=function(){
        return this['vi'];
      }
      ;
      Z["enumerable"]=!0x1;
      Z["configurable"]=!0x0;
      var H={
      }
      ;
      H["get"]=function(){
        var CY=CC;
        if("RBskK"!=="RBskK"){
          return 0.5;
        }
        else{
          return this['_i'];
        }
      }
      ;
      H["enumerable"]=!0x1;
      H["configurable"]=!0x0;
      return __extends(R,I),Object["defineProperty"](R["prototype"],"nodePools",Z),Object["defineProperty"](R["prototype"],"templates",H),R["prototype"]["setEstimatedSize"]=function(G){
        var Cp=CC;
        this["vertical"]?this["estimatedHeight"]=G['y']:this["estimatedWidth"]=G['x'];
      }
      ,R["prototype"]["setConstantCellSize"]=function(G,O){
        var CN=CC;
        if("PENKD"!=="vNhlt"){
          var C={
          }
          ;
          C["width"]=G;
          C["height"]=O;
          this["constCellSize"]=C;
        }
        else{
          this['Nf']=Z;
        }
      }
      ,R["prototype"]["setResetFinish"]=function(G){
        var Cy=CC;
        if("omhOT"==="omhOT"){
          this["resetFinish"]=G;
        }
        else{
          var O=this;
          this['fi']=this["fireworkParticle"]["getComponent"]("AnimParticleSystem"),this['oe']=this["bgCloudUpperLeft"][0x0]['x'],this['ce']=this["bgCloudUpperRight"][0x0]['x'],this["upperFrame"]["forEach"](function(C){
            var Cd=Cy;
            O['re']["push"](C['y']);
          }
          ),this['he']=this["lowerFrame"][0x0]['y'],this["dragonChar"]["forEach"](function(C){
            var Ct=Cy;
            O['ae']["push"](C['y']);
          }
          ),this["setBigWinConfig"](Z["BIG_WIN_TIMING"]);
        }
      }
      ,R["prototype"]["setSpawnCell"]=function(G){
        this['io']=G;
      }
      ,R["prototype"]["setRemoveCell"]=function(G){
        this['so']=G;
      }
      ,R["prototype"]["setPullingLeft"]=function(G){
        this['eo']=G;
      }
      ,R["prototype"]["setPullLeftEnd"]=function(G){
        var Cx=CC;
        if("Ncoeb"==="Ncoeb"){
          this['no']=G;
        }
        else{
          vV["getScroller"]=this["getScroller"]["bind"](this),vX["willChangeSlotState"]=this["willChangeSlotState"]["bind"](this),vA["onSlotStateEnd"]=this["onScrollerEnd"]["bind"](this),vo["slotViewGetItem"]=this["slotViewGetItem"]["bind"](this),vM["slotViewReleaseItem"]=this["slotViewReleaseItem"]["bind"](this),vs["onScrollerAccelerate"]=this["onScrollerAccelerate"]["bind"](this),vw["onScrollerDecelerate"]=this["onScrollerDecelerate"]["bind"](this),vQ["onScrollerStop"]=this["onScrollerStop"]["bind"](this);
          var O=(vS=vf(vn({
          }
          ,vI),vR))["symbolSize"],C=this['Le']=vZ["numberOfColumn"],Y=this['Pe']=vH["numberOfRow"],p=this['Re']=vG["slotViews"],N=this['De']=vO["slotScrollerController"],y=!!vC["getSymbolSize"];
          this['Ue']=vY["blurSpeedFactor"],this['ke']=vp["unblurSpeedFactor"];
          var d=vN["topBufferRow"],x=vy["bottomBufferRow"];
          this['je']=d*(y?0x2:0x1)+this['Pe'],this['xe']=x*(y?0x2:0x1)+0x1;
          for(var q=this['We']=[],W=0x0;
          W<Y;
          W++)q[W]=!0x1;
          var F={
          }
          ;
          F["slotItem"]=vq["slotItem"];
          F["normalSpriteFrame"]=vW["normalSymbolSpriteFrame"];
          F["blurSpriteFrame"]=vh["blurSymbolSpriteFrame"];
          F["normalScale"]=vF["normalSymbolScale"];
          F["blurScale"]=vb["blurSymbolScale"];
          F["getSymbolZOrder"]=vJ["getSymbolZOrder"];
          (this['Ve']=vd["slotItemPool"]?vt["slotItemPool"]:new vx["default"]())["init"](F),(this['ze']=vc["slotItemHandler"]?ve["slotItemHandler"]:new vE["default"]())["init"](Y),(this['qe']=vU["slotDataHandler"]?vz["slotDataHandler"]:new vB["default"]())["init"]({
            'slotViews':p,'reelData':vj["reelData"],'largeSymbolDatas':vk["largeSymbolDatas"],'spinType':vg["spinType"],'numberOfColumn':C,'numberOfRow':Y,'topBufferRow':d,'bottomBufferRow':x,'getSymbolSize':vT["getSymbolSize"],'getRandomSymbol':vu["getRandomSymbol"]}
          );
          var b=this['Ke']=[],J=this['Ye']=[],E=this["scrollerGetStopDistance"]["bind"](this),U=this["scrollerScroll"]["bind"](this);
          for(W=0x0;
          W<p["length"];
          W++){
            var z={
            }
            ;
            z["functionalRow"]=Y;
            z["symbolSize"]=O;
            z["getItem"]=KA["slotViewGetItem"];
            z["releaseItem"]=Ko["slotViewReleaseItem"];
            z["sortBottomItemToFront"]=KM["sortBottomItemToFront"];
            var B={
            }
            ;
            B["scrollCallback"]=U;
            p[W]["init"](z),(b[W]=new Ks["startScroller"](Kw(B,KQ["startScrollerConfig"])))['on'](KS["SCROLLER_EVENT"]["ACCELERATE"],Kf["onScrollerAccelerate"]);
            var j={
            }
            ;
            j["scrollCallback"]=U;
            j["getStopDistance"]=E;
            var k=J[W]=new Kn["stopScroller"](KI(j,KR["stopScrollerConfig"]));
            k['on'](KZ["SCROLLER_EVENT"]["DECELERATE"],KH["onScrollerDecelerate"]),k['on'](KG["SCROLLER_EVENT"]["END"],KO["onScrollerStop"]);
          }
          var g={
          }
          ;
          g["getScroller"]=Kv["getScroller"];
          g["releaseScroller"]=KK["releaseScroller"];
          g["runScroller"]=KD["runScroller"];
          g["willChangeSlotState"]=Km["willChangeSlotState"];
          g["didChangeSlotState"]=Kl["didChangeSlotState"];
          g["onSlotStateEnd"]=KV["onSlotStateEnd"];
          this['Je'](),N["init"](p,g),N["setSlotState"](KX["IDLE"]);
        }
      }
      ,R["prototype"]["setPullingRight"]=function(G){
        this['oo']=G;
      }
      ,R["prototype"]["setPullRightEnd"]=function(G){
        var Cq=CC;
        if("JYZtc"!=="BWwAk"){
          this['co']=G;
        }
        else{
          this['oo']=Z;
        }
      }
      ,R["prototype"]["setPullingDown"]=function(G){
        this['ro']=G;
      }
      ,R["prototype"]["setPullDownEnd"]=function(G){
        this['ho']=G;
      }
      ,R["prototype"]["setPullingUp"]=function(G){
        this['ao']=G;
      }
      ,R["prototype"]["setPullUpEnd"]=function(G){
        this['uo']=G;
      }
      ,R["prototype"]["setFocusPoint"]=function(G){
        var CW=CC;
        if("bdLYG"==="bdLYG"){
          switch(G){
            case 0x1:this["focusPoint"]={
            }
            ,this["focusPoint"]["type"]=0x1,this["focusPoint"]["width"]=this["viewSize"]["width"]/0x2,this["focusPoint"]["height"]=this["viewSize"]["height"]/0x2;
            break;
            case 0x2:this["focusPoint"]={
            }
            ,this["focusPoint"]["type"]=0x2,this["focusPoint"]["width"]=this["viewSize"]["width"],this["focusPoint"]["height"]=this["viewSize"]["height"];
            break;
            default:this["focusPoint"]={
            }
            ,this["focusPoint"]["type"]=0x0,this["focusPoint"]["width"]=0x0,this["focusPoint"]["height"]=0x0;
          }
        }
        else{
          var O=Q&&S["rawData"]?f["rawData"]:null,p=M["getSlotItem"](I);
          R["spawnWildItem"](Z,p),H["playAllLines"](O,!0x0,G["settingMenuHelper"]["turboSpinOn"],O);
        }
      }
      ,R["prototype"]["getFocusPoint"]=function(){
        var Ch=CC;
        return this["focusPoint"]||(this["focusPoint"]={
        }
        ,this["focusPoint"]["type"]=0x0,this["focusPoint"]["width"]=0x0,this["focusPoint"]["height"]=0x0),this["focusPoint"];
      }
      ,R["prototype"]["setLayoutSetting"]=function(G){
        var CF=CC;
        this["contentLayout"]=this["content"]["getComponent"](cc["Layout"]),this["layoutSetting"]=this["getLayoutSetting"](),G["spacingLeft"]&&(this["layoutSetting"]["spacingLeft"]=G["spacingLeft"]),G["spacingRight"]&&(this["layoutSetting"]["spacingRight"]=G["spacingRight"]),G["spacingTop"]&&(this["layoutSetting"]["spacingTop"]=G["spacingTop"]),G["spacingBottom"]&&(this["layoutSetting"]["spacingBottom"]=G["spacingBottom"]),G["spacingX"]&&(this["layoutSetting"]["spacingX"]=G["spacingX"]),G["spacingY"]&&(this["layoutSetting"]["spacingY"]=G["spacingY"]),this["contentLayout"]["paddingLeft"]=this["layoutSetting"]["spacingLeft"],this["contentLayout"]["paddingRight"]=this["layoutSetting"]["spacingRight"],this["contentLayout"]["paddingTop"]=this["layoutSetting"]["spacingTop"],this["contentLayout"]["paddingBottom"]=this["layoutSetting"]["spacingBottom"],this["contentLayout"]["spacingX"]=this["layoutSetting"]["spacingX"],this["contentLayout"]["spacingY"]=this["layoutSetting"]["spacingY"];
      }
      ,R["prototype"]["getLayoutSetting"]=function(){
        var Cb=CC;
        var G={
        }
        ;
        G["spacingLeft"]=0x0;
        G["spacingRight"]=0x0;
        G["spacingTop"]=0x0;
        G["spacingBottom"]=0x0;
        G["spacingX"]=0x0;
        G["spacingY"]=0x0;
        return this["layoutSetting"]?this["layoutSetting"]:this["layoutSetting"]=G;
      }
      ,R["prototype"]["getVisibleItems"]=function(){
        var CJ=CC;
        var G=[],O=this["content"]["children"];
        if(O["length"])for(var C=0x0;
        C<O["length"];
        C++)G["push"](O[C]);
        return G;
      }
      ,R["prototype"]["setDataSource"]=function(G){
        var Cc=CC;
        if("NTYUc"!=="pLlzx"){
          var O=this["node"],C=O["width"],Y=O["height"];
          this['lo'](C,Y),G!==this['pi']&&(this['pi']=G);
        }
        else{
          this['Df']=V["NO_FAST_SPIN"],this['Uf']=[];
          for(var p=0x0,N=0x0;
          N<X["SLOT_SIZE"]["column"];
          N++)p<0x2?this['kf'][N]["includes"](A["SLOT_INDEX"]["SCATTER"])&&p++:this['Uf']["push"](N);
          this['Df']=this['Uf']["length"];
        }
      }
      ,R["prototype"]['fo']=function(){
        var Ce=CC;
        if("QaMkG"==="QaMkG"){
          return this['pi'];
        }
        else{
          var G={
          }
          ;
          G['x']=0x320*M+0x36;
          var O={
          }
          ;
          O["easing"]="sineOut";
          cc["Tween"]["stopAllByTarget"](A["progressBarNode"]),cc["tween"](w["progressBarNode"])['to'](0.5,G,O)["call"](function(){
            Q&&S();
          }
          )["start"]();
        }
      }
      ,R["prototype"]['do']=function(G){
        this['vo']=G;
      }
      ,R["prototype"]['_o']=function(){
        var CE=CC;
        if("ZjsFD"!=="ZjsFD"){
          w["active"]&&(M["stopPropagation"](),V['Om']=w["getLocation"]()['x'],Q['Am']=S['x']);
        }
        else{
          return this['vo']||(this['vo']=0x0),this['vo'];
        }
      }
      ,R["prototype"]['yi']=function(){
        var CU=CC;
        var G=this["node"],O=G["width"],C=G["height"];
        this['lo'](O,C),this['po'](this['Si'],this["currentIndex"]);
      }
      ,R["prototype"]['lo']=function(G,O){
        var Cz=CC;
        var C={
        }
        ;
        C["width"]=G;
        C["height"]=O;
        this["viewSize"]=C,this["content"]["parent"]["setContentSize"](G,O);
      }
      ,R["prototype"]['bo']=function(){
        var CB=CC;
        if("mzjGn"!=="jLCRi"){
          return this["viewSize"];
        }
        else{
          H['mS']["fastStop"](),V["horizontalMultiplierHandler"]["fastStop"]();
        }
      }
      ,R["prototype"]["register"]=function(G,O,C){
        var Cj=CC;
        if(this["nodePools"][G]);
        else if(O){
          var Y=new cc["NodePool"](C);
          this["templates"][G]=O,this["nodePools"][G]=Y;
        }
      }
      ,R["prototype"]["reloadData"]=function(){
        var Ck=CC;
        this["setSnapDone"](!0x0);
        var G=this['pi'],O=G["getCount"](this,this['Si']),C=this['vo'];
        C!==O?(this["setMasterControl"](!0x0),O<C?this['mo'](O):(this['do'](O),this["reloadCurrentData"](),this['So']())):this["reloadCurrentData"](),G["didReloadData"]&&G["didReloadData"]();
      }
      ,R["prototype"]["insertItem"]=function(){
      }
      ,R["prototype"]["removeItem"]=function(){
      }
      ,R["prototype"]['po']=function(G,O,C){
        var Cg=CC;
        if(void 0x0===G&&(G=this['Si']),this['bi'](),this['yo'](),this["setMasterControl"](!0x0),this["content"]['y']=0x0,this["content"]['x']=0x0,this["content"]["setContentSize"](0x0,0x0),this["contentLayout"]["paddingTop"]=this["layoutSetting"]["spacingTop"],this["contentLayout"]["paddingBottom"]=this["layoutSetting"]["spacingBottom"],this["contentLayout"]["paddingLeft"]=this["layoutSetting"]["spacingLeft"],this["contentLayout"]["paddingRight"]=this["layoutSetting"]["spacingRight"],this["content"]["children"]["length"])for(var Y=this["content"]["children"]["length"]-0x1;
        Y>=0x0;
        Y--){
          if("DGGHL"==="MpIow"){
            var N={
            }
            ;
            N["after"]=Z;
            this["uiStateMachine"]["exit"](N);
          }
          else{
            var p=this["content"]["children"][Y];
            this['Co'](p);
          }
        }
        this["init"](G,O,!0x1,C);
      }
      ,R["prototype"]["reset"]=function(G,O){
        var CT=CC;
        if("wfsKo"==="wfsKo"){
          void 0x0===G&&(G=this['Si']),this['po'](G,O,this["resetFinish"]);
        }
        else{
          (this["tabBar"]["node"]["active"]||this["bottomNode"]["active"])&&(this["tabBar"]["node"]["active"]=!0x1,this["bottomNode"]["active"]=!0x1,this['af']());
        }
      }
      ,R["prototype"]["init"]=function(G,O,C,Y){
        var Cu=CC;
        var p={
        }
        ;
        p["spacingLeft"]=0x0;
        p["spacingRight"]=0x0;
        p["spacingTop"]=0x0;
        p["spacingBottom"]=0x0;
        p["spacingX"]=0x0;
        p["spacingY"]=0x0;
        void 0x0===O&&(O=0x0),void 0x0===C&&(C=!0x0),this["layoutSetting"]||this["setLayoutSetting"](p);
        var N=this['pi'];
        this["isDynamicSize"]=!!N["getCellSize"],this["isPreCalculateSize"]=!(!this["constCellSize"]&&!this["isDynamicSize"]),this["isPreCalculateSize"]||(O=0x0),this["originalElastic"]=this["elastic"],this["currentIndex"]=O,this["currentTarget"]=O,this["requestSnap"]=!0x1,this["setMasterControl"](!0x1),this["contentLayout"]=this["content"]["getComponent"](cc["Layout"]),this["setSnapDone"](!0x0),this["snapPause"]=!0x1,this["outerCellsMatrix"]=[],this['Si']=G,this["pauseUpdate"]=!0x1,this["pullDir"]=null,this["prevContentY"]=this["content"]['y'],this["prevContentX"]=-0x1*this["content"]['x'],this['Ii'](),this['do'](N["getCount"](this,this['Si'])),this["vertical"]?(this["contentLayout"]["startAxis"]=0x0,this["content"]["width"]=this["viewSize"]["width"],this['Mo'](0x0,O,this["viewSize"]["height"],C,Y)):(this["contentLayout"]["startAxis"]=0x1,this["content"]["height"]=this["viewSize"]["height"],this['Io'](0x0,O,this["viewSize"]["width"],C,Y));
      }
      ,R["prototype"]["scrollTo"]=function(G,O){
        var Cr=CC;
        var C=this;
        if(void 0x0===O&&(O=!0x0),!(G>=this['vo']))if(!this["isPreCalculateSize"]||O){
          if("nmrEB"==="nmrEB"){
            if(this["vertical"]){
              var Y=this['Oo'](G);
              if(null!==Y){
                var p=this["getFocusPoint"]();
                this["currentIndex"]=G,0x1===p["type"]?this["target"]=this['Ao'](Y)-this["outerCellsMatrix"][Y]["height"]-p["height"]+this["outerCellsMatrix"][Y][0x0]["height"]/0x2:this["target"]=this['Ao'](Y)-this["outerCellsMatrix"][Y]["height"]-this["layoutSetting"]["spacingTop"];
                var N=this["content"]["height"]-this["viewSize"]["height"];
                this["target"]<0x0?this["target"]=0x0:this["target"]>N&&(this["target"]=N);
              }
              else this["target"]=this["estimatedHeight"],this["suddenStopIndex"]=G;
            }
            else{
              if("janGO"==="janGO"){
                var y=this['Oo'](G);
                if(null!==y){
                  if("rORNN"==="rORNN"){
                    p=this["getFocusPoint"](),this["currentIndex"]=G,0x1===p["type"]?this["target"]=this['wo'](y)-this["outerCellsMatrix"][y]["width"]-p["width"]+this["outerCellsMatrix"][y][0x0]["width"]/0x2:this["target"]=this['wo'](y)-this["outerCellsMatrix"][y]["width"]-this["layoutSetting"]["spacingLeft"];
                    var d=this["content"]["width"]-this["viewSize"]["width"];
                    this["target"]<0x0?this["target"]=0x0:this["target"]>d&&(this["target"]=d);
                  }
                  else{
                    var x=V["shift"]();
                    this["displayController"]["displayNumber"](X,!0x1,function(){
                      x['XM'](x);
                    }
                    );
                  }
                }
                else this["target"]=this["estimatedWidth"],this["suddenStopIndex"]=G;
              }
              else{
                N["setProgressVisible"](!0x0),this['mu']=M;
                var x={
                  'bundle':C,'progressCallback':w,'retryHandling':this['Au']["bind"](this),'retryingCallback':this['wu']["bind"](this),'retryMessage':Q["I18n"]['t']("General.ResourceRetryMessage")}
                ;
                this['pu']["loadBundle"](x)["then"](S);
              }
            }
            this["lerpSpeed"]=0xa,this["setSnapDone"](!0x1);
          }
          else{
            var x=A,q=void 0x0,W=function(){
              var Ca=Cr;
              x["off"]("loaderror",q),x&&q();
            }
            ;
            q=function(F,b){
              var CP=Cr;
              x["off"]("load",W),x&&q(b);
            }
            ,x["once"]("load",W),x["once"]("loaderror",q),x["load"]();
          }
        }
        else this['po'](this['Si'],G,function(){
          var Ci=Cr;
          if("zAEeQ"!=="zAEeQ"){
            void 0x0===Q&&(S=f["SOUND"]);
            var x={
              'preload':!0x1,'src':p(I),'mute':!0x0,'sprite':R}
            ;
            return'1'===Z["cs_Launch"]["noAudio"]?new H["default"](x):new G["default"](x,O);
          }
          else{
            C["snapFinish"]&&C["snapFinish"](G);
          }
        }
        );
      }
      ,R["prototype"]["stopUpdate"]=function(){
        var CL=CC;
        this["setMasterControl"](!0x0);
      }
      ,R["prototype"]["resumeUpdate"]=function(){
        var Y0=CC;
        if("YlGZE"!=="YlGZE"){
          var G=this,O=this['Op'];
          var C={
          }
          ;
          C["opacity"]=0x0;
          this['Op']=void 0x0,O&&O(),cc["Tween"]["stopAllByTarget"](this["featureBuyToast"]),cc["tween"](this["featureBuyToast"])['to'](0.3,C)["call"](function(){
            G['Op']=void 0x0;
          }
          )["start"]();
        }
        else{
          this["pauseUpdate"]&&(this["setMasterControl"](!0x1),this["pullDir"]=null,this["pauseUpdate"]=!0x1);
        }
      }
      ,R["prototype"]["setMasterControl"]=function(G){
        var Y1=CC;
        if("ISnKB"!=="XFUcj"){
          this['Bo']=G;
        }
        else{
          H&&V();
        }
      }
      ,R["prototype"]['Ho']=function(){
        var Y2=CC;
        if("eMjdQ"==="jABnE"){
          var G=this['kd'];
          this['kd']=null,G&&G();
        }
        else{
          this["pauseUpdate"]||this['Bo']||this["content"]["children"]["length"]&&(this["vertical"]?this["content"]['y']!==this["prevContentY"]&&this['Go']():-0x1*this["content"]['x']!==this["prevContentX"]&&this['To']());
        }
      }
      ,R["prototype"]['Ao']=function(G){
        var Y3=CC;
        if("DbkEu"==="IcfHT"){
          this['sd']=void 0x0,this['hd']&&this['hd']();
        }
        else{
          if(this["outerCellsMatrix"][G]&&this["outerCellsMatrix"][G]["totalHeight"])return this["outerCellsMatrix"][G]["totalHeight"];
          for(var O=this["layoutSetting"]["spacingTop"],C=0x0;
          C<=G;
          C++){
            if(O+=this["outerCellsMatrix"][C]["height"],C===G)return this["outerCellsMatrix"][G]["totalHeight"]=O,O;
            O+=this["layoutSetting"]["spacingY"];
          }
        }
      }
      ,R["prototype"]['wo']=function(G){
        var Y4=CC;
        if(this["outerCellsMatrix"][G]&&this["outerCellsMatrix"][G]["totalWidth"])return this["outerCellsMatrix"][G]["totalWidth"];
        for(var O=this["layoutSetting"]["spacingLeft"],C=0x0;
        C<=G;
        C++){
          if("otxtU"!=="otxtU"){
            var Y=H["get"]("automation")&&p["get"]("automation")["GameData"];
            var p={
            }
            ;
            p["displayState"]="CollectButtonShown";
            Y&&Y["emit"]("TotalWin",p);
          }
          else{
            if(O+=this["outerCellsMatrix"][C]["width"],C===G)return this["outerCellsMatrix"][G]["totalWidth"]=O,O;
            O+=this["layoutSetting"]["spacingX"];
          }
        }
      }
      ,R["prototype"]['No']=function(){
        var Y5=CC;
        if(this["vertical"]){
          if("MKQfk"==="MFQWw"){
            var F={
            }
            ;
            F["displayState"]="DidUpdate";
            F["effectType"]="BigWin";
            A["emitGameEffectStateChangedEvent"](F),N["skipAnimationActive"](),M["scheduleOnce"](C['ft'],w["config"]["DISMISS_BIG_WIN_DELAY"]);
          }
          else{
            if(this['Eo']()<this['Lo'])return 0x0;
            if(this['Po']()>this['Ro']){
              var G=this["content"]["children"]["length"]-0x1;
              return this["content"]["children"][G]["row"];
            }
            for(var O=0x0,C=0x0,Y=this["content"]["height"],p=null,N=0x0;
            N<this["content"]["children"]["length"];
            N++)if(p!=this["content"]["children"][N]["row"]){
              if("YyGHh"==="XxpSO"){
                var F={
                }
                ;
                F["setting_menu"]=S["settingMenuHelper"]["path"]+("prefab/setting_menu/setting_menu");
                F["setting_menu_auto_spin_button"]=f["settingMenuHelper"]["path"]+("prefab/others/spin_options_button");
                F["setting_menu_more_menu_button"]=p["settingMenuHelper"]["path"]+("prefab/others/more_menu_button");
                F["setting_menu_setting_button"]=I["settingMenuHelper"]["path"]+("prefab/others/sound_button");
                F["setting_menu_minus_bet_button"]=R["settingMenuHelper"]["path"]+("prefab/others/minus_bet_button");
                F["setting_menu_plus_bet_button"]=Z["settingMenuHelper"]["path"]+("prefab/others/plus_bet_button");
                F["setting_menu_turbo_spin_button"]=H["settingMenuHelper"]["path"]+("prefab/others/turbo_spin_button");
                var b=F;
                var J={
                }
                ;
                J["name"]="setting_menu_locale";
                J["url"]=O["settingMenuHelper"]["path"]+("texture/hd/setting_menu_locale");
                J["type"]=cc["SpriteAtlas"];
                J["isLocalized"]=!0x0;
                G["customAssetConfig"]["push"](J),C["keys"](b)["forEach"](function(E){
                  var Y6=Y5;
                  b["customAssetConfig"]["push"]({
                    'name':E,'url':b[E],'type':cc["Prefab"],'isLocalized':!0x1}
                  );
                }
                );
              }
              else{
                p=this["content"]["children"][N]["row"];
                var y=this['Ao'](p)-this["outerCellsMatrix"][p]["height"]-this["layoutSetting"]["spacingTop"];
                if((C=Math["abs"](y-this["content"]['y']))>=Y)return O;
                O=p,Y=C;
              }
            }
            return O;
          }
        }
        if(this['Do']()>this['Uo'])return 0x0;
        if(this['ko']()<this['jo'])return G=this["content"]["children"]["length"]-0x1,this["content"]["children"][G]["col"];
        var d=0x0,x=0x0,q=(Y=this["content"]["width"],null);
        for(N=0x0;
        N<this["content"]["children"]["length"];
        N++)if(q!=this["content"]["children"][N]["col"]){
          q=this["content"]["children"][N]["col"];
          var W=this['wo'](q)-this["outerCellsMatrix"][q]["width"]-this["layoutSetting"]["spacingLeft"];
          if((x=Math["abs"](W- -0x1*this["content"]['x']))>=Y)return d;
          d=q,Y=x;
        }
        return d;
      }
      ,R["prototype"]['xo']=function(){
        var Y7=CC;
        if(this["elastic"]=this["originalElastic"],!this['Bo']&&this["requestSnap"]&&this["content"]["children"]["length"]){
          if(this["vertical"]){
            if("VIVdb"==="hjzBO"){
              var F=S['wp'],b=f['fs'],J=E["ssaw"],E=I['gm'],U=R["twb"],z=Z['it'],B=H['mf'],j=G["swf"];
              this['an']=F?new O["WinLinesModel"](F):void 0x0,this['un']=b?new C(b):void 0x0,this['ln']=J,this['dn']=E,this['vn']=U,this['_n']=null!=j?j:0x0,this['pn']=z,this['bn']=B?new Y(B):void 0x0,this['mn']();
            }
            else{
              var G=this["getFocusPoint"]();
              this["requestSnap"]=!0x1;
              var O=this['No']();
              this["currentTarget"]=O,this["currentIndex"]=this["outerCellsMatrix"][O][0x0]?this["outerCellsMatrix"][O][0x0]["zIndex"]:null,0x1===G["type"]?this["target"]=this['Ao'](O)-this["outerCellsMatrix"][O]["height"]-G["height"]+this["outerCellsMatrix"][O][0x0]["height"]/0x2:this["target"]=this['Ao'](O)-this["outerCellsMatrix"][O]["height"]-this["layoutSetting"]["spacingTop"];
              var C=this["content"]["height"]-this["viewSize"]["height"];
              C<0x0&&(C=0x0),this["target"]<=0x0?this["target"]=0x0:this["target"]>=C&&(this["target"]=C);
            }
          }
          else{
            G=this["getFocusPoint"](),this["requestSnap"]=!0x1;
            var Y=this['No']();
            this["currentTarget"]=Y,this["currentIndex"]=this["outerCellsMatrix"][Y][0x0]?this["outerCellsMatrix"][Y][0x0]["zIndex"]:null,0x1===G["type"]?this["target"]=this['wo'](Y)-this["outerCellsMatrix"][Y]["width"]-G["width"]+this["outerCellsMatrix"][Y][0x0]["width"]/0x2:this["target"]=this['wo'](Y)-this["outerCellsMatrix"][Y]["width"]-this["layoutSetting"]["spacingLeft"];
            var p=this["content"]["width"]-this["viewSize"]["width"];
            p<0x0&&(p=0x0),this["target"]<=0x0?this["target"]=0x0:this["target"]>=p&&(this["target"]=p);
          }
          this["lerpSpeed"]=0x5,this["setSnapDone"](!0x1);
        }
      }
      ,R["prototype"]['Go']=function(){
        var Y8=CC;
        var G=this["content"]['y'],O=this["content"]["children"][0x0],C=this["content"]["children"][this["content"]["children"]["length"]-0x1],Y=O["row"],p=C["row"],N=this['Ao'](p)-this["viewSize"]["height"];
        if(this["prevContentY"]>G){
          var y=O["zIndex"],d=G-this["contentLayout"]["paddingTop"]+this["layoutSetting"]["spacingY"];
          if(0x0>d&&this['Wo'](Y-0x1,y-0x1,d),p>0x0&&this["outerCellsMatrix"][p-0x1]&&this["outerCellsMatrix"][p-0x1][0x0]){
            if("nBOlw"!=="zCgwU"){
              var x=G-N+this["layoutSetting"]["spacingY"]+this["outerCellsMatrix"][p]["height"];
              x<0x0&&this['Fo'](p,x,N);
            }
            else{
              var b,J;
              if(b=this['$i'](),J=cc['v2'](0x0,0x0),0.0001,!b["fuzzyEquals"](J,0.0001))return this['ss'](),this["unschedule"](this['Xi']),this['Zi']=!0x1,void this['Ki']();
              this['Ji']+=Z,this['Ji']>0.1&&(this['es'](),this["unschedule"](this['Xi']),this['Zi']=!0x1,this['Ki']());
            }
          }
        }
        else{
          var q=C["zIndex"],W=G-N;
          if(0x0<W&&this['Vo'](p+0x1,0x0,q+0x1,W),Y<this["outerCellsMatrix"]["length"]-0x1&&this["outerCellsMatrix"][Y+0x1]&&this["outerCellsMatrix"][Y+0x1][0x0]){
            var F=G-this["contentLayout"]["paddingTop"]-this["outerCellsMatrix"][Y]["height"];
            0x0<F&&this['zo'](Y,F);
          }
        }
        this["prevContentY"]=G;
      }
      ,R["prototype"]['To']=function(){
        var Y9=CC;
        var G=-0x1*this["content"]['x'],O=this["content"]["children"][0x0],C=this["content"]["children"][this["content"]["children"]["length"]-0x1],Y=O["col"],p=C["col"],N=this['wo'](p)-this["viewSize"]["width"];
        if(this["prevContentX"]>G){
          var y=O["zIndex"],d=G-this["contentLayout"]["paddingLeft"]+this["layoutSetting"]["spacingX"];
          if(0x0>d&&this['qo'](Y-0x1,y-0x1,d),p>0x0&&this["outerCellsMatrix"][p-0x1]&&this["outerCellsMatrix"][p-0x1][0x0]){
            if("qmFma"!=="qmFma"){
              Q[S["DEFAULT"]=0x0]="DEFAULT",f[p["SOUND_ON"]=0x1]="SOUND_ON",I[R["SOUND_OFF"]=0x2]="SOUND_OFF",Z[H["OFFER_SOUND_ON"]=0x3]="OFFER_SOUND_ON",G[O["OFFER_SOUND_OFF"]=0x4]="OFFER_SOUND_OFF";
            }
            else{
              var x=G-N+this["layoutSetting"]["spacingX"]+this["outerCellsMatrix"][p]["width"];
              x<0x0&&this['Ko'](p,x,N);
            }
          }
        }
        else{
          var q=C["zIndex"],W=G-N;
          if(0x0<W&&this['Yo'](0x0,p+0x1,q+0x1,W),Y<this["outerCellsMatrix"]["length"]-0x1&&this["outerCellsMatrix"][Y+0x1]&&this["outerCellsMatrix"][Y+0x1][0x0]){
            if("LwWEC"==="LwWEC"){
              var F=G-this["contentLayout"]["paddingLeft"]-this["outerCellsMatrix"][Y]["width"];
              0x0<F&&this['Jo'](Y,F);
            }
            else{
              return 0x0===C||0x1===w?Q:S*f*((p+0x1)*I-R);
            }
          }
        }
        this["prevContentX"]=G;
      }
      ,R["prototype"]['Qo']=function(){
        var Yv=CC;
        if("qfbyK"==="srpLx"){
          H["setOnScrollerReachesBouncePointCallback"](V);
        }
        else{
          for(var G,O,C=this["layoutSetting"],Y=C["spacingX"],p=C["spacingLeft"]+C["spacingRight"],N=0x0,y=0x0,d=0x0,x=this['vo'];
          N<x;
          ){
            if(this["isDynamicSize"]){
              if("PkvjZ"==="cEWlb"){
                if(!W||!w["length"]||Q["length"]<=0x0)return null;
                for(var W=0x0;
                W<S["length"];
                W++){
                  var F=Z[W];
                  F['x']=0x0,F['y']=H-F["height"]*F["anchorY"],G-=F["height"];
                }
                return R;
              }
              else{
                var q=this['pi']["getCellSize"](N);
                G=q["width"]+Y,O=q["height"];
              }
            }
            else G=this["constCellSize"]["width"]+Y,O=this["constCellSize"]["height"];
            this["outerCellsMatrix"][y]||(this["outerCellsMatrix"][y]={
            }
            ,this["outerCellsMatrix"][y][d]=null,this["outerCellsMatrix"][y]["itemCount"]=0x0,this["outerCellsMatrix"][y]["height"]=0x0,this["outerCellsMatrix"][y]["freeWidth"]=this["viewSize"]["width"]-p,this["freeWidth"]=this["viewSize"]["width"]-p),this["freeWidth"]-G>=0x0?(this["outerCellsMatrix"][y]["height"]=Math["max"](O,this["outerCellsMatrix"][y]["height"]),this["outerCellsMatrix"][y][d]=null,this["freeWidth"]-=G,d+=0x1,this["outerCellsMatrix"][y]["itemCount"]=d,N++):this["freeWidth"]+Y-G>=0x0?(this["outerCellsMatrix"][y]["height"]=Math["max"](O,this["outerCellsMatrix"][y]["height"]),this["outerCellsMatrix"][y][d]=null,this["freeWidth"]-=G,d+=0x1,this["outerCellsMatrix"][y]["itemCount"]=d,N++):(y+=0x1,d=0x0);
          }
          this["freeWidth"]=void 0x0,this['Zo']();
        }
      }
      ,R["prototype"]['Xo']=function(){
        var YK=CC;
        for(var G,O,C=this["layoutSetting"],Y=C["spacingY"],p=C["spacingTop"]+C["spacingBottom"],N=0x0,y=0x0,d=0x0,x=this['vo'];
        N<x;
        ){
          if(this["isDynamicSize"]){
            var q=this['pi']["getCellSize"](N);
            G=q["width"],O=q["height"]+Y;
          }
          else G=this["constCellSize"]["width"],O=this["constCellSize"]["height"]+Y;
          this["outerCellsMatrix"][d]||(this["outerCellsMatrix"][d]={
          }
          ,this["outerCellsMatrix"][d][y]={
          }
          ,this["outerCellsMatrix"][d]["itemCount"]=0x0,this["outerCellsMatrix"][d]["width"]=0x0,this["outerCellsMatrix"][d]["freeHeight"]=this["viewSize"]["height"]-p,this["freeHeight"]=this["viewSize"]["height"]-p),this["freeHeight"]-O>=0x0?(this["outerCellsMatrix"][d]["width"]=Math["max"](G,this["outerCellsMatrix"][d]["width"]),this["outerCellsMatrix"][d][y]=null,this["freeHeight"]-=O,y+=0x1,this["outerCellsMatrix"][d]["itemCount"]=y,N++):this["freeHeight"]+this["layoutSetting"]["spacingY"]-O>=0x0?(this["outerCellsMatrix"][d]["width"]=Math["max"](G,this["outerCellsMatrix"][d]["width"]),this["outerCellsMatrix"][d][y]=null,this["freeHeight"]-=O,y+=0x1,this["outerCellsMatrix"][d]["itemCount"]=y,N++):(d+=0x1,y=0x0);
        }
        this["freeHeight"]=void 0x0,this['$o']();
      }
      ,R["prototype"]['tc']=function(G,O,C){
        var YD=CC;
        if("wRXFO"==="wRXFO"){
          this["lastContentY"]=this["content"]['y'];
          for(var Y,p,N=this["layoutSetting"],y=N["spacingX"],x=N["spacingY"],q=N["spacingLeft"]+N["spacingRight"],W=G,F=0x0,b=this['vo'],J=0x0;
          O<b;
          ){
            if(this["isDynamicSize"]){
              if("NCvsU"==="NCvsU"){
                var E=this['pi']["getCellSize"](O);
                Y=E["width"]+y,p=E["height"];
              }
              else{
                var B=this['De'];
                B["getSlotState"]()!==V["SlotState"]["IDLE"]&&(B["setSlotState"](X["SlotState"]["STOP"],A),B["endCurrentState"]());
              }
            }
            else Y=this["constCellSize"]["width"]+y,p=this["constCellSize"]["height"];
            if(!(C>0x0))return;
            if(this["outerCellsMatrix"][W]||(this["outerCellsMatrix"][W]={
            }
            ,this["outerCellsMatrix"][W][F]=null,this["outerCellsMatrix"][W]["itemCount"]=0x0,this["outerCellsMatrix"][W]["height"]=0x0,this["outerCellsMatrix"][W]["freeWidth"]=this["viewSize"]["width"]-q),this["outerCellsMatrix"][W]["freeWidth"]-Y>=0x0){
              if("CpiIy"!=="CpiIy"){
                C['Sv']&&w['Sv'](),Q['Sv']=void 0x0;
                var B=S["wildSpine"]["setAnimation"](0x0,J["SPINE_ANIME"]["WIN"],!0x1);
                p['mv']=I["delayCallback"](B["animation"]["duration"])(R);
              }
              else{
                this["outerCellsMatrix"][W]["height"]=Math["max"](p,this["outerCellsMatrix"][W]["height"]);
                var U=this['pi']["getItem"](this,O,this['Si']);
                this['ic'](U,W,F,O),this["outerCellsMatrix"][W]["freeWidth"]-=Y,F+=0x1,this["outerCellsMatrix"][W]["itemCount"]=F,O++;
              }
            }
            else if(this["outerCellsMatrix"][W]["freeWidth"]+y-Y>=0x0)this["outerCellsMatrix"][W]["height"]=Math["max"](p,this["outerCellsMatrix"][W]["height"]),U=this['pi']["getItem"](this,O,this['Si']),this['ic'](U,W,F,O),this["outerCellsMatrix"][W]["freeWidth"]-=Y,F+=0x1,this["outerCellsMatrix"][W]["itemCount"]=F,O++;
            else{
              var z=(C-=J)-(this["outerCellsMatrix"][W]["height"]+x);
              z>0x0?C=z:z+x>0x0?(C=z+x,J=x):C=z,W+=0x1,F=0x0;
            }
          }
        }
        else{
          var B=this["node"]["width"],j=this["node"]["height"];
          for(this["view"]["setContentSize"](B,j),this["content"]["width"]=B;
          this['Ga']();
          )this['Ta']();
          for(;
          this['Na']();
          )this['Ea']();
          for(;
          this['La']();
          )this['Pa']();
          for(;
          this['Ra']();
          )this['Da']();
        }
      }
      ,R["prototype"]['sc']=function(G,O,C){
        var Ym=CC;
        if("mLfIK"!=="mLfIK"){
          return this["scrollers"][Z];
        }
        else{
          this["lastContentX"]=-0x1*this["content"]['x'];
          for(var Y,p,N=this["layoutSetting"],y=N["spacingX"],x=N["spacingY"],q=N["spacingTop"]+N["spacingBottom"],W=0x0,F=G,b=this['vo'],J=0x0;
          O<b;
          ){
            if(this["isDynamicSize"]){
              var E=this['pi']["getCellSize"](O);
              Y=E["width"],p=E["height"]+x;
            }
            else Y=this["constCellSize"]["width"],p=this["constCellSize"]["height"]+x;
            if(!(C>0x0))return void this["setMasterControl"](!0x1);
            if(this["outerCellsMatrix"][F]||(this["outerCellsMatrix"][F]={
            }
            ,this["outerCellsMatrix"][F][W]={
            }
            ,this["outerCellsMatrix"][F]["itemCount"]=0x0,this["outerCellsMatrix"][F]["width"]=0x0,this["outerCellsMatrix"][F]["freeHeight"]=this["viewSize"]["height"]-q),this["outerCellsMatrix"][F]["freeHeight"]-p>=0x0){
              if("lHgCU"!=="lHgCU"){
                var B=V["get"]("bvframework")["GameTitle"];
                for(var j in B)X["exports"][j]=B[j];
                A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
              }
              else{
                this["outerCellsMatrix"][F]["width"]=Math["max"](Y,this["outerCellsMatrix"][F]["width"]);
                var U=this['pi']["getItem"](this,O,this['Si']);
                this['ic'](U,W,F,O),this["outerCellsMatrix"][F]["freeHeight"]-=p,W+=0x1,this["outerCellsMatrix"][F]["itemCount"]=W,O++;
              }
            }
            else if(this["outerCellsMatrix"][F]["freeHeight"]+x-p>=0x0)this["outerCellsMatrix"][F]["width"]=Math["max"](Y,this["outerCellsMatrix"][F]["width"]),U=this['pi']["getItem"](this,O,this['Si']),this['ic'](U,W,F,O),this["outerCellsMatrix"][F]["freeHeight"]-=p,W+=0x1,this["outerCellsMatrix"][F]["itemCount"]=W,O++;
            else{
              if("ABZId"==="ABZId"){
                var z=(C-=J)-(this["outerCellsMatrix"][F]["width"]+y);
                z>0x0?C=z:z+y>0x0?(C=z+y,J=y):C=z,F+=0x1,W=0x0;
              }
              else{
                return this['LM'];
              }
            }
          }
          this["setMasterControl"](!0x1);
        }
      }
      ,R["prototype"]['ec']=function(G,O,C){
        var Yl=CC;
        var Y=this['Oo'](G),p=this['nc'](Y),N=this['Ao'](Y)-this["outerCellsMatrix"][Y]["height"];
        this['Eo']()<this['Lo']?this["target"]=0x0:this['Po']()>this['Ro']?this["target"]=this["content"]["height"]+this['Ro']:this["target"]=N-this["layoutSetting"]["spacingTop"],this["content"]['y']=this["target"],this["contentLayout"]["paddingTop"]=N,this["contentLayout"]["paddingBottom"]=this["layoutSetting"]["spacingBottom"],this["contentLayout"]["updateLayout"](),this['tc'](Y,p,O);
        var y=this["content"]['y']-N;
        y<0x0?this['Wo'](Y-0x1,p-0x1,y,C):C&&C(),this["setMasterControl"](!0x1);
      }
      ,R["prototype"]['oc']=function(G,O,C){
        var YV=CC;
        var Y=this['Oo'](G),p=this['nc'](Y),N=-0x1*(this['wo'](Y)-this["outerCellsMatrix"][Y]["width"]);
        this['Do']()>this['Uo']?this["target"]=0x0:this['ko']()<this['jo']?this["target"]=-0x1*(this["content"]["width"]-this['jo']):this["target"]=N+this["layoutSetting"]["spacingLeft"],this["content"]['x']=this["target"],this["contentLayout"]["paddingLeft"]=-N,this["contentLayout"]["paddingRight"]=this["layoutSetting"]["spacingRight"],this["contentLayout"]["updateLayout"](),this['sc'](Y,p,O);
        var y=-0x1*this["content"]['x']+N;
        y<0x0?this['qo'](Y-0x1,p-0x1,y,C):C&&C(),this["setMasterControl"](!0x1);
      }
      ,R["prototype"]['Mo']=function(G,O,C,Y,N){
        var YX=CC;
        if("QBasP"!=="QBasP"){
          return Z["markForRender"](!0x0);
        }
        else{
          if(void 0x0===Y&&(Y=!0x0),this['vo'])if(this["isPreCalculateSize"]&&!Y)this['Qo'](),this['ec'](O,C,N);
          else{
            this["lastContentY"]=this["content"]['y'];
            for(var y=this["layoutSetting"],x=y["spacingX"],q=y["spacingY"],W=y["spacingLeft"]+y["spacingRight"],F=G,b=0x0,J=void 0x0,E=void 0x0,U=void 0x0,z=this['vo'],B=0x0;
            O<z;
            ){
              if("XPVZC"==="HWnIM"){
                var k=this['pi']["getItem"](this,A);
                k["listViewIndex"]=y,this["content"]["addChild"](k),M["push"](k),C+=k["height"],w++;
              }
              else{
                if(E=(J=this['pi']["getItem"](this,O,this['Si']))["width"]+x,U=J["height"],!(C>0x0))return this['Zo'](),this['Oi'](J),void this["setMasterControl"](!0x1);
                if(this["outerCellsMatrix"][F]||(this["outerCellsMatrix"][F]={
                }
                ,this["outerCellsMatrix"][F][b]=null,this["outerCellsMatrix"][F]["itemCount"]=0x0,this["outerCellsMatrix"][F]["height"]=0x0,this["outerCellsMatrix"][F]["freeWidth"]=this["viewSize"]["width"]-W),this["outerCellsMatrix"][F]["freeWidth"]-E>=0x0)this["outerCellsMatrix"][F]["height"]=Math["max"](U,this["outerCellsMatrix"][F]["height"]),this['ic'](J,F,b,O),this["outerCellsMatrix"][F]["freeWidth"]-=E,b+=0x1,this["outerCellsMatrix"][F]["itemCount"]=b,O++,this['Zo']();
                else if(this["outerCellsMatrix"][F]["freeWidth"]+x-E>=0x0)this["outerCellsMatrix"][F]["height"]=Math["max"](U,this["outerCellsMatrix"][F]["height"]),this['ic'](J,F,b,O),this["outerCellsMatrix"][F]["freeWidth"]-=E,b+=0x1,this["outerCellsMatrix"][F]["itemCount"]=b,O++,this['Zo']();
                else{
                  var j=(C-=B)-(this["outerCellsMatrix"][F]["height"]+q);
                  j>0x0?C=j:j+q>0x0?(C=j+q,B=q):C=j,this['Zo'](),this['Oi'](J),F+=0x1,b=0x0;
                }
              }
            }
            this["setMasterControl"](!0x1);
          }
          else N&&N();
        }
      }
      ,R["prototype"]['Io']=function(G,O,C,Y,N){
        var YA=CC;
        if(this['vo'])if(this["isPreCalculateSize"]&&!Y)this['Xo'](),this['oc'](O,C,N);
        else{
          this["lastContentX"]=-0x1*this["content"]['x'];
          for(var y=this["layoutSetting"],x=y["spacingX"],q=y["spacingY"],W=y["spacingTop"]+y["spacingBottom"],F=0x0,b=G,J=void 0x0,E=void 0x0,U=void 0x0,z=this['vo'],B=0x0;
          O<z;
          ){
            if(E=(J=this['pi']["getItem"](this,O,this['Si']))["width"],U=J["height"]+q,!(C>0x0))return this['$o'](),this['Oi'](J),void this["setMasterControl"](!0x1);
            if(this["outerCellsMatrix"][b]||(this["outerCellsMatrix"][b]={
            }
            ,this["outerCellsMatrix"][b][F]={
            }
            ,this["outerCellsMatrix"][b]["itemCount"]=0x0,this["outerCellsMatrix"][b]["width"]=0x0,this["outerCellsMatrix"][b]["freeHeight"]=this["viewSize"]["height"]-W),this["outerCellsMatrix"][b]["freeHeight"]-U>=0x0)this["outerCellsMatrix"][b]["width"]=Math["max"](E,this["outerCellsMatrix"][b]["width"]),this['ic'](J,F,b,O),this["outerCellsMatrix"][b]["freeHeight"]-=U,F+=0x1,this["outerCellsMatrix"][b]["itemCount"]=F,O++,this['$o']();
            else if(this["outerCellsMatrix"][b]["freeHeight"]+q-U>=0x0)this["outerCellsMatrix"][b]["width"]=Math["max"](E,this["outerCellsMatrix"][b]["width"]),this['ic'](J,F,b,O),this["outerCellsMatrix"][b]["freeHeight"]-=U,F+=0x1,this["outerCellsMatrix"][b]["itemCount"]=F,O++,this['$o']();
            else{
              if("PLSWs"!=="ywiVB"){
                var j=(C-=B)-(this["outerCellsMatrix"][b]["width"]+x);
                j>0x0?C=j:j+x>0x0?(C=j+x,B=x):C=j,this['$o'](),this['Oi'](J),b+=0x1,F=0x0;
              }
              else{
                var k=null!==I&&R["apply"](this,arguments)||this;
                return k["sprite"]=void 0x0,k["spriteEffect"]=void 0x0,k["titleLabel"]=void 0x0,k["turboSpinOn"]=void 0x0,k["turboSpinOff"]=void 0x0,k["turboSpinEffectOn"]=void 0x0,k["turboSpinEffectOff"]=void 0x0,k["turboSpinEffectAnim"]=void 0x0,k["lightingEffectAnim"]=void 0x0,k["spriteLightEffectNode"]=void 0x0,k["spriteLightShadowEffectNode"]=void 0x0,k["turboButtonEffect"]=void 0x0,k['Uu']=!0x0,k['Hm']=void 0x0,k['Gm']=void 0x0,k['Tm']=[{
                  'animName':"turbo_lighting_style_1",'positionOffsetXLeft':0x0,'positionOffsetXRight':Z(0x1,0x3),'positionOffsetYLeft':H(0x0,0x3),'positionOffsetYRight':G(0x0,0x6),'scaleX':0x2,'scaleY':0x2,'rotation':0x0}
                ,{
                  'animName':"turbo_lighting_style_2",'positionOffsetXLeft':O(0x0,0x4),'positionOffsetXRight':C(0x0,0xa),'positionOffsetYLeft':Y(0x0,0x16),'positionOffsetYRight':j(0x0,0x8),'scaleX':2.3,'scaleY':0x2,'rotation':0x0}
                ,{
                  'animName':"turbo_lighting_style_3",'positionOffsetXLeft':N(0x0,0xb),'positionOffsetXRight':y(0x0,0x16),'positionOffsetYLeft':U(0x0,0x5),'positionOffsetYRight':x(0x0,0x14),'scaleX':0x2,'scaleY':0x2,'rotation':q(-0xa,0xa)}
                ],k;
              }
            }
          }
          this["setMasterControl"](!0x1);
        }
        else N&&N();
      }
      ,R["prototype"]['zo']=function(G,O){
        var Yo=CC;
        for(var C=this["layoutSetting"]["spacingLeft"]+this["layoutSetting"]["spacingRight"],Y=this["outerCellsMatrix"][G]["itemCount"]-0x1;
        0x0<O;
        )if(Y>=0x0)this['so']&&this['so'](),this['Co'](this["outerCellsMatrix"][G][Y]),Y--;
        else{
          if(this["contentLayout"]["paddingTop"]+=this["outerCellsMatrix"][G]["height"]+this["layoutSetting"]["spacingY"],this["outerCellsMatrix"][G]["freeWidth"]=this["viewSize"]["width"]-C,(G+=0x1)>=this["outerCellsMatrix"]["length"]-0x1||!this["outerCellsMatrix"][G][0x0])return;
          Y=this["outerCellsMatrix"][G]["itemCount"]-0x1,O=this["content"]['y']-this["contentLayout"]["paddingTop"]-this["outerCellsMatrix"][G]["height"];
        }
      }
      ,R["prototype"]['Jo']=function(G,O){
        var YM=CC;
        for(var C=this["layoutSetting"]["spacingTop"]+this["layoutSetting"]["spacingBottom"],Y=this["outerCellsMatrix"][G]["itemCount"]-0x1;
        0x0<O;
        )if(Y>=0x0)this['Co'](this["outerCellsMatrix"][G][Y]),Y--;
        else{
          if(this["contentLayout"]["paddingLeft"]+=this["outerCellsMatrix"][G]["width"]+this["layoutSetting"]["spacingX"],this["outerCellsMatrix"][G]["freeHeight"]=this["viewSize"]["height"]-C,(G+=0x1)>=this["outerCellsMatrix"]["length"]-0x1||!this["outerCellsMatrix"][G][0x0])return;
          Y=this["outerCellsMatrix"][G]["itemCount"]-0x1,O=-0x1*this["content"]['x']-this["contentLayout"]["paddingLeft"]-this["outerCellsMatrix"][G]["width"];
        }
      }
      ,R["prototype"]['Fo']=function(G,O,C){
        var Ys=CC;
        if("kceAl"!=="kceAl"){
          H&&V();
        }
        else{
          for(var Y=this["layoutSetting"]["spacingLeft"]+this["layoutSetting"]["spacingRight"],p=this["outerCellsMatrix"][G]["itemCount"]-0x1;
          O<0x0;
          )if(p>=0x0)this['so']&&this['so'](),this['Co'](this["outerCellsMatrix"][G][p]),p--;
          else{
            if(this["outerCellsMatrix"][G]["freeWidth"]=this["viewSize"]["width"]-Y,(G-=0x1)<=0x0||!this["outerCellsMatrix"][G][0x0])return;
            p=this["outerCellsMatrix"][G]["itemCount"]-0x1,C=this['Ao'](G)-this["viewSize"]["height"],O=this["content"]['y']-C+this["layoutSetting"]["spacingY"]+this["outerCellsMatrix"][G]["height"];
          }
        }
      }
      ,R["prototype"]['Ko']=function(G,O,C){
        var Yw=CC;
        for(var Y=this["layoutSetting"]["spacingTop"]+this["layoutSetting"]["spacingBottom"],p=this["outerCellsMatrix"][G]["itemCount"]-0x1;
        O<0x0;
        )if(p>=0x0)this['so']&&this['so'](),this['Co'](this["outerCellsMatrix"][G][p]),p--;
        else{
          if(this["outerCellsMatrix"][G]["freeHeight"]=this["viewSize"]["height"]-Y,(G-=0x1)<=0x0||!this["outerCellsMatrix"][G][0x0])return;
          p=this["outerCellsMatrix"][G]["itemCount"]-0x1,C=this['wo'](G)-this["viewSize"]["width"],O=-0x1*this["content"]['x']-C+this["layoutSetting"]["spacingX"]+this["outerCellsMatrix"][G]["width"];
        }
      }
      ,R["prototype"]["removeUselessItems"]=function(G,O){
        var YQ=CC;
        if(this['do'](G),this["vertical"])for(var C=this["content"]["children"]["length"]-0x1;
        C>=0x0;
        C--){
          if(!((p=this["content"]["children"][C])["zIndex"]>G-0x1)){
            this["reloadCurrentData"]();
            var Y=p["col"]+0x1;
            this["outerCellsMatrix"][p["row"]]["itemCount"]=Y,this["outerCellsMatrix"]["splice"](p["row"]+0x1,this["outerCellsMatrix"]["length"]-0x1),this['Zo'](),this["setMasterControl"](!0x1),O&&O();
            break;
          }
          this["outerCellsMatrix"][p["row"]]["freeWidth"]+=this["outerCellsMatrix"][p["row"]][p["col"]]["width"]+this["layoutSetting"]["spacingX"],this['Co'](p),0x0===C&&(this['Zo'](),this["setMasterControl"](!0x1),O&&O());
        }
        else for(C=this["content"]["children"]["length"]-0x1;
        C>=0x0;
        C--){
          if("SaqsF"!=="ssRCb"){
            var p;
            if(!((p=this["content"]["children"][C])["zIndex"]>=G-0x1)){
              if("ruKJP"==="tTAyV"){
                var N={
                }
                ;
                N["scale"]=0x1;
                var y={
                }
                ;
                y["easing"]=w["TweenEasingTypes"]["backOut"];
                void 0x0===w&&(M=0x0),cc["tween"](this["multiplierContentNode"])["delay"](C)["parallel"](cc["tween"]()['to'](0.2,{
                  'y':this["multiplierContentNode"]['y']-0x1e}
                ),cc["tween"]()['to'](0.4,N,y))["call"](function(){
                  f&&p();
                }
                )["start"]();
              }
              else{
                this["reloadCurrentData"](),Y=p["row"]+0x1,this["outerCellsMatrix"][p["col"]]["itemCount"]=Y,this["outerCellsMatrix"]["splice"](p["col"]+0x1,this["outerCellsMatrix"]["length"]-0x1),this['$o'](),this["setMasterControl"](!0x1),O&&O();
                break;
              }
            }
            this["outerCellsMatrix"][p["col"]]["freeHeight"]+=this["outerCellsMatrix"][p["col"]][p["row"]]["height"]+this["layoutSetting"]["spacingY"],this['Co'](p),0x0===C&&(this['Zo'](),this["setMasterControl"](!0x1),O&&O());
          }
          else{
            H&&V();
          }
        }
      }
      ,R["prototype"]['Vo']=function(G,O,C,Y){
        var YS=CC;
        this["lastContentY"]=this["content"]['y'];
        for(var p,N,y,d=this["layoutSetting"]["spacingLeft"]+this["layoutSetting"]["spacingRight"],x=G,q=O,W=this['vo'];
        C<W;
        ){
          if(N=(p=this['pi']["getItem"](this,C,this['Si']))["width"]+this["layoutSetting"]["spacingX"],y=p["height"],!(0x0<Y))return this['Zo'](),void this['Oi'](p);
          if(this["outerCellsMatrix"][x]||(this["outerCellsMatrix"][x]={
          }
          ,this["outerCellsMatrix"][x][q]={
          }
          ,this["outerCellsMatrix"][x]["itemCount"]=0x0,this["outerCellsMatrix"][x]["height"]=0x0,this["outerCellsMatrix"][x]["freeWidth"]=this["viewSize"]["width"]-d),this["outerCellsMatrix"][x]["freeWidth"]-N>=0x0)this['io']&&this['io'](),this["outerCellsMatrix"][x]["height"]=Math["max"](y,this["outerCellsMatrix"][x]["height"]),this['ic'](p,x,q,C),this["outerCellsMatrix"][x]["freeWidth"]-=N,q+=0x1,this["outerCellsMatrix"][x]["itemCount"]=q,++C>=W&&this['Zo']();
          else if(this["outerCellsMatrix"][x]["freeWidth"]+this["layoutSetting"]["spacingX"]-N>=0x0)this['io']&&this['io'](),this["outerCellsMatrix"][x]["height"]=Math["max"](y,this["outerCellsMatrix"][x]["height"]),this['ic'](p,x,q,C),this["outerCellsMatrix"][x]["freeWidth"]-=N,q+=0x1,this["outerCellsMatrix"][x]["itemCount"]=q,C++,this['Zo']();
          else{
            if("yolgm"!=="ppbNM"){
              var F=this["content"]["children"][this["content"]["children"]["length"]-0x1]["row"],b=this['Ao'](F)-this["viewSize"]["height"];
              Y=this["content"]['y']-b,this['Zo'](),this['Oi'](p),x+=0x1,q=0x0;
            }
            else{
              F["initUIAudioHelper"](V);
            }
          }
        }
      }
      ,R["prototype"]['Yo']=function(G,O,C,Y){
        var Yf=CC;
        this["lastContentY"]=-0x1*this["content"]['x'];
        for(var p,N,y,d=this["layoutSetting"]["spacingTop"]+this["layoutSetting"]["spacingBottom"],x=G,q=O,W=this['vo'];
        C<W;
        ){
          if(N=(p=this['pi']["getItem"](this,C,this['Si']))["width"],y=p["height"]+this["layoutSetting"]["spacingY"],!(0x0<Y))return this['$o'](),void this['Oi'](p);
          if(this["outerCellsMatrix"][q]||(this["outerCellsMatrix"][q]={
          }
          ,this["outerCellsMatrix"][q][x]={
          }
          ,this["outerCellsMatrix"][q]["itemCount"]=0x0,this["outerCellsMatrix"][q]["width"]=0x0,this["outerCellsMatrix"][q]["freeHeight"]=this["viewSize"]["height"]-d),this["outerCellsMatrix"][q]["freeHeight"]-y>=0x0)this['io']&&this['io'](),this["outerCellsMatrix"][q]["width"]=Math["max"](N,this["outerCellsMatrix"][q]["width"]),this['ic'](p,x,q,C),this["outerCellsMatrix"][q]["freeHeight"]-=y,x+=0x1,this["outerCellsMatrix"][q]["itemCount"]=x,++C>=W&&this['$o']();
          else if(this["outerCellsMatrix"][q]["freeHeight"]+this["layoutSetting"]["spacingY"]-y>=0x0)this['io']&&this['io'](),this["outerCellsMatrix"][q]["width"]=Math["max"](N,this["outerCellsMatrix"][q]["width"]),this['ic'](p,x,q,C),this["outerCellsMatrix"][q]["freeHeight"]-=y,x+=0x1,this["outerCellsMatrix"][q]["itemCount"]=x,C++,this['$o']();
          else{
            var F=this["content"]["children"][this["content"]["children"]["length"]-0x1]["col"],b=this['wo'](F)-this["viewSize"]["width"];
            Y=-0x1*this["content"]['x']-b,this['$o'](),this['Oi'](p),q+=0x1,x=0x0;
          }
        }
      }
      ,R["prototype"]['Wo']=function(G,O,C,Y){
        var Yn=CC;
        if(!(G<0x0)){
          for(var p,N,y,d=G,x=this["outerCellsMatrix"][d]["itemCount"]-0x1;
          O>=0x0;
          ){
            if(N=(p=this['pi']["getItem"](this,O,this['Si']))["width"]+this["layoutSetting"]["spacingX"],y=p["height"],!(0x0>C))return this['Zo'](),this['Oi'](p),void(Y&&Y());
            x>=0x0?(this['io']&&this['io'](),this["outerCellsMatrix"][d]["height"]=Math["max"](y,this["outerCellsMatrix"][d]["height"]),this['ic'](p,d,x,O),this["outerCellsMatrix"][d]["freeWidth"]-=N,0x0===O&&(this["contentLayout"]["paddingTop"]-=this["outerCellsMatrix"][d]["height"]+this["layoutSetting"]["spacingY"],C=this["content"]['y']-this["contentLayout"]["paddingTop"]),x-=0x1,O--):(this["contentLayout"]["paddingTop"]-=this["outerCellsMatrix"][d]["height"]+this["layoutSetting"]["spacingY"],C=this["content"]['y']-this["contentLayout"]["paddingTop"],this['Zo'](),this['Oi'](p),d-=0x1,x=this["outerCellsMatrix"][d]["itemCount"]-0x1);
          }
          Y&&Y();
        }
      }
      ,R["prototype"]['qo']=function(G,O,C,Y){
        var YI=CC;
        if("IYSgK"==="IYSgK"){
          if(!(G<0x0)){
            for(var p,N,y,d=-0x1*this["content"]['x'],x=G,q=this["outerCellsMatrix"][x]["itemCount"]-0x1;
            O>=0x0;
            ){
              if("kdiuS"!=="kdiuS"){
                this['Bg']=Z["payload"],this['Ug']();
              }
              else{
                if(N=(p=this['pi']["getItem"](this,O,this['Si']))["width"],y=p["height"]+this["layoutSetting"]["spacingY"],!(0x0>C))return this['$o'](),this['Oi'](p),void(Y&&Y());
                q>=0x0?(this['io']&&this['io'](),this["outerCellsMatrix"][x]["width"]=Math["max"](N,this["outerCellsMatrix"][x]["width"]),this['ic'](p,q,x,O),this["outerCellsMatrix"][x]["freeHeight"]-=y,0x0===O&&(this["contentLayout"]["paddingLeft"]-=this["outerCellsMatrix"][x]["width"]+this["layoutSetting"]["spacingX"],C=d-this["contentLayout"]["paddingLeft"]),q-=0x1,O--):(this["contentLayout"]["paddingLeft"]-=this["outerCellsMatrix"][x]["width"]+this["layoutSetting"]["spacingX"],C=d-this["contentLayout"]["paddingLeft"],this['$o'](),this['Oi'](p),x-=0x1,q=this["outerCellsMatrix"][x]["itemCount"]-0x1);
              }
            }
            Y&&Y();
          }
        }
        else{
          return this['u_'];
        }
      }
      ,R["prototype"]['Zo']=function(){
        var YR=CC;
        if("Nocta"==="tqoPO"){
          var C;
          return!0x0===(null==(C=Z[this["scaleEasing"]])?void 0x0:C["needParam"]);
        }
        else{
          for(var G=this["layoutSetting"]["spacingTop"]+this["layoutSetting"]["spacingBottom"],O=0x0;
          O<this["outerCellsMatrix"]["length"];
          O++)G+=this["outerCellsMatrix"][O]["height"],O!==this["outerCellsMatrix"]["length"]-0x1?G+=this["layoutSetting"]["spacingY"]:this["content"]["height"]!==G&&(this["content"]["height"]=G);
        }
      }
      ,R["prototype"]['$o']=function(){
        var YZ=CC;
        for(var G=this["layoutSetting"]["spacingLeft"]+this["layoutSetting"]["spacingRight"],O=0x0;
        O<this["outerCellsMatrix"]["length"];
        O++)G+=this["outerCellsMatrix"][O]["width"],O!==this["outerCellsMatrix"]["length"]-0x1?G+=this["layoutSetting"]["spacingX"]:this["content"]["width"]!==G&&(this["content"]["width"]=G);
      }
      ,R["prototype"]['ic']=function(G,O,C,Y){
        var YH=CC;
        if("KwLWR"!=="wMgco"){
          var p=this['cc']();
          this["vertical"]?this["outerCellsMatrix"][O][C]=p:this["outerCellsMatrix"][C][O]=p,this["content"]["addChild"](p),p["addChild"](G),p["row"]=O,p["col"]=C,p["zIndex"]=Y,p["width"]=G["width"],p["height"]=G["height"],this["content"]["sortAllChildren"]();
        }
        else{
          'use strict';
          if(!cc["_RF"]["push"](X,"810d7ZWlFFHNJtnMN8hmalR","QuitGameWithEvent")){
            var N=N["get"]("bvframework")["QuitGameWithEvent"];
            for(var y in N)w["exports"][y]=N[y];
            Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
          }
        }
      }
      ,R["prototype"]["dequeueReusableItem"]=function(G){
        var YG=CC;
        var O,C=this["nodePools"][G];
        if(C){
          if(!(O=C["get"]())){
            var Y=this["templates"][G];
            O=cc["instantiate"](Y);
          }
          O["lv_type"]=G;
        }
        return O;
      }
      ,R["prototype"]['Oi']=function(G){
        var YO=CC;
        var O,C=G["lv_type"];
        C&&(O=this["nodePools"][C]),O&&O["put"](G);
      }
      ,R["prototype"]['mo']=function(G){
        var YC=CC;
        if("nRQvv"!=="PgRIp"){
          if(this["vertical"]){
            var O=this['Oo'](this["currentIndex"]);
            this["currentIndex"]<=G-0x1?this["removeUselessItems"](G):null!==O?(this["isReducingData"]=!0x0,this["newDataCount"]=G,this["setMasterControl"](!0x0),this["scrollTo"](0x0)):this["removeUselessItems"](G);
          }
          else{
            var C=this['Oo'](this["currentIndex"]);
            this["currentIndex"]<G-0x1?this["removeUselessItems"](G):null!==C?(this["isReducingData"]=!0x0,this["stopAutoScroll"](),this["setMasterControl"](!0x0),this["scrollTo"](0x0)):this["removeUselessItems"](G);
          }
        }
        else{
          var Y=H(G["MAIN_INTRO"]);
          O["adapter"]=Y,C["key"]=void 0x0,Y["state"]=p["MAIN_INTRO"],N["bonus"]=!0x1,!y&&Y["isPlaying"]()&&Y["stop"](),d=x,q>0x0?(Y["setVolume"](0x0),!Y["isPlaying"]()&&(W['id']=Y["play"]()),Y["fade"](0x0,0x1,f)):(Y["setVolume"](0x1),!Y["isPlaying"]()&&(F['id']=Y["play"]())),b=J["delayCallback"](0x6)(Q);
        }
      }
      ,R["prototype"]['So']=function(){
        var YY=CC;
        if("MWwLl"!=="MWwLl"){
          Z();
        }
        else{
          if(this["vertical"]){
            if("CAXoK"==="CAXoK"){
              if(!this["content"]["children"]["length"])return void this['Mo'](0x0,0x0,this["viewSize"]["height"]);
              var G=(y=this["content"]["children"][this["content"]["children"]["length"]-0x1])["row"],O=G-0x1;
              O<0x0&&(O=0x0);
              var C=this['Ao'](O)-this["viewSize"]["height"],Y=y["zIndex"],p=this["content"]['y']-C,N=(q=this['pi']["getItem"](this,Y+0x1,this['Si']))["width"]+this["layoutSetting"]["spacingX"];
              this['Oi'](q),this["outerCellsMatrix"][G]["freeWidth"]-N>=0x0?this['Vo'](G,this["outerCellsMatrix"][G]["itemCount"],Y+0x1,p):this["outerCellsMatrix"][G]["freeWidth"]+this["layoutSetting"]["spacingX"]-N>=0x0&&this['Vo'](G,this["outerCellsMatrix"][G]["itemCount"],Y+0x1,p),this["setMasterControl"](!0x1);
            }
            else{
              for(var J=E["keys"](this['sp']),E=0x0,U=J["length"];
              E<U;
              E++)this["setButtonInteractableFlag"](w(J[E]),Q),this["setButtonInteractable"](S(J[E]));
              var z=b["keys"](this['ep']);
              for(E=0x0,U=z["length"];
              E<U;
              E++)this["setButtonInteractableFlag"](z(z[E]),I),this["setButtonInteractable"](R(z[E]));
            }
          }
          else{
            if(!this["content"]["children"]["length"])return void this['Io'](0x0,0x0,this["viewSize"]["width"]);
            var y,d=(y=this["content"]["children"][this["content"]["children"]["length"]-0x1])["col"],x=d-0x1;
            x<0x0&&(x=0x0),C=this['wo'](x)-this["viewSize"]["width"];
            var q,W=y["zIndex"],F=-0x1*this["content"]['x']-C,b=(q=this['pi']["getItem"](this,W+0x1,this['Si']))["height"]+this["layoutSetting"]["spacingY"];
            this['Oi'](q),this["outerCellsMatrix"][d]["freeHeight"]-b>=0x0?this['Yo'](this["outerCellsMatrix"][W]["itemCount"],d,W+0x1,F):this["outerCellsMatrix"][d]["freeWidth"]+this["layoutSetting"]["spacingX"]-b>=0x0&&this['Yo'](this["outerCellsMatrix"][d]["itemCount"],d,W+0x1,F),this["setMasterControl"](!0x1);
          }
        }
      }
      ,R["prototype"]["reloadCurrentData"]=function(G){
        var Yp=CC;
        if(this["content"]["children"]["length"])for(var O=0x0;
        O<this["content"]["children"]["length"];
        O++){
          this['Oi'](this["content"]["children"][O]["children"][0x0]);
          var C=this['pi']["getItem"](this,this["content"]["children"][O]["zIndex"],this['Si']);
          this["content"]["children"][O]["addChild"](C),this["content"]["sortAllChildren"]();
        }
        G&&G();
      }
      ,R["prototype"]['Co']=function(G){
        var YN=CC;
        if("DLwGs"!=="ebWjJ"){
          var O=G;
          null!==O&&null!==O["row"]&&null!==O["col"]&&(this["vertical"]?this["outerCellsMatrix"][O["row"]][O["col"]]=null:this["outerCellsMatrix"][O["col"]][O["row"]]=null,O["children"]["length"]&&this['Oi'](O["children"][0x0]),this['u']["put"](O),this["content"]["sortAllChildren"]());
        }
        else{
          return cc['v2']((0x0,w["getRandomFromRange"])(M['x'],V['x']),(0x0,w["getRandomFromRange"])(Q['y'],S['y']));
        }
      }
      ,R["prototype"]['cc']=function(){
        var Yy=CC;
        return this['u']?this['u']["size"]()?this['u']["get"]():new cc["Node"]():(this['u']=new cc["NodePool"](),new cc["Node"]());
      }
      ,R["prototype"]['Hi']=function(G,O,C,Y,p){
        var Yd=CC;
        if(void 0x0===Y&&(Y=0x1),w(cc['v2'](G,0x0),cc['v2'](O,0x0))<=0x1)return this['rc'](p),O;
        this['Fi']("scrolling");
        var N=G+(C*=Y)*(O-G);
        return G>=O?N<=O&&(this['rc'](p),N=O):N>=O&&(this['rc'](p),N=O),N;
      }
      ,R["prototype"]['rc']=function(G){
        var Yt=CC;
        var O=this;
        if(this["isReducingData"])this["isReducingData"]=!0x1,this["removeUselessItems"](this["newDataCount"],function(){
          var Yx=Yt;
          if(O["setMasterControl"](!0x1),O["setSnapDone"](!0x0),O["stopAutoScroll"](),O['Fi']("scroll-ended"),null===O["currentIndex"]){
            var Y=O['No']();
            O["currentIndex"]=O["outerCellsMatrix"][Y][0x0]["zIndex"];
          }
          O["snapFinish"]&&O["snapFinish"](O["currentIndex"]),G&&G();
        }
        );
        else{
          if(this["setMasterControl"](!0x1),this["setSnapDone"](!0x0),this["stopAutoScroll"](),this['Fi']("scroll-ended"),null===this["currentIndex"]){
            var C=this['No']();
            this["currentIndex"]=this["outerCellsMatrix"][C][0x0]["zIndex"];
          }
          this["snapFinish"]&&this["snapFinish"](this["currentIndex"]),G&&G();
        }
      }
      ,R["prototype"]['nc']=function(G){
        var Yq=CC;
        for(var O=0x0,C=0x0;
        C<=G;
        C++){
          if(G===C)return O;
          O+=this["outerCellsMatrix"][C]["itemCount"];
        }
      }
      ,R["prototype"]['Oo']=function(G){
        var YW=CC;
        for(var O=this["outerCellsMatrix"]["length"]-0x1,C=0x0;
        C<=O;
        C++){
          if(!((G-=this["outerCellsMatrix"][C]["itemCount"])>=0x0))return C;
          if(C===O)return null;
        }
      }
      ,R["prototype"]["destroy"]=function(){
        var Yh=CC;
        this['bi'](),I.prototype.destroy.call(this);
      }
      ,R["prototype"]['Ii']=function(){
        var YF=CC;
        this["content"]['on'](cc["Node"]["EventType"]["POSITION_CHANGED"],this['Ho'],this),this["autoSnap"]&&this["node"]['on']("scroll-ended",this['xo'],this),this["node"]['on'](cc["Node"]["EventType"]["SIZE_CHANGED"],this['yi'],this);
      }
      ,R["prototype"]['bi']=function(){
        var Yb=CC;
        this["content"]["off"](cc["Node"]["EventType"]["POSITION_CHANGED"],this['Ho'],this),this["autoSnap"]&&this["node"]["off"]("scroll-ended",this['xo'],this),this["node"]["off"](cc["Node"]["EventType"]["SIZE_CHANGED"],this['yi'],this);
      }
      ,R["prototype"]['yo']=function(){
        this['Lo']=0x0,this['Ro']=0x0,this['Uo']=0x0,this['jo']=0x0,this['hc']=[],this['ac']=[],this['uc']=0x0,this['ki']=!0x1,this['lc']=!0x1,this['fc']=!0x1,this['dc']=cc['v2'](0x0,0x0),this['vc']=cc['v2'](0x0,0x0),this['_c']=0x0,this['pc']=0x0,this['bc']=!0x1,this['mc']=!0x1,this['Sc']=cc['v2'](0x0,0x0),this['yc']=cc['v2'](0x0,0x0),this['Cc']=!0x0,this['Zi']=!0x1,this['Ji']=0x0,this['Mc']=!0x1,this['Ic']=0x0,this['Oc']=!0x1,this['Ac']=!0x1;
      }
      ,R["prototype"]["update"]=function(G){
        var YJ=CC;
        if(!this["pauseUpdate"]){
          if("jZolC"==="lNeQb"){
            this["requestEngine"](X,A,w,M);
          }
          else{
            if(this["snapPause"])return this["setSnapDone"](!0x0),void this["stopAutoScroll"]();
            if(!this["snapDone"]){
              if(!this["content"]["children"]["length"])return this["content"]["setPosition"](cc['v2'](0x0,0x0)),void this["setSnapDone"](!0x0);
              if(!(this["suddenStopIndex"]&&this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]>=this["suddenStopIndex"]))return this["stopAutoScroll"](),void(this["vertical"]?this["content"]['y']=this['Hi'](this["content"]['y'],this["target"],G,this["lerpSpeed"]):this["content"]['x']=-0x1*this['Hi'](-0x1*this["content"]['x'],this["target"],G,this["lerpSpeed"]));
              this["setMasterControl"](!0x0),this["scrollTo"](this["suddenStopIndex"]),this["suddenStopIndex"]=null;
            }
            I["prototype"]["update"]["call"](this,G);
          }
        }
      }
      ,R["prototype"]['Gi']=function(G,O){
        var Yc=CC;
        if("fzqfj"==="fzqfj"){
          this["elastic"]=this["originalElastic"],this["touchPos"]=G["touch"]["getLocation"](),!this['Bo']&&this["content"]["children"]["length"]&&(this["unschedule"](this['Xi']),this['Zi']=!0x1,this["snapPause"]=!0x0,this["setSnapDone"](!0x0),I["prototype"]['Gi']["call"](this,G,O));
        }
        else{
          var C=V["call"](this)||this;
          return C['bf']=!0x1,C['U']=0x1,C['W']=!0x1,C['k']=0x1,C['Sf']=X,C['gf']=0x0,C['yf']=0x0,C['Cf']=C['Cf']["bind"](C),C['Mf']=C['Mf']["bind"](C),C["reset"](A),C;
        }
      }
      ,R["prototype"]['Lt']=function(G,O){
        var Ye=CC;
        if("aWvfZ"!=="GUVXb"){
          this["elastic"]=this["originalElastic"],!this['Bo']&&this["content"]["children"]["length"]&&(this["vertical"]?this['wc'](G):this['Bc'](G),this["pauseUpdate"]||I["prototype"]['Lt']["call"](this,G,O));
        }
        else{
          return this['Ly']["getButtonControllerList"]();
        }
      }
      ,R["prototype"]['Hc']=function(){
        var YE=CC;
        if("wIByT"==="wIByT"){
          if(this['zi']&&this['zi']["getScrollY"]()>0x0)this['ao']&&0x2===this["pullDir"]&&this['ao'](0x0),this['ro']&&this['Eo']()<=this['Lo']&&(this["pauseUpdate"]||(this["beginPullPos"]=cc['v2'](0x0,this['zi']["getScrollY"]())),(G=this["beginPullPos"]['y']-this['zi']["getScrollY"]())>0x0&&(G=0x0),this['ro'](Math["abs"](G)),this["pauseUpdate"]=!0x0,this["pullDir"]=0x1),this["content"]["children"][0x0]["zIndex"]>0x0&&(this["elastic"]=!0x0);
          else if(this['zi']&&this['zi']["getScrollY"]()<0x0){
            var G;
            this['ro']&&0x1===this["pullDir"]&&this['ro'](0x0),this['ao']&&Math["round"](this['Po']())>=Math["round"](this['Ro'])&&(this["content"]["children"]["length"]&&this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]!==this['vo']-0x1||(this["pauseUpdate"]||(this["beginPullPos"]=cc['v2'](0x0,this['zi']["getScrollY"]())),(G=this["beginPullPos"]['y']-this['zi']["getScrollY"]())<0x0&&(G=0x0),this['ao'](G),this["pauseUpdate"]=!0x0,this["pullDir"]=0x2)),this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]<this['vo']-0x1&&(this["elastic"]=!0x0);
          }
        }
        else{
          void 0x0===A&&(w=!0x0),this['xp']["setAllButtonsInteractable"](M),V&&this["checkSelectedValue"](w["toDecimalWithExp"](this["betSizeValue"]*this["betLevelValue"]*this["betLineValue"],0x2));
        }
      }
      ,R["prototype"]['Vi']=function(){
        var YU=CC;
        if(this['zi']&&this['zi']["getScrollY"]()>0x0)this['ao']&&0x2===this["pullDir"]&&this['oo'](0x0),this['eo']&&this['ko']()<=this['jo']&&(this["pauseUpdate"]||(this["beginPullPos"]=cc['v2'](this['zi']["getScrollY"](),0x0)),(G=this["beginPullPos"]['x']-this['zi']["getScrollY"]())>0x0&&(G=0x0),this['eo'](Math["abs"](G)),this["pauseUpdate"]=!0x0,this["pullDir"]=0x1),this["content"]["children"][0x0]["zIndex"]>0x0&&(this["elastic"]=!0x0);
        else if(this['zi']&&this['zi']["getScrollY"]()<0x0){
          if("fVIHK"==="fVIHK"){
            var G;
            this['ro']&&0x1===this["pullDir"]&&this['eo'](0x0),this['oo']&&this['Do']()>=this['Uo']&&(this["content"]["children"]["length"]&&this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]!==this['vo']-0x1||(this["pauseUpdate"]||(this["beginPullPos"]=cc['v2'](this['zi']["getScrollY"](),0x0)),(G=this["beginPullPos"]['x']-this['zi']["getScrollY"]())<0x0&&(G=0x0),this['oo'](G),this["pauseUpdate"]=!0x0,this["pullDir"]=0x2)),this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]<this['vo']-0x1&&(this["elastic"]=!0x0);
          }
          else{
            this["navigationBar"]["background"]["node"]["active"]=!0x1,this["navigationBar"]["shadow"]["active"]=!0x1;
          }
        }
      }
      ,R["prototype"]['wc']=function(G){
        var Yz=CC;
        if("wvxRW"==="BqdSc"){
          this["closeFromRight"]=Z;
        }
        else{
          if(this["touchPos"]['y']>G["touch"]["getLocation"]()['y'])this['ao']&&0x2===this["pullDir"]&&this['ao'](0x0),this['ro']&&this['Eo']()<=this['Lo']&&(this["pauseUpdate"]||(this["beginPullPos"]=G["touch"]["getLocation"]()),(O=this["beginPullPos"]['y']-G["touch"]["getLocation"]()['y'])<0x0&&(O=0x0),this['ro'](O),this["pauseUpdate"]=!0x0,this["pullDir"]=0x1),this["content"]["children"][0x0]["zIndex"]>0x0&&(this["elastic"]=!0x0);
          else if(this["touchPos"]['y']<G["touch"]["getLocation"]()['y']){
            var O;
            this['ro']&&0x1===this["pullDir"]&&this['ro'](0x0),this['ao']&&Math["round"](this['Po']())>=Math["round"](this['Ro'])&&(this["content"]["children"]["length"]&&this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]!==this['vo']-0x1||(this["pauseUpdate"]||(this["beginPullPos"]=G["touch"]["getLocation"]()),(O=this["beginPullPos"]['y']-G["touch"]["getLocation"]()['y'])>0x0&&(O=0x0),this['ao'](Math["abs"](O)),this["pauseUpdate"]=!0x0,this["pullDir"]=0x2)),this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]<this['vo']-0x1&&(this["elastic"]=!0x0);
          }
        }
      }
      ,R["prototype"]['Bc']=function(G){
        var YB=CC;
        if(this["touchPos"]['x']>G["touch"]["getLocation"]()['x'])this['oo']&&0x1===this["pullDir"]&&this['oo'](0x0),this['eo']&&this['ko']()<=this['jo']&&(this["content"]["children"]["length"]&&this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]!==this['vo']-0x1||(this["pauseUpdate"]||(this["beginPullPos"]=G["touch"]["getLocation"]()),(O=this["beginPullPos"]['x']-G["touch"]["getLocation"]()['x'])<0x0&&(O=0x0),this['eo'](O),this["pauseUpdate"]=!0x0,this["pullDir"]=0x2)),this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]<this['vo']-0x1&&(this["elastic"]=!0x0);
        else if(this["touchPos"]['x']<G["touch"]["getLocation"]()['x']){
          var O;
          this['eo']&&0x2===this["pullDir"]&&this['eo'](0x0),this['oo']&&this['Do']()>=this['Uo']&&(this["pauseUpdate"]||(this["beginPullPos"]=G["touch"]["getLocation"]()),(O=this["beginPullPos"]['x']-G["touch"]["getLocation"]()['x'])>0x0&&(O=0x0),this['oo'](Math["abs"](O)),this["pauseUpdate"]=!0x0,this["pullDir"]=0x1),this["content"]["children"][0x0]["zIndex"]>0x0&&(this["elastic"]=!0x0);
        }
      }
      ,R["prototype"]['Ei']=function(G,O){
        var Yj=CC;
        if(w(this["touchPos"],G["touch"]["getLocation"]())>=0x32&&G["stopPropagationImmediate"](),!this['Bo']&&this["content"]["children"]["length"]){
          if(this["pauseUpdate"]){
            if(this["vertical"]){
              var C=this["beginPullPos"]['y']-G["touch"]["getLocation"]()['y'];
              this['ho']&&0x1===this["pullDir"]?(C<0x0&&(C=0x0),this['ho'](C)):this['uo']&&0x2===this["pullDir"]&&(C>0x0&&(C=0x0),this['uo'](Math["abs"](C)));
            }
            else C=this["beginPullPos"]['x']-G["touch"]["getLocation"]()['x'],this['co']&&0x1===this["pullDir"]?(C>0x0&&(C=0x0),this['co'](Math["abs"](C))):this['no']&&0x2===this["pullDir"]&&(C<0x0&&(C=0x0),this['no'](C));
            this["pullDir"]=null;
          }
          this["snapPause"]=!0x1,this["requestSnap"]=!0x0,I["prototype"]['Ei']["call"](this,G,O);
        }
      }
      ,R["prototype"]['Ri']=function(G,O){
        var Yk=CC;
        if(w(this["touchPos"],G["touch"]["getLocation"]())>=0x32&&G["stopPropagationImmediate"](),!this['Bo']&&this["content"]["children"]["length"]){
          if(this["pauseUpdate"]){
            if("QMhKH"!=="QMhKH"){
              X["spotLightAnim"]["stop"](),A["spotLightAnim"]["setCurrentTime"](0x0),w&&M();
            }
            else{
              if(this["vertical"]){
                var C=this["beginPullPos"]['y']-G["touch"]["getLocation"]()['y'];
                this['ho']&&0x1===this["pullDir"]?(C<0x0&&(C=0x0),this['ho'](C)):this['uo']&&0x2===this["pullDir"]&&(C>0x0&&(C=0x0),this['uo'](Math["abs"](C)));
              }
              else C=this["beginPullPos"]['x']-G["touch"]["getLocation"]()['x'],this['co']&&0x1===this["pullDir"]?(C>0x0&&(C=0x0),this['co'](Math["abs"](C))):this['no']&&0x2===this["pullDir"]&&(C<0x0&&(C=0x0),this['no'](C));
              this["pullDir"]=null;
            }
          }
          this["snapPause"]=!0x1,this["requestSnap"]=!0x0,I["prototype"]['Ri']["call"](this,G,O);
        }
      }
      ,R["prototype"]['qi']=function(){
        var Yg=CC;
        this["snapPause"]=!0x0,this["setSnapDone"](!0x0);
      }
      ,R["prototype"]['Ki']=function(){
        var YT=CC;
        if(!this['Bo']){
          if("cZnLO"==="cZnLO"){
            if(this["pauseUpdate"]){
              if("PuvEn"!=="CGjgW"){
                if(this["vertical"]){
                  if("lRxuv"==="FHMCv"){
                    var O=C["touch"];
                    if(this["content"]&&this['xi'](O),this["cancelInnerEvents"]){
                      var C,Y=(C=O["getLocation"](),O["getStartLocation"](),C["mag"]());
                      if(Z(Y)>0x7&&!this['ki']&&H["target"]!==this["node"]){
                        var p=new cc["Event"]["EventTouch"](N["getTouches"](),y["bubbles"]);
                        p["type"]=cc["Node"]["EventType"]["TOUCH_CANCEL"],p["touch"]=d["touch"],p["simulate"]=!0x0,x["target"]["dispatchEvent"](p),this['ki']=!0x0;
                      }
                      this['ji'](p);
                    }
                  }
                  else{
                    var G=this["beginPullPos"]['y']-this['zi']["getScrollY"]();
                    this['ho']&&0x1===this["pullDir"]?(G>0x0&&(G=0x0),this['ho'](Math["abs"](G))):this['uo']&&0x2===this["pullDir"]&&(G<0x0&&(G=0x0),this['uo'](G));
                  }
                }
                else G=this["beginPullPos"]['x']-this['zi']["getScrollY"](),this['co']&&0x1===this["pullDir"]?(G>0x0&&(G=0x0),this['co'](Math["abs"](G))):this['no']&&0x2===this["pullDir"]&&(G<0x0&&(G=0x0),this['no'](G));
                this["pullDir"]=null;
              }
              else{
                var O=this['OS'];
                O&&O(H,V);
              }
            }
            this["snapPause"]=!0x1,this["requestSnap"]=!0x0,this["autoSnap"]&&this['xo'](),this['zi']=void 0x0;
          }
          else{
            var O=R["floor"](Z%H),C=G["floor"](O/C),Y=Y*(0x1-p["anchorY"]),p=N*y["anchorX"],N=Y-d["height"]/0x2,y=-(p-x["width"]/0x2),d=N-q["height"]*O,x=y+W["width"]*C;
            C["setPosition"](x,d);
          }
        }
      }
      ,R["prototype"]['Yi']=function(G,O){
        var Yu=CC;
        if(this["elastic"]=this["originalElastic"],!this['Bo']&&this["content"]["children"]["length"]&&this["enabledInHierarchy"]&&!this['Gc'](G,O)){
          this['zi']=G;
          var C=cc['v2'](0x0,0x0);
          this["vertical"]?(C=cc['v2'](0x0,-0.1*G["getScrollY"]()),this['Hc']()):this["horizontal"]&&(C=cc['v2'](-0.1*G["getScrollY"](),0x0),this['Vi']()),this['Ji']=0x0,this['Qi'](C),this['Zi']||(this['Ui'](),this["schedule"](this['Xi'],0x1/0x3c),this['Zi']=!0x0,this['qi']()),this['ji'](G);
        }
      }
      ,R["prototype"]['Xi']=function(G){
        var Yr=CC;
        if(!this['Bo']){
          var O=this['$i']();
          if(!M(O,cc['v2'](0x0,0x0),0.0001))return this['ss'](),this["unschedule"](this['Xi']),this['Zi']=!0x1,void this['Ki']();
          this['Ji']+=G,this['Ji']>0.1&&(this['es'](),this["unschedule"](this['Xi']),this['Zi']=!0x1,this['Ki']());
        }
      }
      ,R["prototype"]['Tc']=function(G){
        var Ya=CC;
        var O=this['Nc'](),C=O?0.05:0x1;
        this['pc']+=G*(0x1/C);
        var Y,p=Math["min"](0x1,this['pc']/this['_c']);
        this['fc']&&(Y=p,p=(Y-=0x1)*Y*Y*Y*Y+0x1);
        var N=this['dc']["add"](this['vc']["mul"](p)),y=p>0.5;
        if(Math["abs"](p-0x1)<=this["getScrollEndedEventTiming"]()&&!this['Mc']&&(this['Fi']("scroll-ended-with-threshold"),this['Mc']=!0x0),this["elastic"]){
          if("AFdsC"==="pEQya"){
            for(var F=[],b=0x0;
            b<H["SLOT_SIZE"]["row"]*V["SLOT_SIZE"]["column"];
            b++)F["push"](b);
            return this['mS']["getSlotItemByIndices"](F);
          }
          else{
            var d=N["sub"](this['Sc']);
            O&&(d=d["mul"](C)),N=this['Sc']["add"](d);
          }
        }
        else{
          if("lDSgw"!=="lDSgw"){
            A["mainAvatarSpine"]["setCompleteListener"](N["emptyFunc"]),M['Ws'](),C&&w();
          }
          else{
            var x=N["sub"](this["getContentPosition"]()),q=this['$i'](x);
            q["fuzzyEquals"](cc['v2'](0x0,0x0),0.0001)||(N=N["add"](q),y=!0x0);
          }
        }
        y&&(this['lc']=!0x1);
        var W=N["sub"](this["getContentPosition"]());
        this['Ec'](this['Lc'](W),y),this['Fi']("scrolling"),this['lc']||(this['Oc']=!0x1,this['Ac']=!0x1,this['Fi']("scroll-ended"));
      }
      ,R["prototype"]['Gc']=function(){
        return!0x1;
      }
      ,R["prototype"]['ss']=function(){
        var YP=CC;
        if(!this['Pc']()&&this["inertia"]){
          var G=this['Rc']();
          !M(G,cc['v2'](0x0,0x0),0.0001)&&this["brake"]<0x1?this['Dc'](G):this["autoSnap"]&&this['xo']();
        }
        this['es']();
      }
      ,__decorate([S],R);
    }
    (A["default"]));
    V["default"]=f,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GridView"]=module.exports;
}).call(this);
