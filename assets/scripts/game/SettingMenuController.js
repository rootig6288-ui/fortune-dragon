// Restored from the original Cocos module factory: SettingMenuController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var kO=lf;
  if(!cc["_RF"]["push"](l,"fba916JMWpJiL2n5fnfp4nN","SettingMenuController")){
    if("kyYnY"==="kyYnY"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X),V["SettingMenuController"]=void 0x0;
      var A=require("./CanvasResizeBroadcaster"),M=require("./HitPassThrough"),w=require("./Utils"),Q=require("./BVFramework"),S=cc["_decorator"],f=S["ccclass"],I=S["property"],R=function(Z){
        var kY=kO;
        function H(){
          var kC=m;
          var G=null!==Z&&Z["apply"](this,arguments)||this;
          return G["blackTintBackground"]=void 0x0,G["dimBackground"]=void 0x0,G["subControllerHolder"]=void 0x0,G["menusLayerHolder"]=void 0x0,G["defaultMenuLayerNode"]=void 0x0,G["subControllerBG"]=void 0x0,G["settingInfoFooterFrontHolder"]=void 0x0,G["settingInfoFooterMiddleBottomHolder"]=void 0x0,G["settingInfoFooterBottomHolder"]=void 0x0,G["walletButtonSensor"]=void 0x0,G["hitPassThroughComponent"]=void 0x0,G["settingToast"]=void 0x0,G["settingToastBg"]=void 0x0,G["settingToastLabel"]=void 0x0,G["settingTurboSprite"]=void 0x0,G["settingTurboOnSprite"]=void 0x0,G["settingTurboOffSprite"]=void 0x0,G["featureBuyToast"]=void 0x0,G["featureBuyToastBg"]=void 0x0,G["featureBuyToastLayout"]=void 0x0,G["featureBuyToastLabel"]=void 0x0,G["featureBuyTurboSprite"]=void 0x0,G["reminderBoard"]=void 0x0,G["originalBetAmountLabel"]=void 0x0,G["reminderBoardLabel"]=void 0x0,G["holders"]=[],G["settingMenuUIBlock"]=void 0x0,G['cp']=!0x1,G['rp']=!0x0,G['hp']=[],G['_a']=[],G['ap']=!0x1,G["FRONT_MAX_HOLDER"]=0x4,G['lp']=!0x1,G['fp']=!0x1,G['dp']=0.2,G['vp']=!0x1,G['_p']=0x0,G['pp']=!0x1,G;
        }
        return __extends(H,Z),H["prototype"]["onLoad"]=function(){
          var kp=kY;
          this["defaultMenuLayerNode"]['y']=0x0,this["settingToast"]["opacity"]=0x0,this["featureBuyToast"]["opacity"]=0x0,this["featureBuyToast"]["active"]=!0x1,this["reminderBoard"]["active"]=!0x1,this["reminderBoard"]["opacity"]=0x1,this["blackTintBackground"]["active"]=!0x1,this["settingMenuUIBlock"]["active"]=!0x1,this["subControllerHolder"]["height"]=this['bp']=cc["view"]["getVisibleSize"]()["height"];
          var G=A["default"]["subscribe"](this['yi']["bind"](this));
          this['mp']="function"==typeof G?G:void 0x0,this['Sp']=Q["getGameContext"]();
        }
        ,H["prototype"]['yi']=function(){
          var kN=kY;
          var G=this,O=this['gp'];
          this['gp']=void 0x0,O&&O();
          var C=[];
          this['ap']?C["push"](function(){
            var ky=kN;
            var Y=cc["view"]["getVisibleSize"]()["height"],p=G['yp']();
            G["subControllerHolder"]["height"]=Y-p,G["subControllerBG"]["height"]=Y;
          }
          ):C["push"](function(){
            var kd=kN;
            if(void 0x0===G['bp'])throw Error("SettingMenuController :: _onSizeChanged : Please update holder height using updateSubControllerHolderHeight first!");
            var Y=G['yp']();
            G["subControllerHolder"]["height"]=G['bp'],G["subControllerBG"]["height"]=G['bp']+Y;
          }
          ),this['gp']=w["sequenceCallback"](w["delayCallback"](0x0))(function(){
            var kt=kN;
            G['gp']=void 0x0;
            for(var Y=0x0;
            Y<C["length"];
            Y++)C[Y]();
          }
          );
        }
        ,H["prototype"]["onDestroy"]=function(){
          var G=this['mp'];
          this['mp']=void 0x0,G&&G();
        }
        ,H["prototype"]["setBetChangeReminderLabel"]=function(G){
          var kx=kY;
          this["reminderBoardLabel"]["string"]=G;
        }
        ,H["prototype"]["showBetReminderBoard"]=function(G){
          var kq=kY;
          var O={
          }
          ;
          O["opacity"]=0xff;
          this['fp']||(this['fp']=!0x0,this["reminderBoard"]["active"]=!0x0,cc["Tween"]["stopAllByTarget"](this["reminderBoard"]),cc["tween"](this["reminderBoard"])['to'](0.2,O)["start"](),this["originalBetAmountLabel"]["string"]=G);
        }
        ,H["prototype"]["hideBetReminderBoard"]=function(){
          var kW=kY;
          var G=this;
          var O={
          }
          ;
          O["opacity"]=0x0;
          this['fp']&&(this['fp']=!0x1,cc["Tween"]["stopAllByTarget"](this["reminderBoard"]),cc["tween"](this["reminderBoard"])['to'](0.2,O)["call"](function(){
            var kh=kW;
            G["reminderBoard"]["active"]=!0x1;
          }
          )["start"]());
        }
        ,H["prototype"]["isSettingBetReminderBoardShowed"]=function(){
          return this['fp'];
        }
        ,H["prototype"]["cancelToChangeBetAmount"]=function(){
          this['Cp']&&this['Cp']();
        }
        ,H["prototype"]["confirmToChangeBetAmount"]=function(){
          this['Mp']&&this['Mp']();
        }
        ,H["prototype"]["setBetReminderCancelAndConfirmCallback"]=function(G,O){
          this['Cp']=G,this['Mp']=O;
        }
        ,H["prototype"]["showSettingTurboToast"]=function(G,O,C){
          var kF=kY;
          var Y=this;
          void 0x0===C&&(C=0x2);
          var p=this['Ip'];
          this['Ip']=void 0x0,p&&p(),cc["Tween"]["stopAllByTarget"](this["settingToast"]),p||(this["settingToast"]["opacity"]=0x1),this["settingToastLabel"]["string"]=G,this['Ip']=w["delayCallback"](0x0)(function(){
            var kb=kF;
            var N={
            }
            ;
            N["scale"]=1.2;
            var y={
            }
            ;
            y["scale"]=0x1;
            var d={
            }
            ;
            d["opacity"]=0x0;
            Y["settingToastBg"]["width"]=Y["settingToastLabel"]["node"]["width"]+0x60,Y["settingToastBg"]["height"]=Y["settingToastLabel"]["node"]["height"]+0x12,Y["settingToast"]["opacity"]=0xff,cc["tween"](Y["settingToast"])['to'](0.1,N)['to'](0.1,y)["delay"](C)['to'](0.3,d)["call"](function(){
              Y['Ip']=void 0x0;
            }
            )["start"]();
          }
          );
        }
        ,H["prototype"]["showSettingToast"]=function(G,O){
          var kJ=kY;
          var C=this;
          void 0x0===O&&(O=0x2);
          var Y=this['Ip'];
          this['Ip']=void 0x0,Y&&Y(),cc["Tween"]["stopAllByTarget"](this["settingToast"]),Y||(this["settingToast"]["opacity"]=0x1),this["settingToastLabel"]["string"]=G,this['Ip']=w["delayCallback"](0x0)(function(){
            var kc=kJ;
            var p={
            }
            ;
            p["scale"]=1.2;
            var N={
            }
            ;
            N["scale"]=0x1;
            var y={
            }
            ;
            y["opacity"]=0x0;
            C["settingToastBg"]["width"]=C["settingToastLabel"]["node"]["width"]+0x60,C["settingToastBg"]["height"]=C["settingToastLabel"]["node"]["height"]+0x12,C["settingToast"]["opacity"]=0xff,cc["tween"](C["settingToast"])['to'](0.1,p)['to'](0.1,N)["delay"](O)['to'](0.3,y)["call"](function(){
              var ke=kc;
              if("IOhxN"!=="IOhxN"){
                if(X['id']===A)return;
                if(!w||!M['id'])return;
              }
              else{
                C['Ip']=void 0x0;
              }
            }
            )["start"]();
          }
          );
        }
        ,H["prototype"]["hideSettingToast"]=function(){
          var kE=kY;
          if("PrCyM"==="GTtlB"){
            this["uiHelper"]=this["generalControllers"]=void 0x0,C();
          }
          else{
            var G=this,O=this['Ip'];
            var C={
            }
            ;
            C["opacity"]=0x0;
            this['Ip']=void 0x0,O&&O(),cc["Tween"]["stopAllByTarget"](this["settingToast"]),cc["tween"](this["settingToast"])['to'](0.3,C)["call"](function(){
              G['Ip']=void 0x0;
            }
            )["start"]();
          }
        }
        ,H["prototype"]["showFeatureBuyToast"]=function(G,O){
          var kU=kY;
          if("YlJre"==="YlJre"){
            var C=this;
            void 0x0===O&&(O=0x2);
            var Y=this['Op'];
            this['Op']=void 0x0,Y&&Y(),this["featureBuyToast"]["active"]=!0x0,cc["Tween"]["stopAllByTarget"](this["featureBuyToast"]),cc["Tween"]["stopAllByTarget"](this["featureBuyTurboSprite"]["node"]),this["featureBuyTurboSprite"]["node"]["active"]=!0x1,this["featureBuyTurboSprite"]["node"]["opacity"]=0x0,Y||(this["featureBuyToast"]["opacity"]=0x1),this["featureBuyToastLabel"]["string"]=G,this['Op']=w["delayCallback"](0x0)(function(){
              var kz=kU;
              var p={
              }
              ;
              p["scale"]=1.2;
              var N={
              }
              ;
              N["scale"]=0x1;
              var y={
              }
              ;
              y["opacity"]=0x0;
              C["featureBuyToastBg"]["width"]=C["featureBuyToastLabel"]["node"]["width"]-0x32,C["featureBuyToastBg"]["height"]=C["featureBuyToastLabel"]["node"]["height"]+0x28,C["featureBuyToast"]["opacity"]=0xff,cc["tween"](C["featureBuyToast"])['to'](0.1,p)['to'](0.1,N)["delay"](O)['to'](0.3,y)["call"](function(){
                var kB=kz;
                if("qFGCg"!=="pWGHW"){
                  C['Op']=void 0x0;
                }
                else{
                  this["cancelCloseBook"]=p;
                }
              }
              )["start"]();
            }
            );
          }
          else{
            var p=this["beginPullPos"]['y']-l["touch"]["getLocation"]()['y'];
            this['ho']&&0x1===this["pullDir"]?(p<0x0&&(p=0x0),this['ho'](p)):this['uo']&&0x2===this["pullDir"]&&(p>0x0&&(p=0x0),this['uo'](V["abs"](p)));
          }
        }
        ,H["prototype"]["hideFeatureBuyToast"]=function(){
          var kj=kY;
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
        ,H["prototype"]["setFeatureBuyToastNodePosition"]=function(G,O,C){
          var kk=kY;
          if("YYhYA"!=="MWZan"){
            this["featureBuyToast"]["setPosition"](G,O,C);
          }
          else{
            var Y=null!==l&&V["apply"](this,arguments)||this;
            return Y["autoSnap"]=!0x0,Y['vi']={
            }
            ,Y['_i']={
            }
            ,Y;
          }
        }
        ,H["prototype"]["buttonsHolder"]=function(){
          var kg=kY;
          if("AAzwL"!=="bknDa"){
            return this["holders"];
          }
          else{
            w>=this['Ci']&&(Q=0x0),this['Oi'](this["content"]["children"][S]["children"][0x0]);
            var O=this['pi']["getItem"](this,f,this['Si']);
            this["constChildList"][this["content"]["children"][M]["slotID"]]=O,this["constChildList"][this["content"]["children"][I]["slotID"]]["cellIndex"]=R,this["content"]["children"][Z]["zIndex"]=this["content"]["children"]["length"]-0x1,O["parent"]=this["content"]["children"][H];
          }
        }
        ,H["prototype"]["addMenuItem"]=function(G){
          var kT=kY;
          if("KmOkc"==="KmOkc"){
            return this["holders"][this['hp']["length"]]["addChild"](G),this['hp']["push"](G),this['Ap'](),this["holders"][this['hp']["length"]-0x1];
          }
          else{
            var O=this["delegate"];
            return!(O&&O["enableChangePage"]&&!O["enableChangePage"]());
          }
        }
        ,H["prototype"]["replaceMenuItems"]=function(G){
          var ku=kY;
          this['hp']["length"]=0x0;
          for(var O=0x0,C=G["length"];
          O<C;
          O++)this['hp']["push"](G[O]);
          this['Ap']();
        }
        ,H["prototype"]['Ap']=function(){
          var kr=kY;
          this['_a']["length"]=0x0;
          for(var G=0x0,O=this['hp']["length"];
          G<O;
          G++)if(this['rp']){
            if(G>=this["FRONT_MAX_HOLDER"])break;
            this['_a']["push"](this['hp'][G]);
          }
          else G>=this["FRONT_MAX_HOLDER"]&&this['_a']["push"](this['hp'][G]);
        }
        ,H["prototype"]["isItemVisible"]=function(G){
          var ka=kY;
          return-0x1!==this['_a']["indexOf"](G);
        }
        ,H["prototype"]["visibleItems"]=function(){
          var kP=kY;
          return this['_a']["slice"]();
        }
        ,H["prototype"]["getTotalItems"]=function(){
          var ki=kY;
          return this['hp']["slice"]();
        }
        ,H["prototype"]["isIdle"]=function(){
          var kL=kY;
          if("xfQnX"==="KmOBi"){
            void 0x0===V&&(X=!0x1),this['dv'](A,this['gl']),this["unscheduleAllCallbacks"](),this['sv']=!0x1;
            var G=this['hv'];
            this['hv']=void 0x0,G&&G();
          }
          else{
            return!this['cp']&&this['rp'];
          }
        }
        ,H["prototype"]["isShowingDefaultMenu"]=function(){
          return this['rp'];
        }
        ,H["prototype"]["setHitPassThroughPosAndSize"]=function(G,O,C,Y){
          var g0=kY;
          if("Zhahm"==="Zhahm"){
            var p=this["walletButtonSensor"]["convertToNodeSpaceAR"](cc['v2'](G,O));
            this["hitPassThroughComponent"]["passPoint"]=cc['v2'](p['x'],p['y']),this["hitPassThroughComponent"]["passSize"]=cc["size"](C,Y);
          }
          else{
            var N=V["apply"](X,arguments);
            A=null;
            return N;
          }
        }
        ,H["prototype"]["setHidden"]=function(G){
          var g1=kY;
          this["node"]["active"]=!G;
        }
        ,H["prototype"]["getSettingInfoFooterFrontHolder"]=function(){
          var g2=kY;
          return this["settingInfoFooterFrontHolder"];
        }
        ,H["prototype"]["getSettingInfoFooterBottomHolder"]=function(){
          var g3=kY;
          if("tZpKS"!=="IaizL"){
            return this["settingInfoFooterBottomHolder"];
          }
          else{
            this["bonusBgAvatarSpine"]["skeletonData"]=A,this["bonusFgAvatarSpine"]["skeletonData"]=w,this["mainAvatarSpine"]["skeletonData"]=M,this['js'](),this['xs'](),this['Rs']=!0x1,this["bonusBgAvatarSpine"]["node"]["removeFromParent"](!0x1),V["addChild"](this["bonusBgAvatarSpine"]["node"]),this['Ds']=w["MAIN_GAME"],this['Ws']();
          }
        }
        ,H["prototype"]["getSettingInfoFooterMiddleBottomHolder"]=function(){
          var g4=kY;
          return this["settingInfoFooterMiddleBottomHolder"];
        }
        ,H["prototype"]["setMenusLayerHolderOffsetPosition"]=function(G,O){
          var g5=kY;
          var C=this["menusLayerHolder"];
          C["setPosition"](C['x']+G,C['y']+O);
        }
        ,H["prototype"]["setSubControllerHolderMoveDuration"]=function(G){
          this['dp']=G;
        }
        ,H["prototype"]['yp']=function(){
          var g6=kY;
          if("loFSQ"==="loFSQ"){
            return this["node"]["parent"]["convertToWorldSpaceAR"](cc['v2'](this["node"]['x'],this["node"]['y']))['y'];
          }
          else{
            G&&O(),C&&Y();
            var G=p["adapter"];
            if(G&&N['id'])if(y>0x0){
              var O=G["getInstantVolume"](U['id']);
              O>0x0?(0x0===z&&G["once"]("fade",function(){
                var g7=g6;
                G["stop"](G['id']);
              }
              ,j['id']),G["fade"](O,k,O/0x1*g)):G["stop"]();
            }
            else G["stop"]();
            b["state"]=void 0x0,J["adapter"]=void 0x0,Q["bonus"]=!0x1,A["key"]=void 0x0,E['id']=void 0x0;
          }
        }
        ,H["prototype"]["getGapBetweenBottomScreenValue"]=function(){
          return this['yp']();
        }
        ,H["prototype"]["updateSubControllerHolderHeight"]=function(G){
          var g8=kY;
          this["subControllerHolder"]["height"]=this['bp']=G;
        }
        ,H["prototype"]["isPanelTouchMoving"]=function(){
          var g9=kY;
          if("zUKgx"!=="GwUVv"){
            return this['lp'];
          }
          else{
            return null!==l&&V["apply"](this,arguments)||this;
          }
        }
        ,H["prototype"]["startMovePanel"]=function(G,O){
          var gv=kY;
          if("iAXrw"==="iAXrw"){
            this['cp']||(this['lp']=!0x1,this['vp']=!0x1,this["subControllerHolder"]["height"]=O,this["subControllerHolder"]['y']=-O,this['_p']=G,this["subControllerBG"]["height"]=this['yp']()+O);
          }
          else{
            this["languageSensitiveLayoutList"]["forEach"](function(C){
              var gK=gv;
              return C["horizontalDirection"]=l?cc["Layout"]["HorizontalDirection"]["RIGHT_TO_LEFT"]:cc["Layout"]["HorizontalDirection"]["LEFT_TO_RIGHT"];
            }
            );
          }
        }
        ,H["prototype"]["movePanel"]=function(G){
          var gD=kY;
          if(!this['cp']){
            if("jcKxP"==="jcKxP"){
              this['lp']=!0x0;
              var O=this["subControllerHolder"],C=this["subControllerHolder"]["height"],Y=O["parent"]["convertToNodeSpaceAR"](cc['v2'](0x0,G))['y'],p=Math["abs"](this['_p']-G);
              this['vp']?(O['y']=Y-C,O['y']>=0x0&&(O['y']=0x0)):p>0x3c?G>this['_p']&&(this['vp']=!0x0,this["subControllerBG"]["opacity"]=0xff,this['Bp']&&this['Bp']()):O['y']=Y-C;
            }
            else{
              l&&V();
            }
          }
        }
        ,H["prototype"]["closePanel"]=function(){
          var gm=kY;
          var G=this;
          if(!this['cp']){
            this['cp']=!0x0;
            var O=this["subControllerHolder"]["height"]+this['yp']();
            cc["tween"](this["subControllerHolder"])['to'](this['dp'],{
              'position':cc['v3'](0x0,-O,0x0)}
            )["call"](function(){
              var gl=gm;
              G['cp']=!0x1,G['lp']=!0x1,G["subControllerBG"]["opacity"]=0x0;
            }
            )["start"]();
          }
        }
        ,H["prototype"]["getCurrentPanelTopPositionY"]=function(){
          var gV=kY;
          if("OCoen"!=="DTwYE"){
            var G=this["subControllerHolder"];
            return G['y']+G["height"];
          }
          else{
            this['ns']=void 0x0;
          }
        }
        ,H["prototype"]["setWalletButtonLock"]=function(G){
          var gX=kY;
          if("BgaLo"!=="FYpVU"){
            void 0x0===G&&(G=!0x1),this['pp']=G;
          }
          else{
            var O=function(){
              O&&A();
            }
            ;
            var C={
            }
            ;
            C["opacity"]=0x0;
            'sd'===this["definition"]?cc["tween"](this["mainAvatarSpine"]["node"])['to'](0.2,C)["call"](O)["start"]():O();
          }
        }
        ,H["prototype"]["interactableWalletButton"]=function(G,O){
          var gA=kY;
          !0x1===this['pp']&&!G&&O&&this["closePanel"]();
        }
        ,H["prototype"]["setMenuUIBlock"]=function(G){
          var go=kY;
          if("nuTrK"==="htVIa"){
            var d=function(){
              Q&&d();
            }
            ,x=this['Be'],q=x["paySelectEffectController"],W=x["slotTintController"],F=x["wildEffectController"],b=x["slotController"],J=x["sureWinController"],E=M["gameDataSource"]["transactionModel"],U=E["winLines"],z=E["previousWinPos"],B=E["wildPositions"],j=x["gameDataSource"]["systemModel"]["featureBuy"];
            if(j&&j["isSupported"]&&J&&(J["setHasWinLine"]=!!U,J["checkIfCanShowInfo"]()),U&&U["rawData"]&&W["fadeIn"](0x0),U&&U["rawData"]||z){
              var k=U&&U["rawData"]?U["rawData"]:null,g=b["getSlotItem"](B);
              F["spawnWildItem"](B,g),q["playAllLines"](k,!0x0,Q["settingMenuHelper"]["turboSpinOn"],d);
            }
            else d();
          }
          else{
            this["settingMenuUIBlock"]["active"]=G;
          }
        }
        ,__decorate([I(cc["Node"])],H["prototype"],"blackTintBackground",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"dimBackground",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"subControllerHolder",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"menusLayerHolder",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"defaultMenuLayerNode",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"subControllerBG",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"settingInfoFooterFrontHolder",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"settingInfoFooterMiddleBottomHolder",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"settingInfoFooterBottomHolder",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"walletButtonSensor",void 0x0),__decorate([I(M["default"])],H["prototype"],"hitPassThroughComponent",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"settingToast",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"settingToastBg",void 0x0),__decorate([I(cc["Label"])],H["prototype"],"settingToastLabel",void 0x0),__decorate([I(cc["Sprite"])],H["prototype"],"settingTurboSprite",void 0x0),__decorate([I(cc["SpriteFrame"])],H["prototype"],"settingTurboOnSprite",void 0x0),__decorate([I(cc["SpriteFrame"])],H["prototype"],"settingTurboOffSprite",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"featureBuyToast",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"featureBuyToastBg",void 0x0),__decorate([I(cc["Layout"])],H["prototype"],"featureBuyToastLayout",void 0x0),__decorate([I(cc["RichText"])],H["prototype"],"featureBuyToastLabel",void 0x0),__decorate([I(cc["Sprite"])],H["prototype"],"featureBuyTurboSprite",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"reminderBoard",void 0x0),__decorate([I(cc["Label"])],H["prototype"],"originalBetAmountLabel",void 0x0),__decorate([I(cc["Label"])],H["prototype"],"reminderBoardLabel",void 0x0),__decorate([I([cc["Node"]])],H["prototype"],"holders",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"settingMenuUIBlock",void 0x0),__decorate([f],H);
      }
      (cc["Component"]);
      V["SettingMenuController"]=R,cc["_RF"]["pop"]();
    }
    else{
      var Z=this['_i'][l];
      V=cc["instantiate"](Z);
    }
  }

window.__FD_MODULES["SettingMenuController"]=module.exports;
}).call(this);
