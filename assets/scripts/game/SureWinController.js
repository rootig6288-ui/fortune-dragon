// Restored from the original Cocos module factory: SureWinController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v3B=lf;
  if(!cc["_RF"]["push"](l,"2b5c8WZn4xCMrmujqSLL6+F","SureWinController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./Utils"),M=require("./Easing"),w=require("./AudioManager"),Q=require("./GeneralAudio"),S=cc["_decorator"],f=S["ccclass"],I=S["property"],R=function(Z){
      var v3k=v3B;
      function H(){
        var v3j=m;
        var G=null!==Z&&Z["apply"](this,arguments)||this;
        return G["FADE_DURATION"]=0.1,G["STAY_DURATION"]=0x2,G["SHOW_INFO_INTERVAL"]=0x5,G["SEMIOPAQUE"]=0x7d,G["titleSprite"]=void 0x0,G["onSprite"]=void 0x0,G["offSprite"]=void 0x0,G["descriptionSprite"]=void 0x0,G["betSprite"]=void 0x0,G["onBg"]=void 0x0,G["offBg"]=void 0x0,G["swButtonHitbox"]=void 0x0,G["buttonGraphicsHolder"]=void 0x0,G["ropeNode"]=void 0x0,G["betAmountNumberDisplayNode"]=void 0x0,G["onHoverHolder"]=void 0x0,G["windowPopoutHolder"]=void 0x0,G["settingMenuFrameHolder"]=void 0x0,G["swGoldenFrameGlow"]=void 0x0,G["swGoldenPowderAnim"]=void 0x0,G["swWalletGoldenPowderAnim"]=void 0x0,G["swWalletPrize"]=void 0x0,G['Jg']=void 0x0,G['Qg']=void 0x0,G["betAmountNumberDisplay"]=void 0x0,G['Mn']=void 0x0,G['Zg']=void 0x0,G['Xg']=void 0x0,G['$g']=void 0x0,G['gl']=void 0x0,G['In']=!0x1,G['ty']=!0x1,G['iy']=void 0x0,G['sy']=void 0x0,G['ey']=void 0x0,G['ny']=void 0x0,G['oy']=void 0x0,G['hy']=void 0x0,G['ay']=void 0x0,G;
      }
      return __extends(H,Z),H["prototype"]["init"]=function(G,O){
        var v3g=v3k;
        this['Zg']=!0x1,this['Xg']=!0x1,this['$g']=!0x1,this['gl']=!0x1,this["setIsSureWinOn"](G),this["betAmountNumberDisplay"]=this["betAmountNumberDisplayNode"]["getComponent"]("NumberDisplayController"),this['sy']=!0x1,this["clearEffects"](),this["checkIfShowSettingMenuFrame"](G),this["playSwGoldenPowderAnim"](),this['ay']=O,O["off"](cc["Node"]["EventType"]["SIZE_CHANGED"],this['uy']["bind"](this)),O['on'](cc["Node"]["EventType"]["SIZE_CHANGED"],this['uy']["bind"](this));
      }
      ,H["prototype"]["initSureWinPosition"]=function(){
        var v3T=v3k;
        var G=this['ay'];
        if(G){
          var O=G["convertToWorldSpaceAR"](cc['v3']()),C=this["swWalletPrize"]["parent"]["convertToNodeSpaceAR"](O);
          this["swWalletPrize"]["setScale"](G["scale"]),this["swWalletPrize"]["setPosition"](C),this["swWalletPrize"]["setContentSize"](G["getContentSize"]()),this["swWalletGoldenPowderAnim"]["node"]["setPosition"](C),this["swWalletPrize"]["scaleY"]=1.3,this["swWalletPrize"]["scaleX"]=0.95,this["swWalletPrize"]['y']+=0x7,this["swWalletGoldenPowderAnim"]["node"]['x']+=0x50;
        }
      }
      ,H["prototype"]['uy']=function(){
        var v3u=v3k;
        this['ay']&&this["swWalletPrize"]["setContentSize"](this['ay']["getContentSize"]());
      }
      ,H["prototype"]["show"]=function(G,O){
        var v3r=v3k;
        void 0x0===G&&(G=!0x1),void 0x0===O&&(O=!0x1),this['gl']||(this["node"]["active"]=!0x0,this['Mn']?(this["setIsSureWinOn"](!0x0),this['Jg']&&this['Jg'](O)):(this["setIsSureWinOn"](!0x1),this['Qg']&&this['Qg'](O)),this['Zg']?this["setIsInteractable"](!0x1,G):this["setIsInteractable"](!0x0,G),this["enableHover"](),this["checkIfCanShowInfo"](),this["clearEffects"](),this["playSwGoldenPowderAnim"]());
      }
      ,H["prototype"]["hide"]=function(G){
        var v3a=v3k;
        if("imDnn"!=="imDnn"){
          this['Ja']||l["prototype"]['xi']["call"](this,V);
        }
        else{
          void 0x0===G&&(G=!0x1),this['Qg']&&this['Qg'](!0x1),this['ly'](!0x1),this["disableHover"](),G?this['vy'](0x0,!0x0,0x0):this['vy'](0x0,!0x1,0.2);
        }
      }
      ,H["prototype"]["turnOnAndOffSwGoldenFrameGlow"]=function(G){
        var v3P=v3k;
        var O={
        }
        ;
        O["opacity"]=0xff;
        var C={
        }
        ;
        C["opacity"]=0x0;
        cc["tween"](this["swGoldenFrameGlow"])['to'](0.3,O)['to'](0.3,C)["call"](function(){
          var v3i=v3P;
          if("ybRFi"!=="ybRFi"){
            var Y;
            return(Y=this['kc']["slotItemHandler"])["getSlotItems"]["apply"](Y,__spread(O));
          }
          else{
            G&&G();
          }
        }
        )["start"]();
      }
      ,H["prototype"]["clearSwGoldenFrameGlow"]=function(){
        var v3L=v3k;
        this["swGoldenFrameGlow"]["stopAllActions"](),this["swGoldenFrameGlow"]["opacity"]=0x0;
      }
      ,H["prototype"]["playSwGoldenPowderAnim"]=function(){
        var v40=v3k;
        this["swGoldenPowderAnim"]["node"]["opacity"]=0xff,this["swGoldenPowderAnim"]["play"]();
      }
      ,H["prototype"]["stopSwGoldenPowderAnim"]=function(){
        var v41=v3k;
        this["swGoldenPowderAnim"]["node"]["opacity"]=0x0,this["swGoldenPowderAnim"]["setCurrentTime"](0x0),this["swGoldenPowderAnim"]["stop"]();
      }
      ,H["prototype"]["clearSwGoldenPowderAnim"]=function(){
        var v42=v3k;
        this["stopSwGoldenPowderAnim"]();
      }
      ,H["prototype"]["clearEffects"]=function(){
        var v43=v3k;
        this["clearSwGoldenFrameGlow"](),this["clearSwGoldenPowderAnim"]();
      }
      ,H["prototype"]["destroy"]=function(){
        var v44=v3k;
        return this["disableHover"](),this["node"]["destroy"](),Z.prototype.destroy.call(this);
      }
      ,H["prototype"]['_y']=function(){
        var v45=v3k;
        if("dgSvV"!=="uyYPg"){
          this["betAmountNumberDisplay"]["clear"](),this["betAmountNumberDisplay"]["displayNumber"](this['iy']);
        }
        else{
          var G=this['pi']["getCellSize"](X);
          A=G["width"],w=G["height"]+M;
        }
      }
      ,H["prototype"]["setCostPerSpin"]=function(G){
        this['iy']=G,this['_y']();
      }
      ,Object["defineProperty"](H["prototype"],"activeSureWinCallback",{
        'set':function(G){
          this['Jg']=G;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](H["prototype"],"deactiveSureWinCallback",{
        'set':function(G){
          this['Qg']=G;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](H["prototype"],"setIsAutoSpin",{
        'set':function(G){
          this['Zg']=G;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](H["prototype"],"setHasWinLine",{
        'set':function(G){
          this['$g']=G;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](H["prototype"],"setIsFreeSpin",{
        'set':function(G){
          var v46=v3k;
          if("JpWMJ"!=="aXHOF"){
            this['gl']=G;
          }
          else{
            Y["key"]&&p["stopAudioIfPlaying"](N["key"],y>0x0,d);
            var O=x(q["FREE_SPIN_LOOP"]);
            W["adapter"]=O,f["key"]=void 0x0,F["state"]=b["FREE_SPIN_LOOP"],J["bonus"]=!0x0,Q=A,!E&&O["isPlaying"]()&&O["stop"](),U>0x0?(O["setVolume"](0x0),!O["isPlaying"]()&&(z['id']=O["play"]()),O["fade"](0x0,B,j)):(O["setVolume"](k),!O["isPlaying"]()&&(g['id']=O["play"]()));
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](H["prototype"],"getIsSureWin",{
        'get':function(){
          var v47=v3k;
          if("YPPgo"!=="YPPgo"){
            l["mbCoinDropAnimation"]["node"]["opacity"]=0xff,V["mbCoinDropAnimation"]["play"]();
          }
          else{
            return this['Mn'];
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),H["prototype"]["setIsInteractable"]=function(G,O){
        var v48=v3k;
        var C=this;
        void 0x0===O&&(O=!0x1),this['In']=G,O?(this["swButtonHitbox"]["interactable"]=G,G?(this['vy'](0xff,!0x0,0x0),this['sy']&&this['py']()):this['vy'](this["SEMIOPAQUE"],!0x0,0x0)):(this["titleSprite"]["node"]["stopAllActions"](),this["onSprite"]["node"]["stopAllActions"](),this["offSprite"]["node"]["stopAllActions"](),G?this['vy'](0xff,!0x1,0.2,function(){
          var v49=v48;
          C["swButtonHitbox"]["interactable"]=G,C['sy']&&C['py']();
        }
        ):(this["swButtonHitbox"]["interactable"]=G,this['Xg']=!0x1,this["swGoldenFrameGlow"]["stopAllActions"](),this["swGoldenFrameGlow"]["opacity"]=0x0,this['vy'](this["SEMIOPAQUE"],!0x1,0.2)));
      }
      ,H["prototype"]["setLocalizedSpriteFrame"]=function(G){
        var v4v=v3k;
        if("xqbdQ"!=="xqbdQ"){
          var O=V["get"]("bvframework")["AnalyticsHelper"];
          for(var C in O)X["exports"][C]=O[C];
          A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
        }
        else{
          this['oy']=G["getSpriteFrame"]("sw_title_on"),this['hy']=G["getSpriteFrame"]("sw_title_off"),this["descriptionSprite"]["spriteFrame"]=G["getSpriteFrame"]("sw_desc"),this["betSprite"]["spriteFrame"]=G["getSpriteFrame"]("sw_bet"),this["onSprite"]["spriteFrame"]=G["getSpriteFrame"]("sw_on"),this["offSprite"]["spriteFrame"]=G["getSpriteFrame"]("sw_off");
        }
      }
      ,H["prototype"]["setIsSureWinOn"]=function(G){
        var v4K=v3k;
        this['Mn']=G,this["onBg"]["opacity"]=this['Mn']?0xff:0x0,this["onSprite"]["node"]["opacity"]=this['Mn']?0xff:0x0,this["offBg"]["opacity"]=this['Mn']?0x0:0xff,this["offSprite"]["node"]["opacity"]=this['Mn']?0x0:0xff,this['by'](this['Mn']);
      }
      ,H["prototype"]['by']=function(G){
        var v4D=v3k;
        this["titleSprite"]["spriteFrame"]=G?this['oy']:this['hy'];
      }
      ,H["prototype"]["toggleSureWin"]=function(){
        var v4m=v3k;
        var G=this;
        if(!0x1!==this['In']){
          if("XDdeK"!=="XDdeK"){
            this["dataSource"]["transactionModel"]["winLines"]?this["playAllLines"](N):y&&d();
          }
          else{
            var O={
            }
            ;
            O["opacity"]=0xff;
            var C={
            }
            ;
            C["opacity"]=0x0;
            var Y=cc["tween"]()['to'](0.3,O),p=cc["tween"]()['to'](0.3,C);
            var N={
            }
            ;
            N["opacity"]=0x0;
            var y={
            }
            ;
            y["opacity"]=0x0;
            var d={
            }
            ;
            d["opacity"]=0x0;
            var x={
            }
            ;
            x["opacity"]=0xff;
            var q={
            }
            ;
            q["opacity"]=0xff;
            var W={
            }
            ;
            W["opacity"]=0xff;
            var F={
            }
            ;
            F["opacity"]=0x0;
            this['sy']||(this["clearSwGoldenFrameGlow"](),this["turnOnAndOffSwGoldenFrameGlow"]()),this['Mn']?(this['Mn']=!0x1,this['Qg']&&this['Qg'](!0x0),this["swButtonHitbox"]["interactable"]=!0x1,p["clone"](this["onBg"])["start"](),p["clone"](this["onSprite"]["node"])["start"](),Y["clone"](this["offBg"])["start"](),Y["clone"](this["offSprite"]["node"])["start"](),cc["tween"](this["windowPopoutHolder"])['to'](this["FADE_DURATION"],N)["start"](),this["swWalletPrize"]["stopAllActions"](),this["swWalletPrize"]["opacity"]=0xff,cc["tween"](this["swWalletPrize"])['to'](0.3,y)["start"](),this["swWalletGoldenPowderAnim"]["node"]["stopAllActions"](),cc["tween"](this["swWalletGoldenPowderAnim"]["node"])['to'](0.3,d)["start"](),this["swWalletGoldenPowderAnim"]["play"](),this['Xg']=!0x1,this['my'](),this["checkIfCanShowInfo"]()):(this['Mn']=!0x0,this['Jg']&&this['Jg'](!0x0),this["swButtonHitbox"]["interactable"]=!0x1,Y["clone"](this["onBg"])["start"](),Y["clone"](this["onSprite"]["node"])["start"](),p["clone"](this["offBg"])["start"](),p["clone"](this["offSprite"]["node"])["start"](),cc["tween"](this["windowPopoutHolder"])['to'](this["FADE_DURATION"],x)["start"](),this["swWalletPrize"]["stopAllActions"](),this["swWalletPrize"]["opacity"]=0x0,cc["tween"](this["swWalletPrize"])['to'](0.3,q)["start"](),this["swWalletGoldenPowderAnim"]["node"]["stopAllActions"](),this["swWalletGoldenPowderAnim"]["node"]["opacity"]=0x0,this["swWalletGoldenPowderAnim"]["play"](),cc["tween"](this["swWalletGoldenPowderAnim"]["node"])['to'](0.2,W)["delay"](0x1)['to'](0.3,F)["call"](function(){
              var v4l=v4m;
              G["swWalletGoldenPowderAnim"]["node"]["opacity"]=0x0,G["swWalletGoldenPowderAnim"]["stop"](),G["swWalletGoldenPowderAnim"]["setCurrentTime"](0x0);
            }
            )["start"](),this['Xg']=!0x0,this['Sy'](),this['my'](),this['ey']=A["delayCallback"](this["FADE_DURATION"]+this["STAY_DURATION"])(function(){
              var v4V=v4m;
              var J={
              }
              ;
              J["opacity"]=0x0;
              G['Xg']=!0x1,cc["tween"](G["windowPopoutHolder"])['to'](G["FADE_DURATION"],J)["start"](),G["checkIfCanShowInfo"]();
            }
            )),this['by'](this['Mn']);
            var b=function(J,E){
              var v4X=v4m;
              if("OuGcB"==="wwlzP"){
                var B={
                }
                ;
                B["error"]=N;
                C=B;
              }
              else{
                var U={
                }
                ;
                U["easing"]=M["TweenEasingTypes"]["quadraticOut"];
                var z={
                }
                ;
                z["easing"]=M["TweenEasingTypes"]["cubicIn"];
                cc["tween"](J)['to'](0.15,{
                  'y':J['y']-0xc}
                ,U)['to'](0.1,{
                  'y':J['y']+0x3}
                )['to'](0.1,{
                  'y':J['y']}
                ,z)["call"](function(){
                  var v4A=v4X;
                  if("STvXl"==="STvXl"){
                    E&&E();
                  }
                  else{
                    'use strict';
                    if(!cc["_RF"]["push"](F,"0602bmSQ0NBZrhW+yhcJtSb","TweaksConfig")){
                      var B={
                      }
                      ;
                      B["value"]=!0x0;
                      p["defineProperty"](N,"__esModule",B),y("RtConfig"),d("GamePreference"),x("CreatorTweaks"),q("Utils"),W("QuitGame"),f("Printer"),F("TweaksData");
                      b["default"]=void 0x0,cc["_RF"]["pop"]();
                    }
                  }
                }
                )["start"]();
              }
            }
            ;
            b(this["buttonGraphicsHolder"],function(){
              var v4o=v4m;
              G["swButtonHitbox"]["interactable"]=!0x0;
            }
            ),b(this["ropeNode"]);
          }
        }
      }
      ,H["prototype"]["enableListener"]=function(){
        var v4M=v3k;
        if("UDhup"!=="cPyip"){
          this["onHoverHolder"]['on'](cc["Node"]["EventType"]["MOUSE_ENTER"],this["mouseEnter"],this),this["onHoverHolder"]['on'](cc["Node"]["EventType"]["MOUSE_LEAVE"],this["mouseLeave"],this);
        }
        else{
          l&&V();
        }
      }
      ,H["prototype"]["disableListener"]=function(){
        var v4s=v3k;
        if("XaOZJ"==="sEGAd"){
          'use strict';
          if(!cc["_RF"]["push"](X,"77926JsF5hDL5NbzKF89qZh","XHRHandler")){
            var G=G["get"]("bvframework")["XHRHandler"];
            for(var O in G)w["exports"][O]=G[O];
            Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
          }
        }
        else{
          this["onHoverHolder"]["off"](cc["Node"]["EventType"]["MOUSE_ENTER"]),this["onHoverHolder"]["off"](cc["Node"]["EventType"]["MOUSE_LEAVE"]);
        }
      }
      ,H["prototype"]["enableHover"]=function(){
        var v4w=v3k;
        this["windowPopoutHolder"]["stopAllActions"](),this["windowPopoutHolder"]["opacity"]=0x0,this['Sy'](),this["enableListener"]();
      }
      ,H["prototype"]["disableHover"]=function(){
        var v4Q=v3k;
        this["windowPopoutHolder"]["stopAllActions"](),this["windowPopoutHolder"]["opacity"]=0x0,this['Sy'](),this["disableListener"]();
      }
      ,H["prototype"]["mouseEnter"]=function(){
        var v4S=v3k;
        var G={
        }
        ;
        G["opacity"]=0xff;
        !0x1!==this['In']&&(this['Zg']||this['Xg']||(this['py'](),this['Mn']||this['Zg']||this['Xg']||this['$g']||(this["windowPopoutHolder"]["stopAllActions"](),cc["tween"](this["windowPopoutHolder"])['to'](this["FADE_DURATION"],G)["start"](),this['Sy']())));
      }
      ,H["prototype"]["mouseLeave"]=function(){
        var v4f=v3k;
        if("kUOaQ"==="LvQoI"){
          'use strict';
          if(!cc["_RF"]["push"](X,"c0badZnWvFI0LG/0J35BfII","GamePluginModel")){
            var C=C["get"]("bvframework")["GamePluginModel"];
            w["exports"]["default"]=C,Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
          }
        }
        else{
          var G=this;
          var O={
          }
          ;
          O["opacity"]=0x0;
          this['Xg']||(this['gy'](),this["windowPopoutHolder"]["stopAllActions"](),cc["tween"](this["windowPopoutHolder"])['to'](this["FADE_DURATION"],O)["start"](),this['Sy'](),this['ny']=A["delayCallback"](this["SHOW_INFO_INTERVAL"])(function(){
            var v4n=v4f;
            G["checkIfCanShowInfo"]();
          }
          ));
        }
      }
      ,H["prototype"]["checkIfCanShowInfo"]=function(){
        var v4I=v3k;
        !0x1===this['Mn']&&!0x1===this['Zg']&&!0x1===this['$g']&&!0x1===this['gl']?this["playShowInfo"]():this['Sy']();
      }
      ,H["prototype"]["playShowInfo"]=function(){
        var v4R=v3k;
        var G=this;
        this['ty']||(this['ty']=!0x0,this['Sy'](),this['ny']=A["delayCallback"](this["SHOW_INFO_INTERVAL"])(function(){
          var v4Z=v4R;
          var O={
          }
          ;
          O["opacity"]=0xff;
          var C={
          }
          ;
          C["opacity"]=0x0;
          G["windowPopoutHolder"]["stopAllActions"](),cc["tween"](G["windowPopoutHolder"])['to'](G["FADE_DURATION"],O)["delay"](G["STAY_DURATION"])['to'](G["FADE_DURATION"],C)["call"](function(){
            var v4H=v4Z;
            G["playShowInfo"]();
          }
          )["start"]();
        }
        ));
      }
      ,H["prototype"]["checkIfShowSettingMenuFrame"]=function(G){
        var v4G=v3k;
        this["swWalletPrize"]["opacity"]=G?0xff:0x0,this["swWalletGoldenPowderAnim"]["stop"](),this["swWalletGoldenPowderAnim"]["setCurrentTime"](0x0),this["swWalletGoldenPowderAnim"]["node"]["stopAllActions"](),this["swWalletGoldenPowderAnim"]["node"]["opacity"]=0x0;
      }
      ,H["prototype"]["hideInfo"]=function(){
        var v4O=v3k;
        var G={
        }
        ;
        G["opacity"]=0x0;
        this["windowPopoutHolder"]["stopAllActions"](),cc["tween"](this["windowPopoutHolder"])['to'](this["FADE_DURATION"],G)["start"](),this['Sy'](),this['my']();
      }
      ,H["prototype"]['py']=function(){
        var v4C=v3k;
        var G={
        }
        ;
        G["opacity"]=0xff;
        var O={
        }
        ;
        O["easing"]=M["TweenEasingTypes"]["cubicOut"];
        var C={
        }
        ;
        C["opacity"]=0x0;
        var Y={
        }
        ;
        Y["easing"]=M["TweenEasingTypes"]["sineOut"];
        this["swGoldenFrameGlow"]["stopAllActions"](),this["swGoldenFrameGlow"]["opacity"]=0x0,cc["tween"](this["swGoldenFrameGlow"])["call"](function(){
          var v4Y=v4C;
          w["playSfx"](Q["GENERAL_AUDIO"]["sureWinHover"]);
        }
        )['to'](0.3,G,O)['to'](0.5,C,Y)["delay"](0.2)["union"]()["repeatForever"]()["start"]();
      }
      ,H["prototype"]['gy']=function(){
        var v4p=v3k;
        this["swGoldenFrameGlow"]["stopAllActions"](),this["swGoldenFrameGlow"]["opacity"]=0x0;
      }
      ,H["prototype"]['ly']=function(G){
        var v4N=v3k;
        if("nWQhK"!=="nWQhK"){
          return this['bn']?this['bn']["multiplierTrain"]:[];
        }
        else{
          this['In']=G,this["swButtonHitbox"]["interactable"]=G;
        }
      }
      ,H["prototype"]['vy']=function(G,O,C,Y){
        var v4y=v3k;
        if("TwsFW"==="hfEOc"){
          this["settingInfoFooter"]["showBackground"](N);
        }
        else{
          var p=function(){
            Y&&Y();
          }
          ;
          if(O)this["ropeNode"]["opacity"]=G,this["buttonGraphicsHolder"]["opacity"]=G,p();
          else{
            var N={
            }
            ;
            N["opacity"]=G;
            var y=cc["tween"]()['to'](C,N);
            this["ropeNode"]["stopAllActions"](),this["buttonGraphicsHolder"]["stopAllActions"](),y["clone"](this["ropeNode"])["start"](),cc["tween"](this["buttonGraphicsHolder"])["then"](y["clone"](this["buttonGraphicsHolder"]))["call"](p)["start"]();
          }
        }
      }
      ,H["prototype"]['my']=function(){
        var G=this['ey'];
        G&&G(),this['ey']=void 0x0;
      }
      ,H["prototype"]['Sy']=function(){
        var G=this['ny'];
        G&&G(),this['ny']=void 0x0,this['ty']=!0x1;
      }
      ,Object["defineProperty"](H["prototype"],"isSureWin",{
        'get':function(){
          return this['Mn'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),__decorate([I(cc["Sprite"])],H["prototype"],"titleSprite",void 0x0),__decorate([I(cc["Sprite"])],H["prototype"],"onSprite",void 0x0),__decorate([I(cc["Sprite"])],H["prototype"],"offSprite",void 0x0),__decorate([I(cc["Sprite"])],H["prototype"],"descriptionSprite",void 0x0),__decorate([I(cc["Sprite"])],H["prototype"],"betSprite",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"onBg",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"offBg",void 0x0),__decorate([I(cc["Button"])],H["prototype"],"swButtonHitbox",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"buttonGraphicsHolder",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"ropeNode",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"betAmountNumberDisplayNode",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"onHoverHolder",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"windowPopoutHolder",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"settingMenuFrameHolder",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"swGoldenFrameGlow",void 0x0),__decorate([I(cc["Animation"])],H["prototype"],"swGoldenPowderAnim",void 0x0),__decorate([I(cc["Animation"])],H["prototype"],"swWalletGoldenPowderAnim",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"swWalletPrize",void 0x0),__decorate([f],H);
    }
    (cc["Component"]);
    V["default"]=R,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SureWinController"]=module.exports;
}).call(this);
