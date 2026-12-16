// Restored from the original Cocos module factory: PaySelectEffectController
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var E6=lf;
  if(!cc["_RF"]["push"](X,"1d83aO+KZ5M3ZWJ49Z/SbGY","PaySelectEffectController")){
    if("AfZqA"==="AfZqA"){
      var M={
      }
      ;
      M["value"]=!0x0;
      Object["defineProperty"](A,"__esModule",M),A["PAY_SELECT_TIMING"]=void 0x0;
      var w=require("./Utils"),Q=require("./SlotProperties"),S=require("./GConstants"),I=require("./SlotTintController"),R=require("./AudioManager"),Z=require("./GeneralAudio"),H=cc["_decorator"],G=H["ccclass"],O=H["property"];
      var C={
      }
      ;
      C["PLAY_ALTERNATE_LINE_DURATION"]=0x2;
      C["PLAY_ALL_LINE_DURATION"]=0x0;
      C["ALTERNATE_LINE_ONE_BY_ONE_INTERVAL"]=0.1;
      C["ALL_LINE_ONE_BY_ONE_INTERVAL"]=0.05;
      C["ALTERNATE_LINE_DELAY_TIME"]=0.05;
      A["PAY_SELECT_TIMING"]=C;
      var Y=function(p){
        var E8=E6;
        function N(){
          var E7=m;
          var y=null!==p&&p["apply"](this,arguments)||this;
          return y["PAYOUT_NUMBER_OFFSET"]=-0x91,y["PAYOUT_NUMBER_OFFSET_LINE_FIVE"]=-0x91,y["MIDDLE_REEL_INDEX"]=0x1,y["HOLD_LINE_DURATION"]=0x1,y["paySelectItemPrefab"]=void 0x0,y["paySelectItemHolderNode"]=void 0x0,y["payoutNumberNode"]=void 0x0,y["payoutNumberNodeHolder"]=void 0x0,y["payoutNumberGlowVFX"]=void 0x0,y["mask"]=void 0x0,y["wildHolder"]=void 0x0,y['Xd']=void 0x0,y['$d']=new cc["NodePool"]("PaySelectItem"),y['tv']=[],y['iv']=[],y['sv']=!0x1,y['ev']=void 0x0,y['nv']=void 0x0,y['ov']=void 0x0,y['cv']=void 0x0,y['gl']=!0x1,y['rv']=[],y['hv']=void 0x0,y['av']=void 0x0,y['uv']=void 0x0,y;
        }
        return __extends(N,p),N["prototype"]["init"]=function(y,d,x,q){
          var E9=E8;
          this['ev']=y,this['nv']=d,this['ov']=x,this['cv']=q,this['cv']["extraInit"](this["wildHolder"]),this['lv'](Q["SLOT_SIZE"]["column"]*Q["SLOT_SIZE"]["row"]),this['Xd']=this["payoutNumberNode"]["getComponent"]("NumberDisplayController"),this["mask"]["node"]['y']=I["OFFSET_Y_POS"],this["mask"]["node"]["width"]=Q["SLOT_ITEM_SIZE"]["width"]*Q["SLOT_SIZE"]["column"]+I["OFFSET_X"],this["mask"]["node"]["height"]=Q["SLOT_ITEM_SIZE"]["height"]*Q["SLOT_SIZE"]["row"]+I["EXTENDED_HEIGHT"],this["mask"]["enabled"]=!0x1,this["payoutNumberNodeHolder"]["active"]=!0x1,this['sv']=!0x1;
        }
        ,N["prototype"]["setIsFreeSpin"]=function(y){
          var Ev=E8;
          this['gl']=y,this['nv']["setIsFreeSpin"](y);
        }
        ,N["prototype"]["destroy"]=function(){
          var EK=E8;
          if("ZgtnI"!=="ZgtnI"){
            this["slotController"]=C;
          }
          else{
            return this['ev']=void 0x0,this['tv']=void 0x0,this['$d']["clear"](),p.prototype.destroy.call(this);
          }
        }
        ,N["prototype"]["enableMask"]=function(){
          var ED=E8;
          if("PGHVi"!=="PGHVi"){
            this['Ye']["forEach"](function(y){
              var Em=ED;
              y["isRespin"]=!0x1;
            }
            );
          }
          else{
            this["mask"]["enabled"]=!0x0;
          }
        }
        ,N["prototype"]["fadeInPaySelect"]=function(y,d){
          var El=E8;
          if("CDplN"!=="iDjcf"){
            this["node"]["stopAllActions"](),this["node"]["opacity"]=0x0,this["node"]["runAction"](cc["sequence"](cc["fadeIn"](y),cc["callFunc"](function(){
              d&&d();
            }
            )));
          }
          else{
            var x=this;
            return function(q){
              var EV=El;
              x["settingMenuHelper"]["reevaluateBet"]()?x['Rv']?x['Jv'](q):(A["settingMenuHelper"]["updateBetValues"](),q()):q();
            }
            ;
          }
        }
        ,N["prototype"]["playAllLines"]=function(y,d,x,q){
          var EX=E8;
          if(y&&!0x1===this['sv']){
            if("WHESm"!=="ohwlU"){
              this['sv']=!0x0;
              var W=Object["keys"](y)["map"](function(b){
                return parseInt(b,0xa);
              }
              );
              this['iv']=Q["getFilteredWinPositions"](y);
              var F=d?A["PAY_SELECT_TIMING"]["ALL_LINE_ONE_BY_ONE_INTERVAL"]:0x0;
              this["mask"]["enabled"]=!0x1,this['fv'](W,this['iv'],d,x,this['gl'],!0x1,F),w["delayCallback"](this["HOLD_LINE_DURATION"])(q);
            }
            else{
              var b=this;
              this['PM']=!0x0;
              var J=function(){
                var EA=EX;
                b['mv']&&b['mv'](),b['mv']=void 0x0;
                var U=b["wildSpine"]["setAnimation"](0x0,b["SPINE_ANIME"]["WIN_IDLE"],!0x0);
                b['Sv']=J["delayCallback"](0x3*U["animation"]["duration"])(E);
              }
              ,E=function(){
                var Eo=EX;
                b['Sv']&&b['Sv'](),b['Sv']=void 0x0;
                var U=b["wildSpine"]["setAnimation"](0x0,b["SPINE_ANIME"]["WIN"],!0x1);
                b['mv']=J["delayCallback"](U["animation"]["duration"])(J);
              }
              ;
              this["wildSpine"]["clearTracks"](),this["wildSpine"]["setToSetupPose"](),this['RM'](),E(),x&&M();
            }
          }
          else q&&q();
        }
        ,N["prototype"]["playAlternateLine"]=function(y,x){
          var EM=E8;
          var q=this;
          this["node"]["opacity"]=0xff;
          var W=y["winPositions"],F=A["PAY_SELECT_TIMING"]["PLAY_ALTERNATE_LINE_DURATION"],b=A["PAY_SELECT_TIMING"]["ALTERNATE_LINE_ONE_BY_ONE_INTERVAL"],J=A["PAY_SELECT_TIMING"]["ALL_LINE_ONE_BY_ONE_INTERVAL"],E=0x0;
          this["mask"]["enabled"]=!0x1;
          var U=function(){
            var Es=EM;
            if("oiXTC"==="SqMxO"){
              var P=this,L=cc["Camera"]["main"];
              cc["Tween"]["stopAllByTarget"](L);
              var v0=X["duration"],v1=A["zoomRatio"],v2=v1["easing"];
              var v3={
              }
              ;
              v3["easing"]=v2;
              this['As']=M||void 0x0,this['ws']=v1,cc["tween"](L)['to'](v0,{
                'zoomRatio':v1}
              ,v3)["call"](function(){
                var v4=P['As'];
                P['As']=void 0x0,v4&&v4();
              }
              )["start"]();
            }
            else{
              var B,j,k;
              if(q['dv'](!0x1,q['gl']),E===W["length"])q['iv']=Q["getFilteredWinPositions"](y["rawData"]),B=!0x0,j=J,k=W,E=0x0;
              else{
                q['iv']=y["getWinLinesByPosition"](parseInt(W[E])),B=!0x0,j=b,q["payoutNumberNodeHolder"]["active"]=!0x0;
                var g=x["getWinValueByPosition"](parseInt(W[E]));
                q["payoutNumberNodeHolder"]["setPosition"](q['vv'](q['iv'])),q['Xd']["displayNumber"](g),q["payoutNumberGlowVFX"]["setContentSize"](q["payoutNumberNode"]["getContentSize"]()),k=[W[E]],E++;
              }
              var T=[];
              k["forEach"](function(P){
                var Ew=Es;
                T["push"](parseInt(P,0xa));
              }
              ),R["playSfx"](Z["GENERAL_AUDIO"]["payoutLine"]),q['fv'](T,q['iv'],B,!0x1,q['gl'],!0x0,j,void 0x0);
            }
          }
          ,z=this['hv'];
          this['hv']=void 0x0,z&&z(),this["unscheduleAllCallbacks"](),this['hv']=w["delayCallback"](A["PAY_SELECT_TIMING"]["ALTERNATE_LINE_DELAY_TIME"])(function(){
            var EQ=EM;
            if("Kzzhx"==="ROwtG"){
              for(var B=this["controllers"]["length"]-J;
              B;
              ){
                var j=this["topController"];
                j&&(j["enabled"]=!0x1,this["navigationBar"]["popItem"](!0x1),this["contentNode"]["removeChild"](j["view"]),this['cf']["pop"](),j["node"]["destroy"]()),B-=0x1;
              }
              this["popController"](V);
            }
            else{
              q['hv']=void 0x0,U(),q["schedule"](U,F,void 0x0,0x0);
            }
          }
          );
        }
        ,N["prototype"]["stopPaySelect"]=function(y){
          var ES=E8;
          void 0x0===y&&(y=!0x1),this['dv'](y,this['gl']),this["unscheduleAllCallbacks"](),this['sv']=!0x1;
          var d=this['hv'];
          this['hv']=void 0x0,d&&d();
        }
        ,N["prototype"]['fv']=function(y,d,x,q,W,F,b,J){
          var Ef=E8;
          if("VGyVS"!=="VGyVS"){
            var j=(W["now"]()-this["startScrollingTime"])/0x3e8,k=M["DEFAULT_FAST_STOP_DELAY"]-j;
            this["isTurboNormalSpin"]&&(k=x["DEFAULT_TURBO_STOP_DELAY"]-j),k>0x0?w["delayCallback"](k)(Q):S();
          }
          else{
            var E=this;
            this['cv']["setWildItemInPaySelect"](this['iv'],F),this['iv']=Q["sortReelIndex"](d);
            var U=this['ev']["getSlotItem"](this['iv']),z=0x0,B=function(){
              var En=Ef;
              z===U["length"]-0x1?J&&J():z++;
            }
            ;
            this['nv']["show"](y,W),this['ov']["showLine"](y),U["forEach"](function(j,k){
              var EI=Ef;
              if("EYXoQ"==="EYXoQ"){
                var g,T,P=j["symbolIndex"],L=E['iv'][k],v0=j["worldPosition"],v1=j["node"]["zIndex"],v2=E["paySelectItemHolderNode"]["convertToNodeSpaceAR"](v0);
                T=(g=E['_v']())["getComponent"]("PaySelectItem"),g["setPosition"](v2),g["zIndex"]=v1,E["paySelectItemHolderNode"]["addChild"](g),g["active"]=!0x1,E['tv']["push"](T),T["setup"](j,P,!0x0),T["positionIndex"]=L,T["play"](0x0,q,B);
              }
              else{
                this['w_']&&this['w_'](),this['B_']();
              }
            }
            );
          }
        }
        ,N["prototype"]["playShiftEffect"]=function(){
          var ER=E8;
          if("FDVeY"!=="TyIdh"){
            this['pv'](this['tv']);
          }
          else{
            this["balanceValueHolder"]&&this["balanceValueNode"]&&(this["balanceValueNode"]["setPosition"](this["balanceValueHolder"]["width"]/0x2,0x0),this["balanceValueNode"]["scale"]=this["balanceValueNode"]["width"]/this["balanceValueHolder"]["width"]<=0x1?0x1:0x1/(this["balanceValueNode"]["width"]/this["balanceValueHolder"]["width"]));
          }
        }
        ,N["prototype"]['pv']=function(y){
          var EZ=E8;
          if("tcafF"==="eETUP"){
            void 0x0===M&&(x=0x0),this["functionalRow"]=0x0,this["symbolSize"]=void 0x0,this["viewHeight"]=0x0,this["holder"]=void 0x0,this["offsetX"]=0x0,this["sortBottomItemToFront"]=void 0x0,this["slotAnchor"]=w["MIDDLE"],this["topIndex"]=0x0,this["bottomIndex"]=0x0,this["accumulatedPositionY"]=0x0,this["slotItems"]=[],this["isDirty"]=!0x0,this["bottomSlotIndex"]=void 0x0,this["holder"]=Q,this["offsetX"]=S,this["viewHeight"]=Y["height"],Q['on'](cc["Node"]["EventType"]["SIZE_CHANGED"],this["onSizeChanged"],this);
          }
          else{
            var d=this;
            if(y&&y["length"]>=0x0)for(var x=function(W){
              var EH=EZ;
              if("VLoAd"==="qlVeb"){
                O["isStateRunning"]&&V['B']();
              }
              else{
                var F=y[W];
                F&&(F["node"]["stopAllActions"](),F["positionIndex"]+=0x4,F["node"]["runAction"](cc["sequence"](cc["moveBy"](S["SLOT_EFFECT_TIMING"]["SLOT_SHIFTING_DURATION"],Q["SLOT_ITEM_SIZE"]["width"],0x0)["easing"](cc["easeSineInOut"]()),cc["callFunc"](function(){
                  var EG=EH;
                  F["positionIndex"]>=0x14?d['bv'](F["node"]):y[F["positionIndex"]]=F,y[W]=void 0x0;
                }
                ))));
              }
            }
            ,q=y["length"];
            q>-0x1;
            q--)x(q);
          }
        }
        ,N["prototype"]['dv']=function(y,d){
          var EO=E8;
          var x=this;
          void 0x0===y&&(y=!0x1),this['av']&&this['av'](),this['av']=void 0x0;
          var q=this['ev']["getSlotItem"](this['iv']);
          this['tv']["forEach"](function(W,F){
            var EY=EO;
            var b=q[F];
            if(W){
              var J=function(){
                var EC=m;
                x['bv'](W["node"]),b&&b["offPositionChangedEvent"]();
              }
              ;
              if(y){
                if(b){
                  if("Ybnzr"==="kfzIS"){
                    var z=null!==O&&V["apply"](this,arguments)||this;
                    return z["multiplierContentNode"]=void 0x0,z["multiplierSprite"]=void 0x0,z["multiplierNumber"]=[],z["multiplier"]=void 0x0,z['Ze']=void 0x0,z;
                  }
                  else{
                    var E=x['cv']["getWildItem"](W["positionIndex"]);
                    E&&(E["playWildExit"](),E["setEnqueueWithPaySelect"]=!0x0,b["setEnqueueWildItemCallback"]=function(){
                      var Ep=EY;
                      x['cv']["enqueueWildItem"](E);
                    }
                    );
                    var U=function(){
                      var EN=EY;
                      var z=cc['v2'](0x0,0x0),B=b["node"]["convertToWorldSpaceAR"](z),j=x["node"]["convertToNodeSpaceAR"](B);
                      W["node"]["setPosition"](j),E&&E["node"]["setPosition"](j);
                    }
                    ;
                    U(),b["offPositionChangedEvent"](),b["onPositionChangedEvent"](U),b["setEnqueuePaySelectCallback"]=J;
                  }
                }
              }
              else J();
            }
          }
          ),this['tv']=[],this["payoutNumberNodeHolder"]["active"]=!0x1,this['nv']["hide"](d),this['ov']["hideLine"]();
        }
        ,N["prototype"]['vv']=function(y){
          var Ey=E8;
          if("eYMsJ"!=="eYMsJ"){
            var q=this["title"][F];
            var W={
            }
            ;
            W["scale"]=1.8;
            var F={
            }
            ;
            F["easing"]=S["TweenEasingTypes"]["cubicOut"];
            var b={
            }
            ;
            b["scale"]=1.38;
            var J={
            }
            ;
            J["scale"]=1.43;
            q["node"]["opacity"]=0xff,q["spriteFrame"]=this["titleSpriteFrameList"][b],cc["tween"](q["node"])['to'](0.3,W,F)['to'](0.3,b)['to'](0.2,J,{
              'easing':J["TweenEasingTypes"]["cubicOut"]}
            )["start"]();
          }
          else{
            var d=y[this["MIDDLE_REEL_INDEX"]],x=this["node"]["convertToNodeSpaceAR"](this['ev']["getSlotItemWorldPosition"]([d])[0x0]);
            return cc['v2'](x['x'],x['y']),0x5!==d?cc['v2'](x['x'],x['y']+this["PAYOUT_NUMBER_OFFSET"]):cc['v2'](x['x'],x['y']+this["PAYOUT_NUMBER_OFFSET_LINE_FIVE"]);
          }
        }
        ,N["prototype"]['lv']=function(y){
          var Ed=E8;
          for(var d=0x0;
          d<y;
          d++)this['$d']["put"](cc["instantiate"](this["paySelectItemPrefab"]));
        }
        ,N["prototype"]['_v']=function(){
          var Et=E8;
          return this['$d']["size"]()>0x0?this['$d']["get"]():cc["instantiate"](this["paySelectItemPrefab"]);
        }
        ,N["prototype"]['bv']=function(y){
          var Ex=E8;
          this['$d']["put"](y);
        }
        ,__decorate([O(cc["Prefab"])],N["prototype"],"paySelectItemPrefab",void 0x0),__decorate([O(cc["Node"])],N["prototype"],"paySelectItemHolderNode",void 0x0),__decorate([O(cc["Node"])],N["prototype"],"payoutNumberNode",void 0x0),__decorate([O(cc["Node"])],N["prototype"],"payoutNumberNodeHolder",void 0x0),__decorate([O(cc["Node"])],N["prototype"],"payoutNumberGlowVFX",void 0x0),__decorate([O(cc["Mask"])],N["prototype"],"mask",void 0x0),__decorate([O(cc["Node"])],N["prototype"],"wildHolder",void 0x0),__decorate([G],N);
      }
      (cc["Component"]);
      A["default"]=Y,cc["_RF"]["pop"]();
    }
    else{
      O&&V();
    }
  }

window.__FD_MODULES["PaySelectEffectController"]=module.exports;
}).call(this);
