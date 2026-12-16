// Restored from the original Cocos module factory: SlotView
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v29=lf;
  if(!cc["_RF"]["push"](l,"dd04eu7yQpIx4UwS/QtQOjh","SlotView")){
    if("KgeDQ"!=="ESBQn"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X),V["SlotAnchor"]=void 0x0;
      var A,M=cc["_decorator"]["ccclass"];
      (function(Q){
        var v2v=v29;
        Q[Q["BOTTOM"]=-0x1]="BOTTOM",Q[Q["MIDDLE"]=0x0]="MIDDLE",Q[Q["TOP"]=0x1]="TOP";
      }
      (A=V["SlotAnchor"]||(V["SlotAnchor"]={
      }
      )));
      var w=(function(){
        var v2K=v29;
        if("WMKGX"==="WMKGX"){
          function Q(){
            var S=arguments[0],f=arguments[1];
            var v2D=v2K;
            void 0x0===f&&(f=0x0),this["functionalRow"]=0x0,this["symbolSize"]=void 0x0,this["viewHeight"]=0x0,this["holder"]=void 0x0,this["offsetX"]=0x0,this["sortBottomItemToFront"]=void 0x0,this["slotAnchor"]=A["MIDDLE"],this["topIndex"]=0x0,this["bottomIndex"]=0x0,this["accumulatedPositionY"]=0x0,this["slotItems"]=[],this["isDirty"]=!0x0,this["bottomSlotIndex"]=void 0x0,this["holder"]=S,this["offsetX"]=f,this["viewHeight"]=S["height"],S['on'](cc["Node"]["EventType"]["SIZE_CHANGED"],this["onSizeChanged"],this);
          }
          return Q["prototype"]["init"]=function(S){
            var v2m=v2K;
            this["functionalRow"]=S["functionalRow"],this["symbolSize"]=S["symbolSize"],this["getItem"]=S["getItem"],this["releaseItem"]=S["releaseItem"],this["sortBottomItemToFront"]=S["sortBottomItemToFront"],this["reloadItemsToIndex"](0x0);
          }
          ,Q["prototype"]["getFunctionalItems"]=function(){
            var v2l=v2K;
            if("jptLY"==="jptLY"){
              for(var S,f,I=this["slotItems"],R=I["length"],Z=0.5*this["symbolSize"]["height"],H=this["functionalRow"]*Z,G=0x0;
              G<R;
              G++){
                var O=(C=I[G])["node"]['y']-C["symbolRow"]*Z;
                if(O<H){
                  S=H-O>=Z?G:G+0x1;
                  break;
                }
              }
              for(G=R-0x1;
              G>=0x0;
              G--){
                if("liQke"!=="liQke"){
                  this['Dm']=l,this['Um']=V;
                }
                else{
                  var C,Y=(C=I[G])["node"]['y']+C["symbolRow"]*Z;
                  if(Y>-H){
                    f=Y+H>Z?G:G-0x1;
                    break;
                  }
                }
              }
              return I["slice"](S,f+0x1);
            }
            else{
              var p=this;
              w["doTransactionAPIRequest"]({
                'name':this["name"],'apiRequest':Q["gameApiClient"]["spin"]["bind"](S["gameApiClient"]),'errorTitle':'','fallbackRequest':f["gameApiClient"]["getGameInfo"]["bind"](Z["gameApiClient"])}
              ,this["dataSource"],function(y,d){
                var v2V=v2l;
                d&&(y&&p["shouldAutoSpin"]()&&O["exitAutoSpin"](p["generalControllers"]["spinButtonController"]),C["transitionCompleteCallback"]("result")(Y));
              }
              );
            }
          }
          ,Q["prototype"]["getVisibleItems"]=function(){
            var v2X=v2K;
            return this["slotItems"];
          }
          ,Q["prototype"]["getAccumulatedPositionY"]=function(){
            var v2A=v2K;
            return this["accumulatedPositionY"];
          }
          ,Q["prototype"]["getItemAtIndex"]=function(S){
            var v2o=v2K;
            var f,I;
            if(this["isIndexVisible"](S))try{
              if("lSdES"==="lSdES"){
                for(var R=__values(this["slotItems"]),Z=R["next"]();
                !Z["done"];
                Z=R["next"]()){
                  var H=Z["value"];
                  if(H["positionIndex"]<=S)return H;
                }
              }
              else{
                var O=this['Vd'];
                if(!(X<0x0||A>=O)){
                  var C=this['zd'];
                  C[this['Fd']]["setUnselect"](),C[C]["setSelect"](),this['Fd']=w;
                }
              }
            }
            catch(O){
              var G={
              }
              ;
              G["error"]=O;
              f=G;
            }
            finally{
              if("QPfXf"==="QPfXf"){
                try{
                  if("uBJkT"!=="uBJkT"){
                    this["cleanupEffect"](),this['Ml']=0x0,this['Sl']=0x0;
                  }
                  else{
                    Z&&!Z["done"]&&(I=R["return"])&&I["call"](R);
                  }
                }
                finally{
                  if(f)throw f["error"];
                }
              }
              else{
                var C=V["create"](null);
                X["forEach"](function(Y){
                  var v2M=v2o;
                  C[Y["config"]["name"]]=Y;
                }
                ),A(C);
              }
            }
          }
          ,Q["prototype"]["getNextTopIndex"]=function(S){
            var v2s=v2K;
            return Math["max"](this["topIndex"]+0x1,this["getBottomSlotIndex"]()+this["functionalRow"]+S);
          }
          ,Q["prototype"]["getNextBottomIndex"]=function(S){
            var v2w=v2K;
            return Math["min"](this["bottomIndex"]-0x1,this["getBottomSlotIndex"]()-S-0x1);
          }
          ,Q["prototype"]["getDistanceToIndex"]=function(S){
            var v2Q=v2K;
            if("jalXW"!=="ZdeaO"){
              var f=this["symbolSize"]["height"],I=this["getBottomSlotIndex"](),R=this["getItemAtIndex"](I),Z=(I-R["positionIndex"]-(R["symbolRow"]-0x1)/0x2)*f,H=R["node"]['y']+Z;
              return(I-S)*f+(0.5*(0x1-this["functionalRow"])*f-H);
            }
            else{
              this['NM']["put"](K["node"]);
            }
          }
          ,Q["prototype"]["getAccumulatedPositionAtIndex"]=function(S){
            var v2S=v2K;
            if("qxqzn"==="qxqzn"){
              return this["symbolSize"]["height"]*-S;
            }
            else{
              var f={
              }
              ;
              f["value"]=!0x0;
              V["defineProperty"](w,"__esModule",f),Q["initSpinConfig"]=S["featureConfig"]=void 0x0;
              var I={
              }
              ;
              I["minimumSpinningTime"]=0x0;
              I["regularSpinningTime"]=0x1;
              I["minimumTurboSpinningTime"]=0x0;
              I["regularTurboSpinningTime"]=0x1;
              I["fastStopFeature"]=!0x1;
              I["turboSpinFeature"]=!0x1;
              var R=I;
              f["featureConfig"]=R,M["initSpinConfig"]=function(F){
                var v2f=v2S;
                var b=F["jurisdictionModel"],J=F["minimumSpinningTime"],c=F["regularSpinningTime"],E=F["minimumTurboSpinningTime"],U=F["regularTurboSpinningTime"],z=R,B=b["singlePlayMinDuration"],j=J,k=c,g=void 0x0!==E?E:J,T=void 0x0!==U?U:c;
                B>0x0&&(j=F["minimumSpinningTimeOffset"]||0x0,k=F["regularSpinningTimeOffset"]||0x0,g=F["minimumTurboSpinningTimeOffset"]||0x0,T=F["regularTurboSpinningTimeOffset"]||0x0),z["minimumSpinningTime"]=B+j,z["regularSpinningTime"]=B+k,z["minimumTurboSpinningTime"]=B+g,z["regularTurboSpinningTime"]=B+T,z["turboSpinFeature"]=b["turboSpinEnable"],z["fastStopFeature"]=b["turboSpinEnable"],R["featureConfig"]=H["freeze"](z);
              }
              ,cc["_RF"]["pop"]();
            }
          }
          ,Q["prototype"]["getOffsetX"]=function(){
            var v2n=v2K;
            if("pBwXO"==="VvinA"){
              return this['ag'];
            }
            else{
              return this["offsetX"];
            }
          }
          ,Q["prototype"]["isIndexVisible"]=function(S){
            var v2I=v2K;
            return S>=this["bottomIndex"]&&S<=this["topIndex"];
          }
          ,Q["prototype"]["setFunctionalRow"]=function(S){
            var v2R=v2K;
            this["functionalRow"]=S,this["isDirty"]=!0x0;
          }
          ,Q["prototype"]["setSlotAnchor"]=function(S){
            var v2Z=v2K;
            if("TfXXS"!=="TfXXS"){
              this["addItemAtBottom"](),V=X[A["length"]-0x1];
            }
            else{
              this["slotAnchor"]=S;
            }
          }
          ,Q["prototype"]["changePositionY"]=function(S){
            var v2H=v2K;
            this["accumulatedPositionY"]+=S;
            for(var f=this["slotItems"],I=0x0,R=f["length"];
            I<R;
            I++)f[I]["node"]['y']+=S;
            this["reviseVisibleItem"]();
          }
          ,Q["prototype"]["resetPositionIndex"]=function(){
            var v2G=v2K;
            var S=this["slotItems"],f=this["getBottomSlotIndex"]();
            S["forEach"](function(I){
              var v2O=v2G;
              return I["positionIndex"]-=f;
            }
            ),this["topIndex"]-=f,this["bottomIndex"]-=f,this["accumulatedPositionY"]+=f*this["symbolSize"]["height"],this["isDirty"]=!0x0;
          }
          ,Q["prototype"]["scrollTo"]=function(S){
            var v2C=v2K;
            var f=this["getItemAtIndex"](S);
            if(f){
              if("qjzAj"==="GUkEP"){
                this["uiHelper"]=this["generalControllers"]=void 0x0,K();
              }
              else{
                var I=this["symbolSize"]["height"],R=0.5*(f["symbolRow"]-this["functionalRow"])*I,Z=(S-f["positionIndex"])*I;
                this["changePositionY"](R-f["node"]['y']-Z);
              }
            }
            else this["reloadItemsToIndex"](S);
          }
          ,Q["prototype"]["reloadItems"]=function(S){
            var v2Y=v2K;
            void 0x0===S&&(S=!0x0),S?this["reloadItemsToIndex"](0x0):this["reloadItemsToIndex"](this["getBottomSlotIndex"]());
          }
          ,Q["prototype"]["onSizeChanged"]=function(){
            var v2p=v2K;
            var S=this["holder"]["height"];
            if(this["viewHeight"]!==S){
              var f=this["viewHeight"];
              this["viewHeight"]=S;
              var I=this["slotAnchor"];
              if(I){
                var R=S-f;
                this["changePositionY"](I*R/0x2);
              }
              else this["reviseVisibleItem"]();
            }
          }
          ,Q["prototype"]["reloadItemsToIndex"]=function(S){
            var v2N=v2K;
            var f=this,I=this["slotItems"],R=this["symbolSize"];
            I["length"]&&(I["forEach"](function(O){
              var v2y=v2N;
              return f["releaseItem"](f,O);
            }
            ),I["length"]=0x0);
            var Z=I[0x0]=this["getItem"](this,S),H=Z["positionIndex"],G=Z["node"];
            G["parent"]=this["holder"],G['y']=((Z["symbolRow"]-this["functionalRow"])/0x2+H)*R["height"],G['x']=(Z["symbolColumn"]-0x1)/0x2*R["width"]+this["offsetX"],this["bottomIndex"]=H,this["topIndex"]=H+Z["symbolRow"]-0x1,this["accumulatedPositionY"]=-S*R["height"],this["reviseVisibleItem"]();
          }
          ,Q["prototype"]["reviseVisibleItem"]=function(){
            var v2d=v2K;
            var S=this["slotItems"],f=this["symbolSize"]["height"]/0x2,I=this["viewHeight"]/0x2-0.000005,R=S[0x0],Z=S[S["length"]-0x1],H=!0x1;
            if(R["node"]['y']+R["symbolRow"]*f<I)do{
              this["addItemAtTop"](),R=S[0x0];
            }
            while(R["node"]['y']+R["symbolRow"]*f<I);
            else R["node"]['y']-R["symbolRow"]*f>I&&(H=!0x0);
            if(Z["node"]['y']-Z["symbolRow"]*f>-I)do{
              this["addItemAtBottom"](),Z=S[S["length"]-0x1];
            }
            while(Z["node"]['y']-Z["symbolRow"]*f>-I);
            else if(Z["node"]['y']+Z["symbolRow"]*f<-I)do{
              this["removeItemAtBottom"](),Z=S[S["length"]-0x1];
            }
            while(Z["node"]['y']+Z["symbolRow"]*f<-I);
            if(H)do{
              this["removeItemAtTop"](),R=S[0x0];
            }
            while(R["node"]['y']-R["symbolRow"]*f>I);
            this["isDirty"]=!0x0;
          }
          ,Q["prototype"]["addItemAtTop"]=function(){
            var v2t=v2K;
            var S=this["symbolSize"],f=this["slotItems"],I=f[0x0],R=this["topIndex"]+0x1,Z=this["getItem"](this,R),H=Z["node"];
            H["parent"]=this["holder"],H['y']=I["node"]['y']+(I["symbolRow"]+Z["symbolRow"])/0x2*S["height"],H['x']=(Z["symbolColumn"]-0x1)/0x2*S["width"]+this["offsetX"],f["unshift"](Z),Z["positionIndex"]=R,this["topIndex"]+=Z["symbolRow"],this["sortBottomItemToFront"]&&Z["setZIndex"](this["getBottomSlotIndex"]()-Z["positionIndex"]);
          }
          ,Q["prototype"]["addItemAtBottom"]=function(){
            var v2x=v2K;
            var S=this["symbolSize"],f=this["slotItems"],I=f[f["length"]-0x1],R=this["bottomIndex"]-0x1,Z=this["getItem"](this,R),H=Z["node"];
            if(H["parent"]=this["holder"],H['y']=I["node"]['y']-(I["symbolRow"]+Z["symbolRow"])/0x2*S["height"],H['x']=(Z["symbolColumn"]-0x1)/0x2*S["width"]+this["offsetX"],f["push"](Z),Z["positionIndex"]=this["bottomIndex"]-=Z["symbolRow"],this["sortBottomItemToFront"])for(var G=this["getBottomSlotIndex"](),O=0x0,C=f["length"];
            O<C;
            O++)f[O]["setZIndex"](G-f[O]["positionIndex"]);
          }
          ,Q["prototype"]["removeItemAtTop"]=function(){
            var v2q=v2K;
            if("wTydE"==="wTydE"){
              var S=this["slotItems"]["shift"]();
              S["node"]["parent"]=void 0x0,this["topIndex"]-=S["symbolRow"],this["releaseItem"](this,S);
            }
            else{
              var f=this["winAmount"],I=this["winThreshold"];
              this["isCounting"]=!0x1,f>=I["superMegaWinThreshold"]?this["currentPrizeState"]=Z["SUPER_MEGA_WIN"]:f>=I["megaWinThreshold"]&&(this["currentPrizeState"]=H["MEGA_WIN"]),null===(G=this["numberDisplayNode"])||void 0x0===O||C["stopAllActions"](),this["onTransitionComplete"]=function(){
                var v2W=v2q;
                var B={
                }
                ;
                B["displayState"]="DidUpdate";
                B["effectType"]="BigWin";
                f["skipAnimationActive"](),f["scheduleOnce"](A['ft'],E["config"]["DISMISS_BIG_WIN_DELAY"]),U["emitGameEffectStateChangedEvent"](B);
              }
              ,this['_t'](),null===(x=this["timedNumberRollController"])||void 0x0===q||W["stop"](),null===(h=this["numberDisplayController"])||void 0x0===F||b["displayNumber"](this["winAmount"],!0x0),this["scheduleOnce"](this['pt'],this["getAutoDismissDelay"]()),this['gt']();
            }
          }
          ,Q["prototype"]["removeItemAtBottom"]=function(){
            var v2h=v2K;
            if("gjYYW"==="gjYYW"){
              var S=this["slotItems"],f=S["pop"]();
              if(f["node"]["parent"]=void 0x0,this["bottomIndex"]+=f["symbolRow"],this["releaseItem"](this,f),this["sortBottomItemToFront"])for(var I=this["getBottomSlotIndex"](),R=0x0,Z=S["length"];
              R<Z;
              R++)S[R]["setZIndex"](I-S[R]["positionIndex"]);
            }
            else{
              var H=this['ng'];
              this['ng']=void 0x0,H&&H();
            }
          }
          ,Q["prototype"]["getBottomSlotIndex"]=function(){
            var v2F=v2K;
            if(!this["isDirty"])return this["bottomSlotIndex"];
            this["isDirty"]=!0x1;
            for(var S=this["slotItems"],f=0.5*this["symbolSize"]["height"],I=(0x1-this["functionalRow"])*f,R=S["length"]-0x1;
            R>=0x0;
            R--){
              if("ksdGJ"!=="ksdGJ"){
                var O,C,Y,p=Y["getDefaultCurrencyFormat"]()["decimalSeparator"];
                this["enableShortenNumber"]&&M>0x3e7?(O=O["round"](w/0x64)/0xa,C=0x2,Y=Q?'':p+'0'):(O=S,C=0x3,Y=p+'00');
                var N=O["toString"]();
                if(-0x1!==N["indexOf"](p))for(Y=N["substring"](N["indexOf"](p),N["indexOf"](p)+C);
                Y["length"]!==C;
                )Y+='0';
                return Y;
              }
              else{
                var Z=S[R],H=Z["node"]['y']+Z["symbolRow"]*f;
                if(H>I){
                  var G=Math["ceil"]((H-I)/this["symbolSize"]["height"]);
                  return this["bottomSlotIndex"]=Z["positionIndex"]+Z["symbolRow"]-G;
                }
              }
            }
            return-0x1;
          }
          ,__decorate([M],Q);
        }
        else{
          M["default"]["init"](V["node"],w),Q["play"](S,f,M);
        }
      }
      ());
      V["default"]=w,cc["_RF"]["pop"]();
    }
    else{
      var Q=this["symbolSize"],S=this["slotItems"],f=S[0x0],I=this["topIndex"]+0x1,R=this["getItem"](this,I),Z=R["node"];
      Z["parent"]=this["holder"],Z['y']=f["node"]['y']+(f["symbolRow"]+R["symbolRow"])/0x2*Q["height"],Z['x']=(R["symbolColumn"]-0x1)/0x2*Q["width"]+this["offsetX"],S["unshift"](R),R["positionIndex"]=I,this["topIndex"]+=R["symbolRow"],this['kl'](Z),this["sortBottomItemToFront"]&&R["setZIndex"](this["getBottomSlotIndex"]()-R["positionIndex"]);
    }
  }

window.__FD_MODULES["SlotView"]=module.exports;
}).call(this);
