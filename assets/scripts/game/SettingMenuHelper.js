// Restored from the original Cocos module factory: SettingMenuHelper
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var gG=lf;
  if(!cc["_RF"]["push"](X,"35d29M3VudMFqjm4gRoo2G6","SettingMenuHelper")){
    var M={
    }
    ;
    M["value"]=!0x0;
    Object["defineProperty"](A,"__esModule",M),A["BackButtonType"]=A["settingMenuHelper"]=A["SettingMenuType"]=A["UIAudioIndex"]=A["ButtonPrefabType"]=void 0x0;
    var w,Q,I,R,Z=require("./Utils"),H=require("./SettingMenuButtonHelper"),G=require("./Preference"),O=require("./BVFramework"),C=require("./SettingInfoFooterController"),Y=require("./UIAudioHelper"),N=require("./GameEventHandler"),y=System["get"]("slot-menu"),x=cc["_decorator"]["ccclass"],q=G["getPreference"]("setting_menu");
    q["defineItem"]("soundOn",!0x0),function(E){
      var gO=gG;
      if("GyUlO"!=="WgsUX"){
        E[E["SPIN_OPTIONS"]=0x2]="SPIN_OPTIONS",E[E["BET_OPTIONS"]=0x3]="BET_OPTIONS",E[E["MINUS_BET"]=0x4]="MINUS_BET",E[E["PLUS_BET"]=0x5]="PLUS_BET",E[E["WIN"]=0x6]="WIN",E[E["TURBO_SPIN"]=0x7]="TURBO_SPIN",E[E["WALLET"]=0x8]="WALLET",E[E["MORE_MENU"]=0x9]="MORE_MENU",E[E["SOUND"]=0xa]="SOUND";
      }
      else{
        for(var U=this['qe'],z=this['Re'],B=0x0,j=this['Re']["length"];
        B<j;
        B++)U["setReelDataPosition"](B,0x0),z[B]["reloadItems"]();
        this['Je']();
      }
    }
    (w=A["ButtonPrefabType"]||(A["ButtonPrefabType"]={
    }
    )),function(E){
      var gC=gG;
      E[E["BACK_OR_CLOSE"]=0x0]="BACK_OR_CLOSE",E[E["BUTTON_CLICK"]=0x1]="BUTTON_CLICK",E[E["LIST_ITEN_CLICK"]=0x2]="LIST_ITEN_CLICK",E[E["SLIDER_EFFECT"]=0x3]="SLIDER_EFFECT",E[E["WALLET_COUNTING_ABOVE"]=0x4]="WALLET_COUNTING_ABOVE";
    }
    (Q=A["UIAudioIndex"]||(A["UIAudioIndex"]={
    }
    )),function(E){
      var gY=gG;
      if("xgpxx"!=="xgpxx"){
        this['la']=V,this["getMaterial"](0x0)["setProperty"]("smoothness",0x1-X),this["useSmoothing"]=A>0x0;
      }
      else{
        E[E["HIDDEN"]=0x0]="HIDDEN",E[E["NORMAL_BACK_FUNC"]=0x1]="NORMAL_BACK_FUNC";
      }
    }
    (I||(I={
    }
    )),A["BackButtonType"]=I,function(E){
      var gp=gG;
      if("tCGva"!=="nYjbh"){
        E[E["NEW"]=0x1]="NEW";
      }
      else{
        C&&V();
      }
    }
    (R=A["SettingMenuType"]||(A["SettingMenuType"]={
    }
    ));
    var W=new(function(E){
      var gh=gG;
      function U(){
        var gN=m;
        var z=E["call"](this)||this;
        return z["soundOn"]=q["soundOn"],z["turboSpinOn"]=!0x1,z["isFreeGameMode"]=!0x1,z['Hp']=!0x1,z['Gp']=!0x0,z['Tp']=I["HIDDEN"],z['Np']='',z['Ep']=0x0,z['Lp']=[],z['Pp']=[],z['ni']=0x0,z['ei']=0x0,z['Rp']='',z['Dp']=0x0,z["balanceAmountLessThan"]=0x0,z["autoSpinCount"]=0x0,z["balanceAmountMoreThan"]=0x0,z["singleWinAmount"]=0x0,z['Up']=!0x1,z['kp']=!0x1,z['jp']=!0x1,z['xp']=new H["default"](),z['Sp']=O["getGameContext"](),z['Wp']=!0x1,z['Fp'](),z['Vp'](),z['Sp']['on']("Game.Initialized",z['zp']["bind"](z)),z['Sp']['on']("SettingMenu.SetWalletType",function(B){
          var gy=gN;
          var j=B["payload"];
          z['qp'](j["type"],j["data"]);
        }
        ),z['Sp']['on']("SettingMenu.UpdateRollOverBalance",function(B){
          var gd=gN;
          var j=B["payload"];
          z['Kp'](j["data"],!0x0);
        }
        ),z['Sp']['on']("SettingMenu.UpdateFreeSpinCount",function(B){
          var gt=gN;
          var j=B["payload"];
          z['Yp'](j["data"]);
        }
        ),z['Sp']['on']("SettingMenu.SetWallatNavigateIcon",function(B){
          var gx=gN;
          var j=B["payload"];
          z["settingInfoFooter"]["setWalletNavigateIcon"](j);
        }
        ),z['Sp']['on']("Game.HasNewWallet",function(B){
          var gq=gN;
          if("frZeh"==="frZeh"){
            var j=void 0x0===B["payload"]||B["payload"];
            z["settingInfoFooter"]["activateWalletNotify"](j);
          }
          else{
            j["gameDataSource"]["transactionModel"]["reels"]["slice"](w*Q["SLOT_SIZE"]["row"],(J+0x1)*Y["SLOT_SIZE"]["row"])["includes"](Q["SLOT_INDEX"]["WILD"])&&I["playSfx"](R["GENERAL_AUDIO"]["wildSpawn"]);
          }
        }
        ),z['Sp']['on']("Game.PlayUIClickSound",function(B){
          var gW=gN;
          0x1===B["payload"]&&z["playMenuIconPressSound"]();
        }
        ),z;
      }
      return __extends(U,E),U["prototype"]["isEnableVRF"]=function(){
        var gF=gh;
        if("AfuZl"==="BUMOI"){
          var z=this,B=0x4*X,j=[0x0+B,0x1+B,0x2+B,0x3+B],k=this['ev']["getSlotItem"](j),g=0x0;
          k["forEach"](function(T,P){
            var gb=gF;
            var L,v0,v1=T["symbolIndex"],v2=j[P],v3=T["worldPosition"],v4=T["node"]["zIndex"],v5=z["paySelectItemHolderNode"]["convertToNodeSpaceAR"](v3);
            v5['x']-=0x1,v1!==z["SLOT_INDEX"]["SCATTER"]?(v0=(L=z['_v']())["getComponent"]("PaySelectItem"),L["setPosition"](v5),L["zIndex"]=v4,z["paySelectItemHolderNode"]["addChild"](L),L["active"]=!0x1,v0["setup"](T,v1,!0x0),v0["positionIndex"]=v2,z['tv']["push"](v0)):g===k["length"]-0x1?B&&j():g++;
          }
          );
        }
        else{
          return 0x1==+shell["environment"]["getURLSearchParam"]()["get"]("type")&&(shell["environment"]["getEIF"]()>>0x18&0xffffff&shell["environment"]["getEIF"]())>=0x1;
        }
      }
      ,U["prototype"]['qp']=function(z,B){
        var gJ=gh;
        switch(this["settingInfoFooter"]["showCustomInfoFooter"](z),z){
          case C["WALLET_FOOTER_TYPE"]["CASH"]:this['Jp'](),this["settingInfoFooter"]["setFreeGameTick"](!0x1),this["setFreeGameMode"](!0x1);
          break;
          case C["WALLET_FOOTER_TYPE"]["FREE_GAME"]:this['Yp'](B),this["setFreeGameMode"](!0x0),this["settingInfoFooter"]["setLeftSpecialInfoLayout"](J);
          break;
          case C["WALLET_FOOTER_TYPE"]["BONUS"]:this['Kp'](B,!0x1),this["settingInfoFooter"]["setBonusWalletIcon"](!0x1),this["settingInfoFooter"]["setFreeGameTick"](!0x1),this["setFreeGameMode"](!0x1);
        }
      }
      ,U["prototype"]['Yp']=function(z){
        var gc=gh;
        var B,j=z['tg'],k=z['tg']-z['gc'],g=shell["I18n"]['t']("Wallet.Games");
        B=0x0===k?Z["formatGroup"](j)+(" <color=#D2C3BD>")+g+("</color>"):k===j?Z["formatGroup"](j)+'/'+Z["formatGroup"](j):Z["formatGroup"](k)+'/'+Z["formatGroup"](j)+(" <color=#D2C3BD>")+g+("</color>"),this["settingInfoFooter"]["setleftSpecialInfoLabel"](B),this["settingInfoFooter"]["setFreeGameTick"](k===j);
      }
      ,U["prototype"]['Kp']=function(z){
        var ge=gh;
        if("ZDcnC"!=="iQaox"){
          var B=z["ibra"],j=z["bra"],k=0x0!==z['ba']?z['ba']:z['ca'],g=z["mca"],T=B-j,P='/'+Z["formatCurrency"](B,'','');
          this["settingInfoFooter"]["setRolloverSymbol"](''),this["settingInfoFooter"]["setRolloverBaseUnit"](''),this["settingInfoFooter"]["setRightSpecialInfoText"](P),this["settingInfoFooter"]["updateRollOverBalance"](k,g),this["settingInfoFooter"]["updateOnGoingRollOverBalance"](T),this["settingInfoFooter"]["updateRolloverProgressBar"](T,B);
        }
        else{
          this["onStopAllAnimations"](),this["node"]["destroy"]();
        }
      }
      ,U["prototype"]['Jp']=function(){
      }
      ,Object["defineProperty"](U["prototype"],"path",{
        'get':function(){
          var gE=gh;
          if("JqqGr"==="yqDqL"){
            if(this['$p']("settingInfoFooterAtlas"),!this['ib'])throw M("SettingMenuHelper :: settingInfoFooterAtlas : Cannot find settingInfoFooterAtlas. Please setup using settingMenuLocaleIcons setter first!");
            return this['ib'];
          }
          else{
            return this['Np'];
          }
        }
        ,'set':function(z){
          var gU=gh;
          if("VGIOn"==="VGIOn"){
            this['Np']=z;
          }
          else{
            var B,j,k,g,T;
            this["isFreeGameMode"]=A;
            var P=null===(B=this['Qp'])||void 0x0===B?void 0x0:B["buttonsHolder"]();
            g?(this["setLockAccess"](M["BET_OPTIONS"],!0x0),this['lb']["buttonActivate"](!0x1),this['ub']["buttonActivate"](!0x1),(null===(j=P[0x0])||void 0x0===j?void 0x0:j["getComponent"](cc["Widget"]))["left"]=0x96,(null===(k=P[0x3])||void 0x0===k?void 0x0:k["getComponent"](cc["Widget"]))["right"]=0x96):(this["setLockAccess"](j["BET_OPTIONS"],!0x1),this['lb']["buttonActivate"](!0x0),this['ub']["buttonActivate"](!0x0),(null===(g=P[0x0])||void 0x0===g?void 0x0:g["getComponent"](cc["Widget"]))["left"]=0x3c,(null===(T=P[0x3])||void 0x0===T?void 0x0:T["getComponent"](cc["Widget"]))["right"]=0x3c,this["checkSelectedValue"](w["toDecimalWithExp"](this["betSizeValue"]*this["betLevelValue"]*this["betLineValue"],0x2)));
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),U["prototype"]["setSettingMenuController"]=function(z){
        this['Qp']=z;
      }
      ,Object["defineProperty"](U["prototype"],"settingMenuController",{
        'get':function(){
          var gz=gh;
          if(!this['Qp'])throw Error("SettingMenuHelper :: settingMenuController : Cannot find settingMenuController. Please setup using setSettingMenuController first!");
          return this['Qp'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),U["prototype"]["initAudio"]=function(z){
        this['Zp'](z);
      }
      ,U["prototype"]["loadAudio"]=function(z){
        var gB=gh;
        if("EouQN"!=="EouQN"){
          var B=this["fontWeightKey"];
          this['sh'](B);
        }
        else{
          Y["loadAudio"](z);
        }
      }
      ,U["prototype"]["setButtonPrefab"]=function(z,B,j){
        var gj=gh;
        if("IblIA"!=="VCbIp"){
          void 0x0===j&&(j=!0x1),this['xp']["setButtonPrefab"](z,B,j);
        }
        else{
          var k=Y['fn'];
          k!==Q["emptyFunc"]&&(I["once"]&&this["off"](R,k,Z['id']),k(H,G)),O===C&&void 0x0!==Y&&q&&this["off"](N);
        }
      }
      ,Object["defineProperty"](U["prototype"],"historyButtonLocaleIcon",{
        'get':function(){
          var gk=gh;
          if(!this['Xp'])throw Error("SettingMenuHelper :: historyButtonLocaleIcon : Cannot find historyButtonLocaleIcon. Please setup using settingMenuLocaleIcons setter first!");
          return this['Xp'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"autoSpinButtonLocaleIcon",{
        'get':function(){
          var gg=gh;
          if(this['$p']("autoSpinButtonLocaleIcon"),!this['tb'])throw Error("SettingMenuHelper :: autoSpinButtonLocaleIcon : Cannot find autoSpinButtonLocaleIcon. Please setup using settingMenuLocaleIcons setter first!");
          return this['tb'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"settingInfoFooterLocaleAtlas",{
        'get':function(){
          var gT=gh;
          if("UqhMi"==="UqhMi"){
            if(this['$p']("settingInfoFooterAtlas"),!this['ib'])throw Error("SettingMenuHelper :: settingInfoFooterAtlas : Cannot find settingInfoFooterAtlas. Please setup using settingMenuLocaleIcons setter first!");
            return this['ib'];
          }
          else{
            var z=this['pi']["getCellSize"](X);
            A=z["width"]+I,M=z["height"];
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"turboOnButtonLocaleIcon",{
        'get':function(){
          var gu=gh;
          if(this['$p']("turboOnButtonLocaleIcon"),!this['sb'])throw Error("SettingMenuHelper :: turboOnButtonLocaleIcon : Cannot find turboOnButtonLocaleIcon. Please setup using settingMenuLocaleIcons setter first!");
          return this['sb'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"turboOffButtonLocaleIcon",{
        'get':function(){
          var gr=gh;
          if(this['$p']("turboOffButtonLocaleIcon"),!this['eb'])throw Error("SettingMenuHelper :: turboOffButtonLocaleIcon : Cannot find turboOffButtonLocaleIcon. Please setup using settingMenuLocaleIcons setter first!");
          return this['eb'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),U["prototype"]['$p']=function(){
      }
      ,Object["defineProperty"](U["prototype"],"settingMenuLocaleIcons",{
        'set':function(z){
          this['ib']=z;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),U["prototype"]['nb']=function(){
        var gP=gh;
        var z=this,B=this["settingMenuController"],j=this['xp']["setupSettingMenuButtonInList"](w["TURBO_SPIN"],function(){
          var gi=gP;
          z["setTurboSpinButtonState"](!z["turboSpinOn"]),z["turboSpinOn"]?z["playMenuIconPressSound"]():z["playCloseBtnPressSound"]();
        }
        );
        j["getTurboSpinCallback"]=function(){
          var gL=gP;
          return this["turboSpinOn"];
        }
        ["bind"](this),j["setButtonOnColor"]("setting","white_button_transition_a"),j["setButtonOffColor"]("setting","white_button_transition_a"),j["sprite"]["spriteFrame"]=j["turboSpinOn"],j["spriteEffect"]["spriteFrame"]=j["turboSpinEffectOn"],j["changeButtonColor"](!0x0),j["changeSpriteEffectColor"]();
        var k=this;
        this['ob']=function(){
          var T0=gP;
          this["stopTurboLighting"](),k["turboSpinOn"]?this["playTurboLighting"]():(this["sprite"]["spriteFrame"]=this["turboSpinOff"],this["spriteEffect"]["spriteFrame"]=j["turboSpinEffectOff"]),this["changeButtonColor"](!0x0),B["showSettingTurboToast"](k["turboSpinOn"]?shell["I18n"]['t']("SettingMenu.TurboSpinEnable"):shell["I18n"]['t']("SettingMenu.TurboSpinDisable"),k["turboSpinOn"],0x2),k["sendEventToGoogleAnalytic"](k["turboSpinOn"]);
        }
        ["bind"](j),this['cb']=Z["observeCallback"](this,"turboSpinOn")(this['ob']),B["addMenuItem"](j["node"]),this['Sp']['on']("Game.OnTurboSpin",function(){
          var T1=gP;
          z["setTurboSpinButtonState"](!0x0);
        }
        ),this['Sp']['on']("Game.OffTurboSpin",function(){
          var T2=gP;
          z["setTurboSpinButtonState"](!0x1);
        }
        );
      }
      ,U["prototype"]["setTurboSpinButtonState"]=function(z){
        var T3=gh;
        this["turboSpinOn"]=z,this['Sp']["emit"]("Game.TurboSpinStateChanged",this["turboSpinOn"]);
      }
      ,U["prototype"]["sendEventToGoogleAnalytic"]=function(z){
        var T4=gh;
        if("sLYqX"!=="UpbGn"){
          var B={
          }
          ;
          B["name"]="Turbo Spin";
          B["index"]=z;
          cc["sys"]["isBrowser"]&&shell['ga']["sendEvent"](shell['ga']["CATEGORY_GENERAL"],shell['ga']["EVENT_CHANGE_SETTING"],B);
        }
        else{
          if(this['vi'][M]);
          else if(A){
            var j;
            j=I?new cc["NodePool"](R):new cc["NodePool"](),this['_i'][Z]=H,this['vi'][G]=j;
          }
        }
      }
      ,U["prototype"]["setupSettingMenuButtons"]=function(){
        var T5=gh;
        var z,B=this,j=this["settingMenuController"],k=this['xp'],g=this;
        this['b_']?this['nb']():(function(){
          var T6=T5;
          var T=k["setupSettingMenuButtonInList"](w["SOUND"],function(){
            B['rb']();
          }
          );
          j["addMenuItem"](T["node"]),B['hb']=function(){
            var T7=T6;
            if("fnykm"!=="khiYg"){
              this["updateSprite"](g["soundOn"]);
            }
            else{
              this['jr']=this["label"]["node"]['y'];
            }
          }
          ["bind"](T),B['Gp']||(B["soundEnable"]=B['Gp'],B["setLockAccess"](w["SOUND"],!0x0)),B['hb'](),B['ab']=Z["observeCallback"](B,"soundOn")(B['hb']);
        }
        ()),(z=this['ub']=k["setupSettingMenuButtonInList"](w["MINUS_BET"],this["decreaseBet"]["bind"](this)))["setShowSettingToastCallback"](j["showSettingToast"]["bind"](j)),z["setHideSettingToastCallback"](j["hideSettingToast"]["bind"](j)),j["addMenuItem"](z["node"]),(z=this['lb']=k["setupSettingMenuButtonInList"](w["PLUS_BET"],this["increaseBet"]["bind"](this)))["setShowSettingToastCallback"](j["showSettingToast"]["bind"](j)),z["setHideSettingToastCallback"](j["hideSettingToast"]["bind"](j)),j["addMenuItem"](z["node"]),z=0x0!==this['vb']?this['_b']=k["setupSettingMenuButtonInList"](w["SPIN_OPTIONS"],this['pb']["bind"](this),!0x0):this['_b']=k["setupSettingMenuButtonInList"](w["MORE_MENU"],this['bb']["bind"](this),!0x0),j["addMenuItem"](z["node"]),this['mb'](),this['Sp']["emit"]("Wallet.SetupWalletType"),this['Sp']['on']("SettingMenu.RequestButtonSetup",function(T){
          var T8=T5;
          T["payload"]=B['xp']["buttonSetUpConfig"];
        }
        );
      }
      ,U["prototype"]['mb']=function(){
        var T9=gh;
        if("lytmn"==="lytmn"){
          for(var z=this["settingMenuController"]["buttonsHolder"](),B=this['xp']["totalButtonsOccupied"](),j=z["length"]-B,k=z["length"]-0x1;
          k>=0x0&&!(j<=0x0);
          k--)z[k]["active"]=!0x1,j--;
        }
        else{
          var g=M["getComponent"](cc["Button"]);
          g&&(g["interactable"]=!0x0);
        }
      }
      ,U["prototype"]["setFeatureBuyToastNodePosition"]=function(z,B,j){
        var Tv=gh;
        this["settingMenuController"]["setFeatureBuyToastNodePosition"](z,B,j);
      }
      ,Object["defineProperty"](U["prototype"],"backButtonType",{
        'get':function(){
          return this['Tp'];
        }
        ,'set':function(z){
          var TK=gh;
          if("vZDVz"==="vZDVz"){
            this['Tp']=z;
          }
          else{
            I["adapter"]["getCurrentTime"](R['id']);
            var B=Z["adapter"]["getInstantVolume"](H['id']),j=B/0x1*G["AUDIO_TIMING"]["BGM_TO_BIG_WIN_FADE_OUT_DURATION"];
            j>0x0?(O["adapter"]["setVolume"](0x0),!C["adapter"]["isPlaying"]()&&(Y['id']=q["adapter"]["play"]()),N["adapter"]["fade"](B,0x0,j)):(y["adapter"]["setVolume"](0x0),!N["adapter"]["isPlaying"]()&&(x['id']=q["adapter"]["play"]()));
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),U["prototype"]['bb']=function(){
        var TD=gh;
        this["playMenuIconPressSound"](),this["settingMenuController"]["isPanelTouchMoving"]()||this["openMoreMenu"]();
      }
      ,U["prototype"]['pb']=function(){
        var Tm=gh;
        this["playMenuIconPressSound"](),this["settingMenuController"]["isPanelTouchMoving"]()||this["openAutoSpinMenu"]();
      }
      ,U["prototype"]['Sb']=function(){
        var Tl=gh;
        if("qlsNV"==="tKZKf"){
          for(var z=0x0,B=V["length"];
          z<B;
          z++){
            var j=I[z];
            j["meshbuffer"]["destroy"](),j["meshbuffer"]=null;
          }
          A["length"]=0x0;
        }
        else{
          this["playMenuIconPressSound"](),this["settingMenuController"]["isPanelTouchMoving"]()||this["openBetMenu"]();
        }
      }
      ,U["prototype"]['rb']=function(){
        var TV=gh;
        this["toggleSound"]();
      }
      ,U["prototype"]['gb']=function(z){
        var TX=gh;
        void 0x0===z&&(z=!0x1),this["playMenuIconPressSound"](),this["settingMenuController"]["isPanelTouchMoving"]()||this["openHistoryMenu"](z);
      }
      ,U["prototype"]['yb']=function(){
        var TA=gh;
        this["playMenuIconPressSound"](),this["openUserProfileMenu"]();
      }
      ,U["prototype"]["openAutoSpinMenu"]=function(){
        var To=gh;
        this['Cb'](),this['Sp']["emit"]("SlotMenu.ShowSpinOptions",this["settingInfoFooter"]["currentWinAmount"]>0x0);
      }
      ,U["prototype"]["openBetMenu"]=function(){
        var TM=gh;
        this['Cb'](),this['Mb'](!0x0),this['Sp']["emit"]("SlotMenu.ShowBetOptions",this["settingInfoFooter"]["currentWinAmount"]>0x0);
      }
      ,U["prototype"]["toggleSound"]=function(){
        var Ts=gh;
        this["soundEnable"]?this["playMenuIconPressSound"]():this["playCloseBtnPressSound"](),this["soundEnable"]=!this["soundEnable"],this["settingInfoFooter"]["onAudioStateUpdate"](this["soundEnable"]);
        var z=!0x0===this["soundEnable"]?"OnGameSound":"OffGameSound";
        this['Ib'](z);
      }
      ,U["prototype"]["openHistoryMenu"]=function(z){
        var Tw=gh;
        void 0x0===z&&(z=!0x1),this['Sp']["emit"]("History.QuickVerify"),this['Cb']();
      }
      ,U["prototype"]["openUserProfileMenu"]=function(){
        this['Ob']();
      }
      ,U["prototype"]["openMoreMenu"]=function(){
        var TQ=gh;
        if("YUDNW"==="rOYNO"){
          if(A+=this["outerCellsMatrix"][w]["height"],Q===J)return this["outerCellsMatrix"][Y]["totalHeight"]=Q,I;
          R+=this["layoutSetting"]["spacingY"];
        }
        else{
          this['Ab']();
        }
      }
      ,U["prototype"]["isBalanceHitTargetInAutoSpinMode"]=function(z,B){
        var TS=gh;
        var j=!0x1,k=this["singleWinAmount"],g=this["balanceAmountMoreThan"],T=this["balanceAmountLessThan"],P=this['Dp'];
        return k&&z>k&&(j=!0x0),g&&B>=P+g&&(j=!0x0),T&&B<=P-T&&(j=!0x0),j;
      }
      ,U["prototype"]["stopSpinOptionButtonAnim"]=function(){
        var Tf=gh;
        this['_b']&&this['_b']["stopAutoSpinAnim"]();
      }
      ,U["prototype"]["playSpinOptionButtonAnim"]=function(){
        var Tn=gh;
        this['_b']&&this['_b']["playAutoSpinAnim"]();
      }
      ,Object["defineProperty"](U["prototype"],"autoSpinCallback",{
        'set':function(z){
          var B=this;
          this['wb']=function(j){
            var TI=m;
            var k=j["payload"];
            B["autoSpinCount"]=k["autoSpinCount"],B["singleWinAmount"]=k["singleWinAmount"],B["balanceAmountMoreThan"]=k["balanceAmountMoreThan"],B["balanceAmountLessThan"]=k["balanceAmountLessThan"],B['Dp']=k["autoSpinStartBalance"],B["autoSpinCount"]>0x0&&B["playSpinOptionButtonAnim"](),z&&z();
          }
          ;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"turboSpinCallback",{
        'set':function(z){
          var TR=gh;
          this['Bb']&&(this['Hb']&&this['Hb'](),this['Bb']=void 0x0),this['Bb']=function(){
            z&&z();
          }
          ,this['Hb']=Z["observeCallback"](this,"turboSpinOn")(this['Bb']);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"additionalBetCalculationCallback",{
        'set':function(z){
          var TZ=gh;
          if("dypty"!=="dypty"){
            this['Hy']&&this['Hy']();
          }
          else{
            this['Sp']["emit"]("SlotMenu.UpdateAdditionalBetCalculation",z),this['Gb']=z;
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"audioConfigure",{
        'get':function(){
          return this['Gp'];
        }
        ,'set':function(z){
          this['Gp']=z;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"showChangeBetReminder",{
        'set':function(z){
          var TH=gh;
          this['Up']=z,this['Sp']["emit"]("SlotMenu.SetShowChangeBetReminder",z);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"showForfeitProgressReminder",{
        'set':function(z){
          var TG=gh;
          this['kp']=z,this['Sp']["emit"]("SlotMenu.SetShowForfeitProgressReminder",z);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"manualUpdateBetFactorCallBack",{
        'set':function(z){
          var B=this;
          this['Tb']=function(j,k){
            var TO=m;
            B["checkSelectedValue"](Z["toDecimalWithExp"](j*k*B["betLineValue"],0x2)),z(j,k);
          }
          ;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"finishBetPickCallback",{
        'set':function(z){
          this['Nb']=z;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"cancelBetPanelCallback",{
        'set':function(z){
          this['Eb']=z;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),U["prototype"]["updateBetLabelCallback"]=function(z){
        var TC=gh;
        if("WQeWP"==="dvwXX"){
          if("number"==typeof C){
            var B=this['N'][X];
            return B?B["volume"]:0x0;
          }
          return this['U'];
        }
        else{
          this['Lb']=z;
        }
      }
      ,U["prototype"]["updateBetValues"]=function(z){
        var TY=gh;
        if("OSNBP"==="OSNBP"){
          void 0x0===z&&(z=0x0),this['Gb']||(this['Gb']=function(j,k,g){
            return j*k*g;
          }
          ,this['Sp']["emit"]("SlotMenu.UpdateAdditionalBetCalculation",this['Gb'])),this['Pb']=Z["toFixed"](this["betLineValue"]*this["betLevelValue"]*this["betSizeValue"],0x2);
          var B=this['Gb'](this["betLineValue"],this["betLevelValue"],this["betSizeValue"]);
          this['Lb']&&this['Lb'](B,z),this['Rb']({
            'totalBet':Z["toDecimalWithExp"](B,0x2)}
          );
        }
        else{
          var j=V[X];
          A["keys"](j)["reverse"]();
        }
      }
      ,U["prototype"]['Db']=function(){
        var Tp=gh;
        if("cPZYg"==="vhsxk"){
          this["state"]!==C["ENDED"]&&(this["state"]=V["ENDED"],this["onEnd"]());
        }
        else{
          var z=this["betSizeList"],B=this["betSizeValue"];
          return!(!z||!cc['js']["isNumber"](B))&&-0x1!==z["indexOf"](B);
        }
      }
      ,U["prototype"]['Ub']=function(){
        var TN=gh;
        var z=this["betLevelList"],B=this["betLevelValue"];
        return!(!z||!cc['js']["isNumber"](B))&&-0x1!==z["indexOf"](B);
      }
      ,U["prototype"]["reevaluateBet"]=function(){
        var Ty=gh;
        var z=this["betLineValue"]*this["betLevelValue"]*this["betSizeValue"];
        return!(this['Db']()&&this['Ub']()&&!(this['kb']&&z<this['kb']&&(!this['jb']||z>this['jb']))||(this['xb'](),this["checkSelectedValue"](Z["toDecimalWithExp"](this["betSizeValue"]*this["betLevelValue"]*this["betLineValue"],0x2)),this['Wb']&&this['Wb'](this["betSizeValue"],this["betLevelValue"]),0x0));
      }
      ,Object["defineProperty"](U["prototype"],"betModifierUpdateCallback",{
        'get':function(){
          var Td=gh;
          if("xCbDe"!=="bUIxP"){
            return this['Fb'];
          }
          else{
            var z={
            }
            ;
            z["opacity"]=0xff;
            if(0x0===X["bigCircleRaysAnim"][0x0]["node"]["opacity"])for(var B=cc["tween"]()['to'](0.3,z),j=0x0;
            j<A["bigCircleRaysAnim"]["length"];
            j++)I["bigCircleRaysAnim"][j]["play"](),B["clone"](M["bigCircleRaysAnim"][j]["node"])["start"]();
          }
        }
        ,'set':function(z){
          var Tt=gh;
          if("LGzEH"!=="OOvvu"){
            this['Fb']=z;
          }
          else{
            if(this["stopAutoScroll"](),Y)for(var B=-k[0x0]["listViewIndex"]*this['ga'],j=0x0;
            j<I["length"];
            )(g=R[j])['x']=0x0,g['y']=B-g["height"]*g["anchorY"],B=Z(g),j++;
            else{
              var k=-y[N["length"]-0x1]["listViewIndex"]*this['ga'];
              for(j=x["length"]-0x1;
              j>=0x0;
              ){
                var g;
                (g=H[j])['x']=0x0,g['y']=k-g["height"]*g["anchorY"]+g["height"],k=F(g),j--;
              }
            }
            var T=q[0x0],P=this["content"]["originY"]-N(T);
            this["content"]['y']=P,this["content"]["oldY"]=P,this['Ya']();
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"reevaluateBetCallback",{
        'set':function(z){
          var Tx=gh;
          if("Uxgui"==="Uxgui"){
            this['Wb']=z;
          }
          else{
            var B=this["betLineValue"]*this["betLevelValue"]*this["betSizeValue"];
            return!(this['Db']()&&this['Ub']()&&!(this['kb']&&B<this['kb']&&(!this['jb']||B>this['jb']))||(this['xb'](),this["checkSelectedValue"](M["toDecimalWithExp"](this["betSizeValue"]*this["betLevelValue"]*this["betLineValue"],0x2)),this['Wb']&&this['Wb'](this["betSizeValue"],this["betLevelValue"]),0x0));
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),U["prototype"]['Cb']=function(){
        var Tq=gh;
        var z=this["settingMenuController"];
        z["isSettingBetReminderBoardShowed"]()&&(this['Pb']=this['Vb'],this["betSizeValue"]=this['zb'],this["betLevelValue"]=this['qb'],this['Kb']=this['Yb'],this["updateBetValues"](),this["checkSelectedValue"](this['Vb']),z["hideBetReminderBoard"](),this['Jb']&&this['Jb']());
      }
      ,U["prototype"]["setBetReminderCancelAndConfirmCallback"]=function(z,B){
        var TW=gh;
        var j=this,k=this["settingMenuController"];
        this['Jb']=z?function(){
          var Th=TW;
          j["playCloseBtnPressSound"](),z();
        }
        :Z["emptyFunc"],k["setBetReminderCancelAndConfirmCallback"](this['Cb']["bind"](this),function(){
          var TF=TW;
          j["playMenuIconPressSound"](),j['zb']!==j["betSizeValue"]||j['qb']!==j["betLevelValue"]?(k["hideBetReminderBoard"](),B&&B(j["betSizeValue"],j["betLevelValue"]),j['Sp']["emit"]("SlotMenu.ChangeBet",j['Pb'])):j['Cb']();
        }
        );
      }
      ,U["prototype"]["setBetReminderTriggerCallback"]=function(z){
        this['Qb']=z;
      }
      ,U["prototype"]["preCalculateCombination"]=function(){
        var Tb=gh;
        if("ZaCDs"!=="BTpYv"){
          var z=this["betSizeList"]||[],B=this["betLevelList"]||[],j=this["betLineValue"]||0x0;
          if(0x0!==z["length"]&&0x0!==B["length"]&&0x0!==j){
            var k,g=this['kb'],T=this['jb'],P=[];
            if(this['Zb']=void 0x0,g){
              T&&(k=[]),v3=0x0;
              for(var L=z["length"];
              v3<L;
              v3++)for(var v0=0x0,v1=B["length"];
              v0<v1;
              v0++){
                if("Ccmrx"==="EwJQv"){
                  var v9=this["runtimeConfig"];
                  this["previousMaxSpeed"]=v9["maxSpeed"],v9["maxSpeed"]=v2,this["changeSpeedDuration"]=v8,this["changeSpeedTimer"]=0x0;
                }
                else{
                  var v2=Z["toDecimalWithExp"](z[v3]*B[v0]*j,0x2);
                  if(v2>=g){
                    this['Zb']=v2,P[v3]=B["slice"](v0);
                    break;
                  }
                  T&&(T<g&&v2<=T||T>=g&&v2<g)&&(k[v3]||(k[v3]=[]),k[v3]["push"](B[v0])),v0===v1-0x1&&(P[v3]=[]);
                }
              }
              if(void 0x0===this['Zb'])return this['Zb']=Z["toFixed"](z[0x0]*B[0x0]*j,0x2),this['Xb']=Object["create"](null),void(this['Xb'][this['Zb']]={
                'betSize':z[0x0],'betLevel':B[0x0]}
              );
            }
            else for(var v3=0x0;
            v3<z["length"];
            v3++)P[v3]=B;
            var v4=function(v9,vv){
              var TJ=Tb;
              if(v9<0x2)return vv["slice"]();
              var vK=vv["length"];
              if(vK<(v9>0x2?0x4:0x6))return vv["slice"]();
              var vD=vv[vv["length"]-0x1],vm=[vD];
              0x2===v9&&vm["unshift"](vD-(Math["round"](vK/0x5)||0x1)),vm["unshift"](vD-(Math["floor"](vK/0x2)||0x1)),0x2===v9&&vm["unshift"](vm[0x0]-(Math["floor"](vK/0x5)||0x1));
              var vl=vv[0x0];
              return vm["unshift"](vl+(Math["floor"](vK/0xa)||0x1)),vm["unshift"](vl),vm;
            }
            ,v5=Object["create"](null);
            for(v3=0x0,L=z["length"];
            v3<L;
            v3++){
              if("FNCTU"==="TOaPJ"){
                'use strict';
                if(!cc["_RF"]["push"](X,"933099S7qNPvb+XKiLo98KQ","ErrorHandler")){
                  var v9=v9["get"]("bvframework")["ErrorHandler"];
                  for(var vv in v9)w["exports"][vv]=v9[vv];
                  Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
                }
              }
              else{
                var v6=v4(v3,P[v3]);
                if(k&&k[v3]&&(v6=v6["concat"](k[v3])),0x0!==v6["length"])for(v0=0x0,v1=B["length"];
                v0<v1;
                v0++)if(v6["includes"](B[v0])){
                  if("nRgxL"==="xLyyy"){
                    return this['WM'],!this['HC']||this['HC']["length"],this['zM']||(this['zM']=this['JM']),!!this['xM'];
                  }
                  else{
                    var v7=Z["toFixed"](z[v3]*B[v0]*j,0x2);
                    var v8={
                    }
                    ;
                    v8["betSize"]=z[v3];
                    v8["betLevel"]=B[v0];
                    v5[v7]||(v5[v7]=v8);
                  }
                }
              }
            }
            this['Xb']=v5;
          }
        }
        else{
          M["prototype"]["run"]["call"](this),this["spin"](),this["callApi"](this["exit"]["bind"](this));
        }
      }
      ,U["prototype"]['xb']=function(){
        var Tc=gh;
        var z=this["betLineValue"]*this["betLevelValue"]*this["betSizeValue"];
        if(void 0x0!==this['Zb']&&z<this['Zb']&&this['Xb']&&(!this['jb']||z>this['jb'])){
          if("ryawo"==="YekEJ"){
            return this['Fd'];
          }
          else{
            var B=this['Xb'][Z["toFixed"](this['Zb'],0x2)];
            this["betSizeValue"]=B["betSize"],this["betLevelValue"]=B["betLevel"];
          }
        }
        else this["betSizeValue"]=this["betSizeList"][0x0],this["betLevelValue"]=this["betLevelList"][0x0];
      }
      ,U["prototype"]["checkSelectedValue"]=function(z){
        var Te=gh;
        var B=+z;
        if(this['kb']&&B<this['kb']&&(!this['jb']||B>this['jb'])&&(B=this['kb']),z=Z["toFixed"](B,0x2),!this['Xb'])throw Error("SettingMenuHelper :: checkSelectedValue : bet combination did not generate due to size or level empty");
        var j=Object["keys"](this['Xb'])["sort"](function(g,T){
          var TE=Te;
          if("RVytv"==="Sbgnr"){
            var v0;
            M["spaceBarInterrupter"]["unsubscribeEventInterrupter"]("medium_win"),this['lr'](this['er'],!0x0),this["winDisplay"]["scale"]=0x0,this["winDisplay"]["active"]=!0x0,this["winDisplay"]["runAction"](cc["scaleTo"](0.2,0x1)["easing"](cc["easeBackOut"]())),v0=this['cr'],this['cr']=void 0x0,v0&&v0();
          }
          else{
            var P=parseFloat(g),L=parseFloat(T);
            return P<L?-0x1:P>L?0x1:0x0;
          }
        }
        ),k=j["indexOf"](z);
        -0x1===k?(this['Pb']=z,this['Kb']=void 0x0,this['ub']["updateBetModifierColor"](0x1),this['lb']["updateBetModifierColor"](0x1,j["length"]-0x1)):(this['Kb']=k,this['ub']["updateBetModifierColor"](k),this['lb']["updateBetModifierColor"](k,j["length"]-0x1));
      }
      ,U["prototype"]['$b']=function(z){
        var TU=gh;
        var B=this,j=this["settingMenuController"];
        this['Up']||this['kp']?j["isSettingBetReminderBoardShowed"]()||(this['Vb']=this['Pb'],this['zb']=this["betSizeValue"],this['qb']=this["betLevelValue"],this['Yb']=this['Kb'],z["selectedBet"]!==this['Yb']&&(this['Sp']["emit"]("SlotMenu.GetShowChangeBetReminder",void 0x0,function(k){
          var Tz=TU;
          if("dmreE"!=="RoHlP"){
            var g='';
            k["response"]?(g=shell["I18n"]['t']("BetOptions.BetChangeProgressRemind"),j["setBetChangeReminderLabel"](g)):B['Sp']["emit"]("SlotMenu.GetShowForfeitProgressReminder",void 0x0,function(T){
              var TB=Tz;
              T["response"]&&(g=shell["I18n"]['t']("BetOptions.BetChangeForfeitProgressRemind"),j["setBetChangeReminderLabel"](g));
            }
            ),j["showBetReminderBoard"](Z["formatCurrency"](parseFloat(B['Vb'])));
          }
          else{
            this["turboSpinOn"]=C,this["turboSpinOff"]=V;
          }
        }
        ),this['Qb']&&this['Qb']())):this['tm'](parseFloat(z["selectedBetAmount"]));
      }
      ,U["prototype"]['im']=function(z,B){
        var Tj=gh;
        if("BLsMg"!=="BLsMg"){
          this["bonusFgAvatarSpine"]["setAnimation"](0x0,X,A),this["bonusBgAvatarSpine"]["setAnimation"](0x0,I,M);
        }
        else{
          var j=RegExp('<'+z+(" style=['\"]color:\\s*([^'\"]+)['\"]>"),'gi');
          return B["replace"](j,"<color=$1>")["replace"]('</'+z+'>',"</color>");
        }
      }
      ,U["prototype"]['sm']=function(z){
        var Tk=gh;
        if(this['kb']&&this['jb'])if(z<this['kb']&&z<=this['jb']){
          var B=this['im']("span",shell["I18n"]['t']("FeatureBuy.BetForFeatureBuyOnly")),j=this['im']("span",shell["I18n"]['t']("FeatureBuy.BetSuggestion",{
            'amount':Z["formatCurrency"](this['kb'])}
          ));
          this["settingMenuController"]["showFeatureBuyToast"](B+'\x0a'+j,0x2);
        }
        else this["settingMenuController"]["hideFeatureBuyToast"]();
      }
      ,U["prototype"]["increaseBet"]=function(){
        var Tg=gh;
        if(!this['Xb'])throw Error("SettingMenuHelper :: increaseBet : bet combination did not generate");
        var z=Object["keys"](this['Xb'])["sort"](function(k,g){
          var TT=Tg;
          if("Vsaag"==="Vsaag"){
            var T=parseFloat(k),P=parseFloat(g);
            return T<P?-0x1:T>P?0x1:0x0;
          }
          else{
            C&&V();
          }
        }
        ),B=this['lb']["increaseBet"](z,this['Kb'],this['Pb']);
        this['$b'](B),this['sm'](+B["selectedBetAmount"]),this['ub']["updateBetModifierColor"](B["selectedBet"]),this['lb']["updateBetModifierColor"](B["selectedBet"],z["length"]-0x1);
        var j=this['Kb']=B["selectedBet"];
        this['Pb']=B["selectedBetAmount"],this["betSizeValue"]=this['Xb'][z[j]]["betSize"],this["betLevelValue"]=this['Xb'][z[j]]["betLevel"],this["updateBetValues"](F(j,this['Xb'])),this['Up']||this['kp']||this['Fb']&&this['Fb'](this["betSizeValue"],this["betLevelValue"]),this["playMenuIconPressSound"](),this['Sp']["emit"]("SettingMenu.PlusButtonPressed");
      }
      ,U["prototype"]["decreaseBet"]=function(){
        var Tu=gh;
        if(!this['Xb'])throw Error("SettingMenuHelper :: decreaseBet : bet combination did not generate");
        var z=Object["keys"](this['Xb'])["sort"](function(k,g){
          var T=parseFloat(k),P=parseFloat(g);
          return T<P?-0x1:T>P?0x1:0x0;
        }
        ),B=this['ub']["decreaseBet"](z,this['Kb'],this['Pb']);
        this['$b'](B),this['sm'](+B["selectedBetAmount"]),this['ub']["updateBetModifierColor"](B["selectedBet"]),this['lb']["updateBetModifierColor"](B["selectedBet"],z["length"]-0x1);
        var j=this['Kb']=B["selectedBet"];
        this['Pb']=B["selectedBetAmount"],this["betSizeValue"]=this['Xb'][z[j]]["betSize"],this["betLevelValue"]=this['Xb'][z[j]]["betLevel"],this["updateBetValues"](F(j,this['Xb'])),this['Up']||this['kp']||this['Fb']&&this['Fb'](this["betSizeValue"],this["betLevelValue"]),this["playMenuIconPressSound"](),this['Sp']["emit"]("SettingMenu.MinusButtonPressed");
      }
      ,Object["defineProperty"](U["prototype"],"changeSoundVolume",{
        'set':function(z){
          var Ta=gh;
          var B=this;
          this['em']&&(this['nm']&&this['nm'](),this['em']=void 0x0),this['em']=function(){
            var Tr=m;
            B['om'](B["soundOn"]),z&&z(B["soundOn"]);
          }
          ,this['nm']=Z["observeCallback"](this,"soundOn")(this['em']);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),U["prototype"]["setBalance"]=function(z,B){
        var TP=gh;
        if("MkpbF"==="MkpbF"){
          var j=this;
          void 0x0===B&&(B=!0x0);
          var k=this['cm'](z);
          this['rm'](function(g){
            var Ti=TP;
            if("wtGhx"==="lCSrG"){
              var P=A["call"](this,{
                'playerModel':new T["default"](),'systemModel':new M["default"](j["cs_Config"]),'transactionModel':new w["default"]()}
              )||this;
              return P["isSureWinIn"]=!0x1,P["isGameReplay"]=!0x1,P["isHDVersion"]=!0x0,P;
            }
            else{
              k&&j["playWalletCountingAboveSfx"]();
              var T=Z["toDecimalWithExp"](g&&typeof g["balance"]==="number"?g["balance"]:z,0x2);
              j["settingInfoFooter"]["updateBalance"](void 0x0,T,B),j['Rb']({
                'balance':T}
              );
            }
          }
          ),this['Sp']["emit"]("Wallet.UpdateRollOverBalance");
        }
        else{
          if(this["enabledInHierarchy"]){
            this["pendingSlotState"]=void 0x0;
            var g=this["slotState"];
            g!==I&&this["onStateChange"](M,g);
          }
          else this["pendingSlotState"]=A;
        }
      }
      ,U["prototype"]["setWinAmount"]=function(z,B,j){
        var TL=gh;
        if("QrcMC"==="GQiRE"){
          var k={
          }
          ;
          k["generalControllers"]=this["generalControllers"];
          k["uiHelper"]=this["normalUiHelper"];
          var g=k;
          return new M["default"](this["dataSource"],g,void 0x0);
        }
        else{
          void 0x0===B&&(B=!0x0),void 0x0===j&&(j=!0x0),this["settingInfoFooter"]["updateWinAmount"](z,B,j),this['Sp']["emit"]("SlotMenu.UpdateWinAmount",z),this['Rb']({
            'totalWin':Z["toDecimalWithExp"](z,0x2)}
          );
        }
      }
      ,U["prototype"]["setAllButtonsInteractable"]=function(z,B){
        var u0=gh;
        void 0x0===B&&(B=!0x0),this['xp']["setAllButtonsInteractable"](z),z&&this["checkSelectedValue"](Z["toDecimalWithExp"](this["betSizeValue"]*this["betLevelValue"]*this["betLineValue"],0x2));
      }
      ,U["prototype"]["setLockAccess"]=function(z,B){
        var u1=gh;
        this['xp']["setLockAccess"](z,B);
      }
      ,U["prototype"]["isButtonLocked"]=function(z){
        var u2=gh;
        return this['xp']["isButtonLocked"](z);
      }
      ,U["prototype"]["setButtonInteractableFlag"]=function(z,B){
        var u3=gh;
        if("yeION"!=="yeION"){
          var j=this['Bf'];
          j&&j(),this['Bf']=null==V?void 0x0:X["delayCallback"](A)(this['Cf']);
        }
        else{
          void 0x0===B&&(B=!0x1),this['xp']["setButtonInteractableFlag"](z,B);
        }
      }
      ,U["prototype"]["setButtonInteractable"]=function(z){
        var u4=gh;
        this['xp']["setButtonInteractable"](z);
      }
      ,U["prototype"]["setLockAccessAutoSpinPanel"]=function(z){
        var u5=gh;
        this["setLockAccess"](w["SPIN_OPTIONS"],z);
      }
      ,U["prototype"]["setLockAccessBetPanel"]=function(z){
        var u6=gh;
        this["setLockAccess"](w["BET_OPTIONS"],z);
      }
      ,U["prototype"]["setLockMoreMenuButton"]=function(z){
        var u7=gh;
        this["setLockAccess"](w["MORE_MENU"],z);
      }
      ,U["prototype"]["setHidden"]=function(z){
        var u8=gh;
        if("EhDtX"!=="EhDtX"){
          C&&V();
        }
        else{
          this['Hp']=z,this["settingMenuController"]["setHidden"](z);
        }
      }
      ,U["prototype"]["isIdle"]=function(){
        var u9=gh;
        return this["settingMenuController"]["isIdle"]();
      }
      ,Object["defineProperty"](U["prototype"],"isShowBlackTintBg",{
        'set':function(z){
          this['jp']=z;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),U["prototype"]["activateWalletNotify"]=function(z){
        var uv=gh;
        this["settingInfoFooter"]["activateWalletNotify"](z);
      }
      ,U["prototype"]["addSettingInfoFooter"]=function(z){
        var uK=gh;
        if("RVEUZ"!=="yEtWi"){
          this['hm']=z,this['xp']["setupOtherButtonInList"](w["WALLET"],z["interactableWalletButton"]["bind"](z)),z["updateLayout"](J()),z["setFooterLocaleAtlas"](this["settingInfoFooterLocaleAtlas"]),z["setOpenUserProfileMenuCallback"](this['yb']["bind"](this)),z["showBackground"](!0x1),z["changeHolder"](this["settingMenuController"]["getSettingInfoFooterFrontHolder"]()),this['xp']["setupOtherButtonInList"](w["BET_OPTIONS"],z["interactableBetOptionsButton"]["bind"](z)),z["setOpenBetOptionsMenuCallback"](this['Sb']["bind"](this)),this["updateBetLabelCallback"](z["updateBetAmount"]["bind"](z)),this['xp']["setupOtherButtonInList"](w["WIN"],z["interactableWinButton"]["bind"](z)),z["setOpenWinMenuCallback"](this['gb']["bind"](this,!0x0)),z["boot"](),z["setUserProfileSpriteFrameList"](this['vb'],this['b_']),z["onAudioStateUpdate"](this["soundOn"]);
        }
        else{
          this["stopAutoScroll"](),this['Sa']+=0x1,this["content"]["height"]=this['ga']*this['Sa'];
          var j=this["itemAtIndex"](R),k=this['_a'],g=this['za'];
          if(!j){
            var T=k[0x0];
            return T["listViewIndex"]>F?this['qa'](0x0,T["listViewIndex"]+0x1):this['Ga']()&&this['Ta'](),g&&g["updateCellAmimation"](null,W["cellUpdateAction"]["cellUpdateActionInsert"]),void(g&&g["animationEnd"]());
          }
          var P=k["indexOf"](j),L=G(j),v0=this['pi']["getItem"](this,O);
          v0['x']=0x0,v0['y']=L-v0["height"]*v0["anchorY"],v0["listViewIndex"]=C,this["content"]["addChild"](v0),k["splice"](P,0x0,v0),L=Y(v0),this['qa'](P+0x1,q+0x1),g&&g["updateCellAmimation"](v0,N["cellUpdateAction"]["cellUpdateActionInsert"]),this['Ka'](P+0x1,L,y["cellUpdateAction"]["cellUpdateActionInsert"],N,function(){
            for(;
            j['Ra']();
            )g['Da']();
            g['Ya'](),T['Ja']=!0x1;
          }
          );
        }
      }
      ,U["prototype"]["getSettingInfoFooter"]=function(){
        var uD=gh;
        return this["settingInfoFooter"];
      }
      ,Object["defineProperty"](U["prototype"],"settingInfoFooter",{
        'get':function(){
          var um=gh;
          if("ZdVya"==="OcrBH"){
            Y['ks']=void 0x0;
            var z=void 0x0;
            Q?(z=I["bonusBgAvatarSpine"]["setAnimation"](0x0,R,!0x1),Z["bonusFgAvatarSpine"]["setAnimation"](0x0,H,!0x1)):z=G["mainAvatarSpine"]["setAnimation"](0x0,O,!0x1),C['zs'](),Y['Us']=q["delayCallback"](z["animation"]["duration"])(N);
          }
          else{
            if(!this['hm'])throw Error("SettingMenuHelper :: settingInfoFooter : Cannot find settingInfoFooter. Please setup setting info footer first! (addSettingInfoFooter)");
            return this['hm'];
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),U["prototype"]["showSettingInfoFooterBackground"]=function(z){
        var ul=gh;
        this["settingInfoFooter"]["showBackground"](z);
      }
      ,U["prototype"]["setFreeGameMode"]=function(z){
        var uV=gh;
        var B,j,k,g,T;
        this["isFreeGameMode"]=z;
        var P=null===(B=this['Qp'])||void 0x0===B?void 0x0:B["buttonsHolder"]();
        z?(this["setLockAccess"](w["BET_OPTIONS"],!0x0),this['lb']["buttonActivate"](!0x1),this['ub']["buttonActivate"](!0x1),(null===(j=P[0x0])||void 0x0===j?void 0x0:j["getComponent"](cc["Widget"]))["left"]=0x96,(null===(k=P[0x3])||void 0x0===k?void 0x0:k["getComponent"](cc["Widget"]))["right"]=0x96):(this["setLockAccess"](w["BET_OPTIONS"],!0x1),this['lb']["buttonActivate"](!0x0),this['ub']["buttonActivate"](!0x0),(null===(g=P[0x0])||void 0x0===g?void 0x0:g["getComponent"](cc["Widget"]))["left"]=0x3c,(null===(T=P[0x3])||void 0x0===T?void 0x0:T["getComponent"](cc["Widget"]))["right"]=0x3c,this["checkSelectedValue"](Z["toDecimalWithExp"](this["betSizeValue"]*this["betLevelValue"]*this["betLineValue"],0x2)));
      }
      ,U["prototype"]["getCurrentBalance"]=function(){
        var uX=gh;
        return this["settingInfoFooter"]["currentBalance"];
      }
      ,U["prototype"]["additionalBetCalculation"]=function(){
        var uA=gh;
        if(!this['Gb'])throw Error("SettingMenuHelper :: additionalBetCalculation : Please set calculation callback via additionalBetCalculationCallback setter first!");
        return this['Gb'](this["betLineValue"],this["betLevelValue"],this["betSizeValue"]);
      }
      ,Object["defineProperty"](U["prototype"],"betLineValue",{
        'get':function(){
          var uo=gh;
          if("yWfxg"!=="yWfxg"){
            if(this["buttonTheme"]){
              var z=B["uiAppearanceHelper"]['v'](this["buttonTheme"]["domainKey"]+'.'+this["buttonTheme"]["colorKey"]+(".normal")),B=w["uiAppearanceHelper"]['v'](this["buttonTheme"]["domainKey"]+'.'+this["buttonTheme"]["colorKey"]+(".pressed"));
              Q["setNodeColorWithOpacity"](this["iconSprite"],J?B:z);
            }
          }
          else{
            return this['Ep'];
          }
        }
        ,'set':function(z){
          var uM=gh;
          this['Sp']["emit"]("SlotMenu.SetBetLineValue",z),this['Ep']=z,this["preCalculateCombination"]();
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"betSizeList",{
        'get':function(){
          return this['Lp'];
        }
        ,'set':function(z){
          var us=gh;
          this['Sp']["emit"]("SlotMenu.SetBetSizeList",z),this['Lp']=z,this["preCalculateCombination"]();
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"betSizeValue",{
        'get':function(){
          var uw=gh;
          if("uiUgy"==="YpsqB"){
            this["attributesForNumberContainer"]&&this["attributesForNumberContainer"](X,A,I,M);
          }
          else{
            return this['ni'];
          }
        }
        ,'set':function(z){
          var uQ=gh;
          this['Sp']["emit"]("SlotMenu.SetBetSizeValue",z),this['ni']=z;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"minimumBetAmount",{
        'get':function(){
          var uS=gh;
          if("ULaOT"!=="OIcQK"){
            return this['kb'];
          }
          else{
            this['ig']=!0x0,this['P']===C["STOPPING"]&&this['$S']===V["FAST"]&&this['rg']();
          }
        }
        ,'set':function(z){
          var uf=gh;
          this['Sp']["emit"]("SlotMenu.SetMinimumBetAmount",z),this['kb']=z,this["preCalculateCombination"]();
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"featureBuyThreshold",{
        'get':function(){
          return this['jb'];
        }
        ,'set':function(z){
          var un=gh;
          this['Sp']["emit"]("SlotMenu.SetFeatureBuyThreshold",z),this['jb']=z,this["preCalculateCombination"]();
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"betLevelList",{
        'get':function(){
          var uI=gh;
          if("snWEF"==="snWEF"){
            return this['Pp'];
          }
          else{
            this['Wd']&&(this["selectImg"]&&(this["sprite"]["spriteFrame"]=this["normalImg"]),this["normalColor"]=this["normalTintColor"],this['Wd']=!0x1);
          }
        }
        ,'set':function(z){
          var uR=gh;
          this['Sp']["emit"]("SlotMenu.SetBetLevelList",z),this['Pp']=z,this["preCalculateCombination"]();
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"betLevelValue",{
        'get':function(){
          return this['ei'];
        }
        ,'set':function(z){
          var uZ=gh;
          this['Sp']["emit"]("SlotMenu.SetBetLevelValue",z),this['ei']=z;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"baseBet",{
        'get':function(){
          var uH=gh;
          if("cgcPl"==="cgcPl"){
            return this['Rp'];
          }
          else{
            for(var z=0x0;
            z<this["content"]["children"]["length"];
            z++)if(z===this["content"]["children"]["length"]-0x1){
              B<0x0&&(w=this['Ci']-0x1),this['Oi'](this["content"]["children"][z]["children"][0x0]);
              var B=this['pi']["getItem"](this,Q,this['Si']);
              this["constChildList"][this["content"]["children"][z]["slotID"]]=B,this["constChildList"][this["content"]["children"][z]["slotID"]]["cellIndex"]=J,this["content"]["children"][z]["zIndex"]=0x0,B["parent"]=this["content"]["children"][z];
            }
            else this["content"]["children"][z]["zIndex"]+=0x1;
            this["resetLayout"]=!0x0,this["changeIndexTo"]=0x0,this["currIndex"]-=0x1,this["nextAppearTarget"]&&this["nextAppearTarget"](this["constChildList"][this["content"]["children"][this["currIndex"]]["slotID"]]["cellIndex"]),this["contentLayout"]["updateLayout"](),this["content"]['x']=this["content"]['x']+this["itemOffSet"],this["snapDone"]=!0x1,this["currIndex"]=this["middleIndex"];
          }
        }
        ,'set':function(z){
          var uG=gh;
          this['Rp']=z,this['Sp']["emit"]("SlotMenu.SetBaseBet",z);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](U["prototype"],"soundEnable",{
        'get':function(){
          var uO=gh;
          return q["soundOn"];
        }
        ,'set':function(z){
          var uC=gh;
          if("dsEpB"!=="SINsk"){
            this["soundOn"]=z,q["soundOn"]=z;
          }
          else{
            var B=V["get"]("bvframework")["Printer"];
            for(var j in B)X["exports"][j]=B[j];
            A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),U["prototype"]["playWalletCountingAboveSfx"]=function(){
        var uY=gh;
        this["soundEnable"]&&this['Sp']["emit"]("Game.PlayUISound",Q["WALLET_COUNTING_ABOVE"]);
      }
      ,U["prototype"]["playMenuIconPressSound"]=function(){
        var up=gh;
        this["soundEnable"]&&this['Sp']["emit"]("Game.PlayUISound",Q["BUTTON_CLICK"]);
      }
      ,U["prototype"]["playCloseBtnPressSound"]=function(){
        var uN=gh;
        this["soundEnable"]&&this['Sp']["emit"]("Game.PlayUISound",Q["BACK_OR_CLOSE"]);
      }
      ,U["prototype"]["playListItemClickSound"]=function(){
        var uy=gh;
        if("JETvB"==="SwBIl"){
          var z=this;
          var B={
          }
          ;
          B["opacity"]=0xff;
          var j={
          }
          ;
          j["scale"]=1.6;
          this["goldDiscoballSpinAnim"]["play"](),cc["tween"](this["goldDiscoballSpinAnim"]["node"])['to'](0.2,B)["call"](function(){
            var ud=uy;
            z["discoBallAnim"]["node"]["opacity"]=0x0,z["discoBallAnim"]["setCurrentTime"](0x0),z["discoBallAnim"]["stop"]();
          }
          )["start"](),cc["tween"](this["discoBallHolderNode"])["parallel"](cc["tween"]()["bezierTo"](M["MOVE_TO_MTP_DURATION"],A["DISCOBALL_SUCCUESS_PATH"][0x0],w["DISCOBALL_SUCCUESS_PATH"][0x1],Q["DISCOBALL_SUCCUESS_PATH"][0x2]),cc["tween"]()['to'](J["MOVE_TO_MTP_DURATION"],j))["call"](function(){
            var ut=uy;
            var k={
            }
            ;
            k["opacity"]=0xff;
            z["discoballSpinVfxAnim"]["node"]["opacity"]=0xff,z["discoballSpinVfxAnim"]["play"](),z["goldDiscoballAnim"]["play"](),cc["tween"](z["goldDiscoballAnim"]["node"])['to'](0.2,k)["call"](function(){
              var ux=ut;
              z["goldDiscoballSpinAnim"]["node"]["opacity"]=0x0,z["goldDiscoballSpinAnim"]["setCurrentTime"](0x0),z["goldDiscoballSpinAnim"]["stop"]();
            }
            )["start"](),z&&R();
          }
          )["start"]();
        }
        else{
          this["soundEnable"]&&this['Sp']["emit"]("Game.PlayUISound",Q["LIST_ITEN_CLICK"]);
        }
      }
      ,U["prototype"]["playSliderEffectSound"]=function(){
        var uq=gh;
        this["soundEnable"]&&this['Sp']["emit"]("Game.PlayUISound",Q["SLIDER_EFFECT"]);
      }
      ,U["prototype"]['Zp']=function(z){
        var uW=gh;
        Y["initUIAudioHelper"](z);
      }
      ,U["prototype"]["reset"]=function(){
        var uh=gh;
        if("xInwg"!=="NxupW"){
          this['cb']&&this['cb'](),this['Hb']&&this['Hb'](),this['ab']&&this['ab'](),this['nm']&&this['nm'](),this['am']&&this['am'](),this['Lb']=void 0x0,this['wb']=void 0x0,this['Bb']=void 0x0,this['em']=void 0x0,this['hb']=void 0x0,this['ob']=void 0x0,this['xp']=new H["default"]();
        }
        else{
          this['li']=M;
        }
      }
      ,U["prototype"]['Ab']=function(){
        var uF=gh;
        if("OkYVt"==="hqEPU"){
          'use strict';
          if(!cc["_RF"]["push"](X,"f3dd4hmiBJHSqrMVzx2qXWg","XHRFactory")){
            var B=B["get"]("common")["XHRFactory"];
            w["exports"]["XHRFactory"]=B,Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
          }
        }
        else{
          var z={
          }
          ;
          z["operationPageIndex"]=0x2;
          this['Sp']["emit"]("UserProfile.Show",z);
        }
      }
      ,U["prototype"]['Ob']=function(){
        var ub=gh;
        this['Sp']["emit"]("UserProfile.Show");
      }
      ,U["prototype"]['um']=function(z){
        var uJ=gh;
        this['Sp']["emit"]("Wallet.ShowWalletList",z);
      }
      ,U["prototype"]['Rb']=function(z){
        var uc=gh;
        this['Sp']["emit"]("Game.TransactionInfoChanged",z);
      }
      ,U["prototype"]['om']=function(z){
        var ue=gh;
        var B=z?'On':"Off";
        this['Sp']["emit"]("Game.AudioStateChanged",B);
      }
      ,U["prototype"]['Fp']=function(){
        var uE=gh;
        if("bOAZh"!=="bOAZh"){
          var B=this["titleLabel"]["node"]["parent"]["convertToWorldSpaceAR"](cc['v2'](this["titleLabel"]["node"]['x'],this["titleLabel"]["node"]['y'])),j=this["animatedLayer"]["convertToNodeSpaceAR"](B),k=new cc["Node"]();
          k["addComponent"](cc["Label"]);
          var g=k["getComponent"](cc["Label"]);
          k["parent"]=this["animatedLayer"],g["node"]["color"]=this['Fl'],k["position"]=j,this['Ql'](g);
          var T=cc["spawn"](cc["moveBy"](0.2,cc['v2'](M/0x2,0x0))["easing"](cc["easeOut"](0x3)),cc["fadeOut"](0.2)["easing"](cc["easeOut"](0x3)));
          k["runAction"](cc["sequence"](T,cc["callFunc"](function(){
            var uU=uE;
            k["active"]=!0x1,k["removeFromParent"]();
          }
          )));
        }
        else{
          var z=this;
          N["addUIBlockEventCallback"]("settingmenu",function(B){
            var uz=uE;
            z["settingMenuController"]["setMenuUIBlock"](B);
          }
          ),this['Sp']['on']("SlotMenu.StartAutoSpin",function(B){
            var uB=uE;
            if("uYrXL"!=="uYrXL"){
              C&&V();
            }
            else{
              z['wb']&&z['wb'](B);
            }
          }
          ,this),y&&(this['Sp']['on']("Game.ShowOptions",this["openBetMenu"],this),this['Sp']['on']("Game.HideOptions",this['lm'],this),this['Sp']['on']("SlotMenu.ManualUpdateBetFactorCallback",function(B){
            var uj=uE;
            var j=B["payload"],k=j["betSize"],g=j["betLevel"];
            z['Tb']&&z['Tb'](k,g);
          }
          ,this),this['Sp']['on']("SlotMenu.CancelBetPanelCallback",function(){
            z['Eb']&&z['Eb']();
          }
          ,this),this['Sp']['on']("SlotMenu.FinishBetPickCallback",function(B){
            var uk=uE;
            var j=B["payload"],k=j["betSize"],g=j["betLevel"];
            z['Nb']&&z['Nb'](k,g);
          }
          ,this)),this['Sp']['on']("Game.OnAudio",function(){
            var ug=uE;
            z["soundEnable"]=!0x0,z["settingInfoFooter"]["onAudioStateUpdate"](!0x0);
          }
          ),this['Sp']['on']("Game.OffAudio",function(){
            var uT=uE;
            z["soundEnable"]=!0x1,z["settingInfoFooter"]["onAudioStateUpdate"](!0x1);
          }
          ),this['Sp']['on']("Game.RequestAudioState",function(B){
            var uu=uE;
            if("muiKr"==="oudoq"){
              this['Gd']=M;
            }
            else{
              !0x0===z["soundEnable"]?B["response"]='On':B["response"]="Off";
            }
          }
          ),this['Sp']['on']("Game.GetSettingMenuType",function(B){
            var ur=uE;
            B["response"]=R["NEW"];
          }
          );
        }
      }
      ,U["prototype"]['Vp']=function(){
        var ua=gh;
        var z=this;
        this['Sp']['on']("Game.TransactionStateComplete",function(B){
          var uP=ua;
          if(z['fm']){
            if("hpzZr"==="Hnkft"){
              C&&V();
            }
            else{
              var j=B["payload"]['to'];
              "setup"===j&&z['Wp']&&(z['Wp']=!0x1),"action"!==j||z['Wp']||(z['Wp']=!0x0);
            }
          }
        }
        ),this['Sp']['on']("Game.TransactionInfoUpdated",function(B){
          var ui=ua;
          z['fm']&&(z['dm']=B["payload"]["tbb"]);
        }
        );
      }
      ,U["prototype"]['zp']=function(){
        var uL=gh;
        if("HyMdI"==="HyMdI"){
          var z=this;
          this['Sp']["emit"]("Game.RequestSession",void 0x0,function(B){
            var r0=uL;
            var j=B["response"];
            if(!j||!j["gameId"])throw Error("SettingMenuHelper:: Game.RequestSession return invalid data");
            z['b_']=j["operatorJurisdictionConfig"]["turboSpinEnable"],z['vb']=j["operatorJurisdictionConfig"]["autoPlayConfig"],z['fm']=j["operatorJurisdictionConfig"]["hideNonProfitEffect"],z['Tp']=j["operatorJurisdictionConfig"]["backButton"];
          }
          ),this['Sp']["off"]("Game.Initialized",this['zp']["bind"](this));
        }
        else{
          var B=this;
          return function(j){
            var r1=uL;
            B["cleanup"](),j&&j();
          }
          ;
        }
      }
      ,U["prototype"]['Mb']=function(z){
        var r2=gh;
        if("pcVdi"==="eEojJ"){
          for(var B=0x1;
          B<=this['rh']["length"];
          ++B)this["hideLine"](B);
        }
        else{
          z?this['Sp']['on']("Game.HideOptions",this['lm'],this):this['Sp']["off"]("Game.HideOptions",this['lm'],this);
        }
      }
      ,U["prototype"]['lm']=function(){
        var r3=gh;
        this['Mb'](!0x1),this['Sp']["emit"]("SlotMenu.HideBetOptions");
      }
      ,U["prototype"]['rm']=function(z){
        var r4=gh;
        // Local wallet provider completes the same async balance callback without the host request event.
        if(window.__LOCAL_RESTORE__&&window.__LOCAL_BOOT_CONFIG__&&window.__LOCAL_BOOT_CONFIG__.ot==='offline'){
          var localWallet=window.__LOCAL_RESTORE__;
          return setTimeout(function(){if(z)z({balance:localWallet.snapshot().balance});},180);
        }
        if("dIDgx"!=="dIDgx"){
          if(this["isFastStop"])return this["instantStopScroll"](),V["emptyFunc"];
          var B=this["columnCount"];
          return this["scheduleIterator"](function(j,k){
            B(j),k();
          }
          ,A["DEFAULT_NORMAL_STOP_SCROLL_INTERVAL"],B);
        }
        else{
          z&&this['Sp']["emit"]("Game.RequestTransactionInfo",void 0x0,function(B){
            var r5=r4;
            z(B["response"]);
          }
          );
        }
      }
      ,U["prototype"]["setVerifyInteractable"]=function(z){
        var r6=gh;
        var B=z&&this["isEnableVRF"]();
        this["settingInfoFooter"]["setPGIconsInteractableColor"](B),this["settingInfoFooter"]["interactableWinButton"](B);
      }
      ,U["prototype"]['Ib']=function(z){
        var r7=gh;
        var B={
        }
        ;
        B["actionName"]=z;
        this['Sp']["emit"]("Analytics.Event",B);
      }
      ,U["prototype"]['tm']=function(z){
        var r8=gh;
        var B=this;
        this['vm']?this['vm']():this['_m']=parseFloat(this['Pb']),this['vm']=Z["delayCallback"](0.6)(function(){
          var r9=r8;
          if("lyWhi"==="lyWhi"){
            z!==B['_m']&&B['Sp']["emit"]("SlotMenu.ChangeBet",z),B['vm']=void 0x0,B['_m']=void 0x0;
          }
          else{
            var j=null!==C&&V["apply"](this,arguments)||this;
            return j["SCALING"]=1.573,j["multiplierMask"]=void 0x0,j["multiplierHolder"]=void 0x0,j["bonusGameBg"]=void 0x0,j["leftBonusMask"]=void 0x0,j["rightBonusMask"]=void 0x0,j["infobarEffectAnim"]=void 0x0,j["stayParticleAnim"]=[],j["bonusIntroLayerHolder"]=void 0x0,j["stayEffectLayerHolder"]=void 0x0,j["stayEffectHolder"]=void 0x0,j["stayEffectAnim"]=[],j["discoBallMaskSprite"]=void 0x0,j["discoBallMaskAnim"]=void 0x0,j["discoBallMaskHolder"]=void 0x0,j["multiplierGlowNode"]=void 0x0,j["multiplierSpinVfxAnimation"]=void 0x0,j['Sl']=void 0x0,j['gl']=void 0x0,j['yl']=void 0x0,j['Cl']=0x1,j;
          }
        }
        );
      }
      ,U["prototype"]["getSettingMenuButtonNode"]=function(z){
        var rv=gh;
        return this['xp']["getButtonNode"](z);
      }
      ,U["prototype"]['cm']=function(z){
        var rK=gh;
        var B=this["settingInfoFooter"];
        if(this['Wp']&&this['fm']){
          if("glEpq"==="glEpq"){
            var j=B["currentBalance"],k=+Z["toFixed"](z-B["currentBalance"],0x2);
            if(this['dm']&&z>j&&k>this['dm'])return!0x0;
          }
          else{
            A["off"]("load",I),M&&j(w);
          }
        }
        return!0x1;
      }
      ,U["prototype"]["setFooterBackgroundOpacity"]=function(z){
        var rD=gh;
        void 0x0===z&&(z=0x7f),this["settingInfoFooter"]["setFooterBackgroundOpacity"](z);
      }
      ,__decorate([shell["deprecated"]("getSettingInfoFooter")],U["prototype"],"getSettingInfoFooter",null),__decorate([x],U);
    }
    (cc["Object"]))();
    A["settingMenuHelper"]=W,cc["_RF"]["pop"]();
  }
  function F(E,U){
    var rm=gG;
    return(E+0x1)/Object["keys"](U)["length"];
  }
  function J(){
    var rl=gG;
    return shell["isRTLLanguage"]&&shell["isRTLLanguage"]();
  }

window.__FD_MODULES["SettingMenuHelper"]=module.exports;
}).call(this);
