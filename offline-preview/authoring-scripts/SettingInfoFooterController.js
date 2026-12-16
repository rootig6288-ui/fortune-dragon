// Restored from the original Cocos module factory: SettingInfoFooterController
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var Bz=lf;
  if(!cc["_RF"]["push"](V,"06e65rpYzVNHbDR0e2vljl/","SettingInfoFooterController")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A),X["SettingInfoFooterController"]=X["ICON_STATE"]=X["ICON_FOOTER_TYPE"]=X["WALLET_FOOTER_TYPE"]=void 0x0;
    var M,w,Q=require("./Utils"),S=require("./UIAppearanceHelper"),I=require("./BVFramework"),R=require("./Preference")["getPreference"]("setting_menu"),Z=cc["_decorator"],H=Z["ccclass"],G=Z["property"];
    (function(C){
      var BB=Bz;
      C[C["CASH"]=0x1]="CASH",C[C["FREE_GAME"]=0x2]="FREE_GAME",C[C["BONUS"]=0x3]="BONUS",C[C["POINT"]=0x4]="POINT",C[C["CASH_BONUS"]=0x5]="CASH_BONUS";
    }
    (M=X["WALLET_FOOTER_TYPE"]||(X["WALLET_FOOTER_TYPE"]={
    }
    )),function(C){
      var Bj=Bz;
      C[C["SPIN"]=0x2]="SPIN",C[C["ROLL_OVER"]=0x3]="ROLL_OVER";
    }
    (X["ICON_FOOTER_TYPE"]||(X["ICON_FOOTER_TYPE"]={
    }
    )),function(C){
      var Bk=Bz;
      C[C["DEFAULT"]=0x0]="DEFAULT",C[C["SOUND_ON"]=0x1]="SOUND_ON",C[C["SOUND_OFF"]=0x2]="SOUND_OFF",C[C["OFFER_SOUND_ON"]=0x3]="OFFER_SOUND_ON",C[C["OFFER_SOUND_OFF"]=0x4]="OFFER_SOUND_OFF";
    }
    (w=X["ICON_STATE"]||(X["ICON_STATE"]={
    }
    )));
    var O=function(C){
      var BT=Bz;
      function Y(){
        var Bg=m;
        if("YLFSq"==="YLFSq"){
          var p=null!==C&&C["apply"](this,arguments)||this;
          return p["background"]=void 0x0,p["balanceNode"]=void 0x0,p["balanceValueHolder"]=void 0x0,p["balanceValueNode"]=void 0x0,p["leftSlotNode"]=void 0x0,p["leftSlotNodeBg"]=void 0x0,p["leftSlotNodeHover"]=void 0x0,p["midSlotNode"]=void 0x0,p["midSlotNodeBg"]=void 0x0,p["midSlotNodeHover"]=void 0x0,p["rightSlotNode"]=void 0x0,p["rightSlotNodeBg"]=void 0x0,p["rightSlotNodeHover"]=void 0x0,p["winValueNode"]=void 0x0,p["winHolderNode"]=void 0x0,p["winCashIconNode"]=void 0x0,p["winCashIconMask"]=void 0x0,p["winButton"]=void 0x0,p["midSlotElementHolder"]=void 0x0,p["pgIconHolder"]=void 0x0,p["pgIconBgLeft"]=void 0x0,p["pgIconBgRight"]=void 0x0,p["pgIconBgMid"]=void 0x0,p["pgIcon"]=void 0x0,p["pgIconOnSpriteFrame"]=void 0x0,p["pgIconOffSpriteFrame"]=void 0x0,p["freeGamesNode"]=void 0x0,p["specialIcon"]=void 0x0,p["freeSpinValue"]=void 0x0,p["walletButton"]=void 0x0,p["walletButtonSensor"]=void 0x0,p["walletNavigateIcon"]=[],p["walletNotificationIcon"]=void 0x0,p["menuIcon"]=void 0x0,p["muteIcon"]=[],p["betAmountHolder"]=void 0x0,p["betAmountLabel"]=void 0x0,p["betOptionsButton"]=void 0x0,p["betOptionsIcon"]=void 0x0,p["walletIconNode"]=[],p["walletIconSprite"]=[],p["userProfitMenuOnAudioSpriteFrame"]=void 0x0,p["userProfitMenuOffAudioSpriteFrame"]=void 0x0,p["userProfitSingleIconOnAudioSpriteFrame"]=void 0x0,p["userProfitSingleIconOffAudioSpriteFrame"]=void 0x0,p["userProfitMenuOnAudioDisableSpriteFrame"]=void 0x0,p["userProfitMenuOffAudioDisableSpriteFrame"]=void 0x0,p["userProfitSingleIconOnAudioDisableSpriteFrame"]=void 0x0,p["userProfitSingleIconOffAudioDisableSpriteFrame"]=void 0x0,p["freeGameSpriteFrame"]=[],p["freeGameDisableSpriteFrame"]=[],p["bonusGameSpriteFrame"]=[],p["bonusGameDisableSpriteFrame"]=[],p["rewardFooterTypeSFList"]=[],p["maxBetButtonHolder"]=void 0x0,p["languageSensitiveLayoutList"]=[],p["rightSpecialInfoHolderNode"]=void 0x0,p["leftGradientBg"]=void 0x0,p["leftSpecialInfoHolderNode"]=void 0x0,p["leftSpecialInfoLabel"]=void 0x0,p["leftSpecialInfoLayout"]=void 0x0,p["leftSpecialInfoTickHodler"]=void 0x0,p["leftSpecialInfoTickCircleOutline"]=void 0x0,p["leftSpecialInfoTickAnimation"]=void 0x0,p["missonBarNode"]=void 0x0,p["bonusWalletPrizeNode"]=void 0x0,p["bonusWalletIcon"]=void 0x0,p["rolloverPrizeValueNode"]=void 0x0,p["rolloverOnGoingValueNode"]=void 0x0,p["totalRolloverValueLabel"]=void 0x0,p["progressBarCircleMask"]=void 0x0,p["progressBarNode"]=void 0x0,p["progressBarShine"]=void 0x0,p["rightSpecialInfoTickHodler"]=void 0x0,p["rightSpecialInfoTickCircleOutline"]=void 0x0,p["rightSpecialInfoTickAnimation"]=void 0x0,p["rightSpecialInfoTextHolder"]=void 0x0,p['u_']=!0x1,p['l_']=!0x1,p['f_']=!0x1,p['d_']=M["CASH"],p["currentBalance"]=0x0,p["rolloverPrizeBalance"]=0x0,p["rolloverOnGoingBalance"]=0x0,p["previousRolloverPrizeBalance"]=0x0,p["previousRolloverOnGoingBalance"]=0x0,p["barProgress"]=0x0,p["targetBalance"]=0x0,p["winBalance"]=0x0,p["walletNotify"]=!0x1,p["lockWalletButton"]=!0x1,p["lockBetOptionsButton"]=!0x1,p["userProfitSpriteFrame"]=[],p["userProfitDisableSpriteFrame"]=[],p['v_']=0x0,p['__']=void 0x0,p['p_']=0x0,p['b_']=!0x0,p;
        }
        else{
          if(X===A["SpinTrigger"]["FEATURE_BUY"])throw Q("overwrite getCostPerSpin function for support feature buy spin");
          var N=this["dataSource"]["systemModel"]["maxLineNumber"],y=this["dataSource"]["transactionModel"],d=y["betSizeValue"],x=y["betLevelValue"];
          return M["toDecimalWithExp"](d*x*N,0x2);
        }
      }
      return __extends(Y,C),Y["prototype"]["onLoad"]=function(){
        var Bu=BT;
        if("PodEi"!=="odwLT"){
          this['m_'](),this["betAmountHolder"]['on'](cc["Node"]["EventType"]["SIZE_CHANGED"],this['m_']["bind"](this)),this['S_'](),this["balanceValueHolder"]['on'](cc["Node"]["EventType"]["SIZE_CHANGED"],this['S_']["bind"](this)),this["balanceValueNode"]['on'](cc["Node"]["EventType"]["SIZE_CHANGED"],this['S_']["bind"](this)),this['g_'](),this["leftGradientBg"]['on'](cc["Node"]["EventType"]["SIZE_CHANGED"],this['g_']["bind"](this)),this["activateWalletNotify"](!0x1),this["leftSlotNodeHover"]["opacity"]=0x0,this["midSlotNodeHover"]["opacity"]=0x0,this["rightSlotNodeHover"]["opacity"]=0x0;
        }
        else{
          Q[M["IDLE"]=0x1]="IDLE",X[w["SPINNING"]=0x2]="SPINNING",Q[S["STOPPED"]=0x3]="STOPPED";
        }
      }
      ,Y["prototype"]['g_']=function(){
        var Br=BT;
        this["leftSpecialInfoLabel"]&&(this["leftSpecialInfoLayout"]["node"]["setPosition"](this["leftGradientBg"]["width"]/0x2-0xbc,this["leftSpecialInfoLayout"]["node"]["position"]['y']),this["leftSpecialInfoLayout"]["node"]["scale"]=this["leftSpecialInfoLayout"]["node"]["width"]/this["leftGradientBg"]["width"]<=0x1?0x1:0x1/(this["leftSpecialInfoLayout"]["node"]["width"]/this["leftGradientBg"]["width"]));
      }
      ,Y["prototype"]['S_']=function(){
        var Ba=BT;
        this["balanceValueHolder"]&&this["balanceValueNode"]&&(this["balanceValueNode"]["setPosition"](this["balanceValueHolder"]["width"]/0x2,0x0),this["balanceValueNode"]["scale"]=this["balanceValueNode"]["width"]/this["balanceValueHolder"]["width"]<=0x1?0x1:0x1/(this["balanceValueNode"]["width"]/this["balanceValueHolder"]["width"]));
      }
      ,Y["prototype"]['m_']=function(){
        var BP=BT;
        if(this["betAmountHolder"]){
          this["betAmountLabel"]["node"]["setPosition"](-this["betAmountHolder"]["width"]/0x2+0x78,0x0);
          var p=this["betAmountLabel"]["node"];
          p["scale"]=p["width"]/this["betAmountHolder"]["width"]<=0x1?0x1:0x1/(p["width"]/this["betAmountHolder"]["width"]);
        }
      }
      ,Y["prototype"]["updateBetAmount"]=function(p){
        var Bi=BT;
        if("hYysh"!=="VTwev"){
          var N=this;
          if(isNaN(p))throw Error("SettingInfoFooterController :: updateBetAmount : bet amount invalid");
          var y=this['y_'],d=this["betAmountLabel"];
          if(!y)return this['C_']=this['y_']=p,d["string"]=Q["formatCurrency"](p),void Q["delayCallback"](0x0)(this['m_']["bind"](this));
          var x=d["node"];
          var q={
          }
          ;
          q['y']=-0xf;
          q["opacity"]=0x41;
          var W={
          }
          ;
          W['y']=4.5;
          var F={
          }
          ;
          F["opacity"]=0xff;
          var b={
          }
          ;
          b['y']=-0x2;
          var J={
          }
          ;
          J['y']=0x1;
          var E={
          }
          ;
          E['y']=0x0;
          var U={
          }
          ;
          U['y']=0xf;
          U["opacity"]=0x41;
          var z={
          }
          ;
          z['y']=-4.5;
          var B={
          }
          ;
          B["opacity"]=0xff;
          var j={
          }
          ;
          j['y']=0x2;
          var k={
          }
          ;
          k['y']=-0x1;
          var g={
          }
          ;
          g['y']=0x0;
          cc["Tween"]["stopAllByTarget"](x),this['C_']=y,y>=p?(x["setPosition"](x["position"]['x'],0xa),cc["tween"](x)['to'](0.05,q)["call"](function(){
            var BL=Bi;
            d["string"]=Q["formatCurrency"](p),Q["delayCallback"](0x0)(N['m_']["bind"](N));
          }
          )["parallel"](cc["tween"]()['to'](0.1,W),cc["tween"]()['to'](0.05,F))['to'](0.05,b)['to'](0.1,J)['to'](0.15,E)["start"]()):y<=p?(x["setPosition"](x["position"]['x'],-0xa),cc["tween"](x)['to'](0.05,U)["call"](function(){
            var j0=Bi;
            d["string"]=Q["formatCurrency"](p),Q["delayCallback"](0x0)(N['m_']["bind"](N));
          }
          )["parallel"](cc["tween"]()['to'](0.1,z),cc["tween"]()['to'](0.05,B))['to'](0.05,j)['to'](0.1,k)['to'](0.15,g)["start"]()):x["setPosition"](x["position"]['x'],0x0),this['y_']=p;
        }
        else{
          var T=this;
          this['RM'](),this["wildHolder"]["opacity"]=0xff,this["wildSpine"]["setAnimation"](0x0,this["SPINE_ANIME"]["SPAWN"],!0x1),this["wildSpine"]["setCompleteListener"](function(){
            var j1=Bi;
            T["wildSpine"]["clearTracks"](),T["wildSpine"]["setToSetupPose"](),T["wildSpine"]["setAnimation"](0x0,T["SPINE_ANIME"]["IDLE"],!0x0);
          }
          ),G&&W();
        }
      }
      ,Object["defineProperty"](Y["prototype"],"currentBetAmount",{
        'get':function(){
          var j2=BT;
          if("LfyEe"==="LfyEe"){
            if(isNaN(this['C_']))throw Error("SettingInfoFooterController :: currentBetAmount : Please set legit bet amount by calling updateBetAmount first!");
            return this['C_'];
          }
          else{
            this['Ls']&&this['Ls']();
          }
        }
        ,'set':function(p){
          var j3=BT;
          if("lhFgW"==="lhFgW"){
            this['C_']=p;
          }
          else{
            this["getMaterial"](0x0)["define"]("useTaper",K);
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Y["prototype"]["setOpenBetOptionsMenuCallback"]=function(p){
        var j4=BT;
        if("QxTBa"==="aUqYK"){
          K["tryAutoSpin"]();
        }
        else{
          this['M_']=p;
        }
      }
      ,Y["prototype"]["openBetOptionsMenu"]=function(){
        var j5=BT;
        if("EbKPc"!=="BSEHu"){
          this['M_']&&this['M_'](),this['I_']();
        }
        else{
          var p=G['ga'];
          var N={
          }
          ;
          N["type"]="Big Prize";
          V["sendEvent"](p["CATEGORY_GAME"],p["EVENT_SLOT_SKIP_EFFECT"],N);
        }
      }
      ,Y["prototype"]["setBetOptionsButtonLock"]=function(p){
        var j6=BT;
        void 0x0===p&&(p=!0x1),this["lockBetOptionsButton"]=p;
      }
      ,Y["prototype"]["interactableBetOptionsButton"]=function(p){
        var j7=BT;
        if(this["betOptionsButton"]["interactable"]=p,p?(this["betOptionsButton"]["node"]['on'](cc["Node"]["EventType"]["MOUSE_ENTER"],this['O_'],this),this["betOptionsButton"]["node"]['on'](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['I_'],this)):(this['I_'](),this["betOptionsButton"]["node"]["off"](cc["Node"]["EventType"]["MOUSE_ENTER"],this['O_'],this),this["betOptionsButton"]["node"]["off"](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['I_'],this)),void 0x0===this['A_'])throw Error("SettingInfoFooter :: interactableBetOptionsButton : Please call boot() to setup default label color first!");
        this["betAmountLabel"]["node"]["color"]=this['A_'];
      }
      ,Y["prototype"]['O_']=function(){
        var j8=BT;
        this["rightSlotNodeHover"]["opacity"]=0x33;
      }
      ,Y["prototype"]['I_']=function(){
        var j9=BT;
        this["rightSlotNodeHover"]["opacity"]=0x0;
      }
      ,Y["prototype"]["setOpenWinMenuCallback"]=function(p){
        this['w_']=p;
      }
      ,Y["prototype"]["openWinMenu"]=function(){
        var jv=BT;
        if("lKJfg"==="beghv"){
          var p=[];
          return this["content"]["children"]["forEach"](function(N){
            var jK=jv;
            N["children"]["length"]&&p["push"](N["children"][0x0]);
          }
          ),p;
        }
        else{
          this['w_']&&this['w_'](),this['B_']();
        }
      }
      ,Y["prototype"]["interactableWinButton"]=function(p){
        var jD=BT;
        if(this["winButton"]["interactable"]=p,p?(this["winButton"]["node"]['on'](cc["Node"]["EventType"]["MOUSE_ENTER"],this['H_'],this),this["winButton"]["node"]['on'](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['B_'],this)):(this['B_'](),this["winButton"]["node"]["off"](cc["Node"]["EventType"]["MOUSE_ENTER"],this['H_'],this),this["winButton"]["node"]["off"](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['B_'],this)),void 0x0===this['A_'])throw Error("SettingInfoFooter :: interactableWinButton : Please call boot() to setup default label color first!");
        this["winValueNode"]["color"]=this["freeSpinValue"]["node"]["color"]=this['A_'];
      }
      ,Y["prototype"]['H_']=function(){
        var jm=BT;
        this["midSlotNodeHover"]["opacity"]=0x33;
      }
      ,Y["prototype"]['B_']=function(){
        var jl=BT;
        this["midSlotNodeHover"]["opacity"]=0x0;
      }
      ,Y["prototype"]["setFooterLocaleAtlas"]=function(p){
        var jV=BT;
        this["winCashIconNode"]["spriteFrame"]=p["getSpriteFrame"]("win");
        var N=p["getSpriteFrame"]("win_shape");
        N?(this["winCashIconMask"]["node"]["scale"]=0x1,this["winCashIconMask"]["node"]["anchorX"]=0.5,this["winCashIconMask"]["node"]["anchorY"]=0.5):(N=p["getSpriteFrame"]("win_shape_zh"),this["winCashIconMask"]["node"]["scale"]=1.1,this["winCashIconMask"]["node"]["anchorX"]=0.45,this["winCashIconMask"]["node"]["anchorY"]=0.47),this["winCashIconMask"]["spriteFrame"]=N,this['G_']=p["getSpriteFrame"]("bet_options"),this['T_']=p["getSpriteFrame"]("bet_options_grey");
      }
      ,Y["prototype"]["setFooterBackgroundOpacity"]=function(p){
        var jX=BT;
        void 0x0===p&&(p=0x7f),this["midSlotNodeBg"]["opacity"]=p,this["leftSlotNodeBg"]["opacity"]=p,this["rightSlotNodeBg"]["opacity"]=p,this["pgIconBgLeft"]["opacity"]=p,this["pgIconBgRight"]["opacity"]=p,this["pgIconBgMid"]["opacity"]=p,this["missonBarNode"]["opacity"]=p,this["leftGradientBg"]["opacity"]=p,this["winCashIconMask"]["node"]["opacity"]=p;
      }
      ,Y["prototype"]['N_']=function(){
        var jA=BT;
        var p=this["walletNotify"],N=0x0,y=w["DEFAULT"];
        y=R["soundOn"]?p?w["OFFER_SOUND_ON"]:w["DEFAULT"]:p?w["OFFER_SOUND_OFF"]:w["SOUND_OFF"];
        var d=[],x=[];
        switch(this['d_']){
          case M["BONUS"]:d=this["bonusGameSpriteFrame"],x=this["bonusGameDisableSpriteFrame"],N=0x2;
          break;
          case M["FREE_GAME"]:d=this["freeGameSpriteFrame"],x=this["freeGameDisableSpriteFrame"],N=0x1;
          break;
          default:case M["CASH"]:case M["CASH_BONUS"]:case M["POINT"]:this["menuIcon"]["active"]=!this["walletNotificationIcon"]["active"]&&0x0!==this['p_'],d=this["userProfitSpriteFrame"],x=this["userProfitDisableSpriteFrame"],N=0x0;
        }
        this["walletButton"]["target"]=this["walletNavigateIcon"][N],this["walletButton"]["normalSprite"]=d[y],this["walletButton"]["pressedSprite"]=x[y],this["walletButton"]["hoverSprite"]=d[y],this["walletButton"]["disabledSprite"]=x[y],this["walletButton"]["interactable"]&&0x0!==d["length"]&&y<=d["length"]?this["walletIconSprite"][N]["spriteFrame"]=d&&d[y]:this["walletIconSprite"][N]["spriteFrame"]=x&&x[y];
      }
      ,Y["prototype"]["setWalletNavigateIcon"]=function(p){
        var jo=BT;
        var N;
        this['d_']=N=p;
        var y=this["walletIconNode"];
        p!==M["POINT"]&&p!==M["CASH_BONUS"]||(N=M["CASH"]);
        var d=N-0x1;
        y["forEach"](function(x,q){
          var jM=jo;
          x["active"]=q===d;
        }
        ),this['N_']();
      }
      ,Y["prototype"]["boot"]=function(){
        var js=BT;
        this['E_']=this["balanceValueNode"]["getComponent"]("NumberLabelControllerLite"),this['L_']=this["winValueNode"]["getComponent"]("NumberLabelControllerLite"),this['P_']=this["rolloverPrizeValueNode"]["getComponent"]("NumberLabelControllerLite"),this['R_']=this["rolloverOnGoingValueNode"]["getComponent"]("NumberLabelControllerLite");
        var p=this["betOptionsButton"];
        p["normalSprite"]=this['G_'],p["pressedSprite"]=this['T_'],p["hoverSprite"]=this['G_'],p["disabledSprite"]=this['T_'],this['A_']=S["uiAppearanceHelper"]['v']("setting.color_button_transition_a.normal"),this['E_']["skip"](0x0),this['L_']["skip"](0x0),this['P_']["skip"](0x0),this['R_']["skip"](0x0);
      }
      ,Y["prototype"]["changeWalletIconColor"]=function(p){
        var jw=BT;
        this["walletNavigateIcon"]["forEach"](function(N){
          var jQ=jw;
          N["opacity"]=p?S["uiAppearanceHelper"]['v']("setting.white_button_transition_a.pressed")['a']:S["uiAppearanceHelper"]['v']("setting.white_button_transition_a.normal")['a'];
        }
        );
      }
      ,Y["prototype"]["showBackground"]=function(p,N){
        var jS=BT;
        if("MBRnb"!=="KkECq"){
          void 0x0===N&&(N=0xe1);
          var y=this["background"];
          y["active"]=p,y["opacity"]=N;
        }
        else{
          this["node"]["opacity"]=0x0,this["node"]["active"]=!0x1,this["node"]["stopAllActions"](),this["totalWinTitleNode"]["stopAllActions"](),this["totalWinTitleNode"]["opacity"]=0x0,this["totalWinNumberDisplayHolder"]["stopAllActions"](),this["totalWinNumberDisplayHolder"]["opacity"]=0x0,this["backgroundTint"]["stopAllActions"](),this["backgroundTint"]["opacity"]=0x0,this["collectButtonNode"]["opacity"]=0x0,this["collectButtonNode"]["stopAllActions"]();
        }
      }
      ,Y["prototype"]["setOpenWalletMenuCallback"]=function(p){
        var jf=BT;
        if("xEECF"!=="xEECF"){
          this['Sp']["emit"]("SlotMenu.SetBetSizeList",G),this['Lp']=V,this["preCalculateCombination"]();
        }
        else{
          this['D_']=p;
        }
      }
      ,Y["prototype"]["setOpenUserProfileMenuCallback"]=function(p){
        var jn=BT;
        if("vTzCO"!=="vTzCO"){
          this['E_']=this["balanceValueNode"]["getComponent"]("NumberLabelControllerLite"),this['L_']=this["winValueNode"]["getComponent"]("NumberLabelControllerLite"),this['P_']=this["rolloverPrizeValueNode"]["getComponent"]("NumberLabelControllerLite"),this['R_']=this["rolloverOnGoingValueNode"]["getComponent"]("NumberLabelControllerLite");
          var N=this["betOptionsButton"];
          N["normalSprite"]=this['G_'],N["pressedSprite"]=this['T_'],N["hoverSprite"]=this['G_'],N["disabledSprite"]=this['T_'],this['A_']=K["uiAppearanceHelper"]['v']("setting.color_button_transition_a.normal"),this['E_']["skip"](0x0),this['L_']["skip"](0x0),this['P_']["skip"](0x0),this['R_']["skip"](0x0);
        }
        else{
          this['U_']=p;
        }
      }
      ,Y["prototype"]["setWalletButtonLock"]=function(p){
        var jI=BT;
        void 0x0===p&&(p=!0x1),this["lockWalletButton"]=p;
      }
      ,Y["prototype"]["interactableWalletButton"]=function(p){
        var jR=BT;
        if(this["walletButton"]["interactable"]=p,p?(this["walletButton"]["node"]['on'](cc["Node"]["EventType"]["MOUSE_ENTER"],this['k_'],this),this["walletButton"]["node"]['on'](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['j_'],this)):(this['j_'](),this["walletButton"]["node"]["off"](cc["Node"]["EventType"]["MOUSE_ENTER"],this['k_'],this),this["walletButton"]["node"]["off"](cc["Node"]["EventType"]["MOUSE_LEAVE"],this['j_'],this)),void 0x0===this['A_'])throw Error("SettingInfoFooter :: interactableWalletButton : Please call boot() to setup default label color first!");
        this["balanceValueNode"]["color"]=this['A_'];
      }
      ,Y["prototype"]['k_']=function(){
        var jZ=BT;
        if("dtTYK"!=="qzocG"){
          this["leftSlotNodeHover"]["opacity"]=0x33;
        }
        else{
          return!G["includes"](V);
        }
      }
      ,Y["prototype"]['j_']=function(){
        var jH=BT;
        this["leftSlotNodeHover"]["opacity"]=0x0;
      }
      ,Y["prototype"]["changeWalletButtonColor"]=function(p){
        var jG=BT;
        this["walletNavigateIcon"]["forEach"](function(N){
          var jO=jG;
          if("KrciA"==="wtWCH"){
            this['Gl']=G;
            var y=V["convertToWorldSpaceAR"](cc['v2']());
            this['Tl']=this["node"]["convertToNodeSpaceAR"](y);
          }
          else{
            N["opacity"]=p?S["uiAppearanceHelper"]['v']("setting.white_button_transition_a.pressed")['a']:S["uiAppearanceHelper"]['v']("setting.white_button_transition_a.normal")['a'];
          }
        }
        );
      }
      ,Y["prototype"]["showBalanceNode"]=function(p){
        var jC=BT;
        if("mIihk"!=="iFGvK"){
          this["balanceNode"]["active"]=p;
        }
        else{
          this[X['mh']]=0x0,this[w['bh']]=0x0,this[Q['Ch']]=0x0,this[S['Sh']]["length"]=0x0,this[O['Oh']]=null,w&&(this[I['ph']]["length"]=0x0,this[R['yh']]["length"]=0x0);
        }
      }
      ,Y["prototype"]["showFreeGamesNode"]=function(p){
        var jY=BT;
        this["freeGamesNode"]["active"]=p;
      }
      ,Y["prototype"]["activateWalletNotify"]=function(p){
        var jp=BT;
        this["walletNotify"]=p,this["walletNotificationIcon"]["active"]=p,I["getGameContext"]()["emit"]("SlotMenu.setWalletReminder",p),this['N_']();
      }
      ,Y["prototype"]["openWalletMenu"]=function(){
        var jN=BT;
        if("MaBzY"==="MaBzY"){
          this['D_']&&this['D_']();
        }
        else{
          V["updateBalance"](),X["delayCallback"](0.5)(A);
        }
      }
      ,Y["prototype"]["openUserProfileMenu"]=function(){
        var jy=BT;
        if("NdULB"!=="FsxOt"){
          this['U_']&&this['U_'](),this['j_']();
        }
        else{
          var p=null!==G&&V["apply"](this,arguments)||this;
          return p["activeNumberDisplayNode"]=void 0x0,p["inactiveNumberDisplayNode"]=void 0x0,p["inactiveFSNumberDisplayNode"]=void 0x0,p['Jd']=void 0x0,p['Qd']=void 0x0,p['Zd']=void 0x0,p;
        }
      }
      ,Y["prototype"]["changeHolder"]=function(p){
        var jd=BT;
        if("UCCZd"!=="UCCZd"){
          var y=V["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["colorKey"]);
          X["color"]=new cc["Color"](y['r'],y['g'],y['b']),A["opacity"]=y["getA"]();
        }
        else{
          this['x_']||(this['x_']=p);
          var N=this["node"];
          N["removeFromParent"](!0x1),p["addChild"](N),this['W_'](!0x1),this['F_'](!0x1);
        }
      }
      ,Y["prototype"]["returnHolder"]=function(){
        var jt=BT;
        if(!this['x_'])throw Error("SettingInfoFooter :: returnHolder : Do not have parent to return");
        var p=this["node"];
        p["removeFromParent"](!0x1),this['x_']["addChild"](p),this['W_'](this['l_']),this['F_'](this['f_']);
      }
      ,Y["prototype"]["setPGIconsInteractableColor"]=function(p){
        var jx=BT;
        if("rEgZE"==="OWDSp"){
          var d=A["call"](this,Q(M({
          }
          ,d),w))||this;
          return d["changeSpeedDuration"]=0x0,d["changeSpeedTimer"]=0x0,d["previousMaxSpeed"]=0x0,d["accumulatedTime"]=0x0,d["previousY"]=0x0,d["endY"]=0x0,d["decelerateDistance"]=0x0,d["decelerateDuration"]=0x0,d["halfDeceleration"]=0x0,d["notified"]=!0x1,d["bindedIdleUpdate"]=void 0x0,d["bindedRunUpdate"]=void 0x0,d["bindedIdleUpdate"]=d["idleUpdate"]["bind"](d),d["bindedRunUpdate"]=d["runUpdate"]["bind"](d),d;
        }
        else{
          var N=this["pgIcon"]["getComponent"](cc["Animation"]),y=this["pgIcon"]["getComponent"](cc["Sprite"]);
          p?N["play"]():(N["setCurrentTime"](0x0),N["stop"](),y["spriteFrame"]=this["pgIconOffSpriteFrame"]);
        }
      }
      ,Y["prototype"]['W_']=function(p){
        var jq=BT;
        this["missonBarNode"]["active"]=p,this["rightSpecialInfoHolderNode"]["active"]=p,this["rightSpecialInfoTextHolder"]["active"]=p,this["bonusWalletPrizeNode"]["active"]=p;
      }
      ,Y["prototype"]['F_']=function(p){
        var jW=BT;
        if("cmFYt"==="cmFYt"){
          this["leftGradientBg"]["active"]=p,this["leftSpecialInfoLabel"]["node"]["active"]=p;
        }
        else{
          this['mS']["setOnReelReachesBouncePointCallback"](K);
        }
      }
      ,Y["prototype"]["showCustomInfoFooter"]=function(p){
        var jh=BT;
        if(this["missonBarNode"]&&this["rightSpecialInfoHolderNode"]&&this["leftGradientBg"]&&this["leftSpecialInfoLabel"])switch(p){
          case M["FREE_GAME"]:this['W_'](!0x1),this['l_']=!0x1,this['F_'](!0x0),this['f_']=!0x0;
          break;
          case M["BONUS"]:this['W_'](!0x0),this['l_']=!0x0,this['F_'](!0x1),this['f_']=!0x1,this["progressBarNode"]["color"]=this["progressBarShine"]["color"]=this["bonusWalletIcon"]["color"]=this["rightSpecialInfoTickAnimation"]["node"]["color"]=this["rightSpecialInfoTickCircleOutline"]["color"]=this['A_'],this["leftSpecialInfoTickAnimation"]["stop"](),this["leftSpecialInfoTickAnimation"]["setCurrentTime"](0x0),this["leftSpecialInfoTickAnimation"]["node"]["getComponent"](cc["Sprite"])["fillRange"]=0x0;
          break;
          default:this['W_'](!0x1),this['l_']=!0x1,this['F_'](!0x1),this['f_']=!0x1,this["leftSpecialInfoTickAnimation"]["stop"](),this["leftSpecialInfoTickAnimation"]["setCurrentTime"](0x0),this["leftSpecialInfoTickAnimation"]["node"]["getComponent"](cc["Sprite"])["fillRange"]=0x0;
        }
      }
      ,Y["prototype"]["hideCustomInfoFooter"]=function(p){
        var jF=BT;
        switch(p){
          case M["BONUS"]:this['W_'](!0x1);
          break;
          case M["FREE_GAME"]:this['F_'](!0x1);
          break;
          default:this['W_'](!0x1),this['F_'](!0x1);
        }
        this["winHolderNode"]["active"]=!0x0;
        var N=this['V_'];
        this['V_']=void 0x0,N&&N();
        var y=this['z_'];
        this['z_']=void 0x0,y&&y(),this["midSlotNode"]&&(cc["Tween"]["stopAllByTarget"](this["midSlotNode"]),this["midSlotNode"]["scale"]=cc['v3'](0x1,0x1,0x1));
      }
      ,Y["prototype"]["isCustomInfoFooter"]=function(){
        return this['u_'];
      }
      ,Y["prototype"]["updateBalance"]=function(p,N,y){
        var jb=BT;
        if("WUJYu"!=="yQNaU"){
          var d=this['E_'];
          if(void 0x0===d)throw Error("SettingInfoFooter :: updateBalance : Please call boot() to setup balance label controller first!");
          p=this["currentBalance"]?this["currentBalance"]:this["currentBalance"]=Q["isNumeric"](N)?N:0x0,Q["isNumeric"](N)?this["targetBalance"]=N:N=this["targetBalance"],N<=p&&(y=!0x1),y?d["play"](p,N):d["skip"](N),this["currentBalance"]=this["targetBalance"],this['S_']();
        }
        else{
          G&&V();
        }
      }
      ,Object["defineProperty"](Y["prototype"],"currentWinAmount",{
        'get':function(){
          return this['v_'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Y["prototype"]["updateWinAmount"]=function(p,N){
        var jJ=BT;
        var y=this['L_'];
        if(void 0x0===y)throw Error("SettingInfoFooter :: updateWinAmount : Please call boot() to setup win label controller first!");
        var d=this['v_'],x=this["winValueNode"];
        Q["isNumeric"](p)?this["winBalance"]=p:p=this["winBalance"];
        var q=p>0x0,W=p>d;
        var F={
        }
        ;
        F["scale"]=1.1;
        var b={
        }
        ;
        b["easing"]="sineOut";
        var J={
        }
        ;
        J["scale"]=0x1;
        this['q_'](q,N),q&&(N&&W?(y["play"](d,p),cc["Tween"]["stopAllByTarget"](x),x["scale"]=cc['v3'](0.5,0.5,0x1),cc["tween"](x)['to'](0.2,F,b)['to'](0.1,J)["start"]()):y["skip"](p)),this['v_']=this["winBalance"];
      }
      ,Y["prototype"]["setRolloverSymbol"]=function(p){
        var jc=BT;
        if("KGwUJ"!=="tLfjY"){
          this['R_']&&this['R_']["setSymbol"](p);
        }
        else{
          var N=this,y=this["slotHelper"],d=function(){
            var je=jc;
            y["instantStopScroll"](),N["reloadData"]();
          }
          ;
          if(y["getSlotState"]()===Q["SlotState"]["START"]){
            var x=(O["now"]()-this["startScrollingTime"])/0x3e8,q=d["DEFAULT_FAST_STOP_DELAY"]-x;
            this["isTurboNormalSpin"]&&(q=I["DEFAULT_TURBO_STOP_DELAY"]-x),q>0x0?R["delayCallback"](q)(d):d();
          }
          else y["getSlotState"]()===S["SlotState"]["STOP"]&&d();
        }
      }
      ,Y["prototype"]["setRolloverBaseUnit"]=function(p){
        var jE=BT;
        this['R_']&&this['R_']["setBaseUnit"](p);
      }
      ,Y["prototype"]["setRightSpecialInfoText"]=function(p){
        var jU=BT;
        void 0x0===p&&(p=''),this["totalRolloverValueLabel"]&&(this["totalRolloverValueLabel"]["string"]=p);
      }
      ,Y["prototype"]["setleftSpecialInfoLabel"]=function(p){
        var jz=BT;
        void 0x0===p&&(p=''),this["leftSpecialInfoLabel"]&&(this["leftSpecialInfoLabel"]["string"]=p);
      }
      ,Y["prototype"]["setFreeGameTick"]=function(p){
        var jB=BT;
        if("cPXJy"==="ZUbie"){
          var F=this['_a'];
          if(F["length"]>0x0){
            var b=F[F["length"]-0x1];
            this['Oi'](b),F["pop"]();
          }
        }
        else{
          var N=this,y=this["leftSpecialInfoTickHodler"]["active"];
          var d={
          }
          ;
          d["scale"]=0.8;
          var x={
          }
          ;
          x["scale"]=1.1;
          var q={
          }
          ;
          q["scale"]=0x1;
          var W={
          }
          ;
          W["easing"]="cubicOut";
          this["leftSpecialInfoTickHodler"]["active"]=p,!y&&p&&(this["leftSpecialInfoTickAnimation"]["node"]["getComponent"](cc["Sprite"])["fillRange"]=0x0,this["leftSpecialInfoTickAnimation"]["stop"](),this["leftSpecialInfoTickAnimation"]["setCurrentTime"](0x0),cc["Tween"]["stopAllByTarget"](this["leftSpecialInfoTickCircleOutline"]),cc["tween"](this["leftSpecialInfoTickCircleOutline"])["set"](d)['to'](0.1,x)["call"](function(){
            var jj=jB;
            N["leftSpecialInfoTickAnimation"]["play"]();
          }
          )['to'](0.3,q,W)["start"]());
        }
      }
      ,Y["prototype"]["setBonusWalletIcon"]=function(p){
        var jk=BT;
        if("sYZWz"==="SMyjf"){
          var F=w["sub"](I);
          R["len"]=F["mag"](),Z>0x0&&(H+=G["len"]),(F['x']||F['y'])&&F["normalizeSelf"](),O['dx']=F['x'],C['dy']=F['y'],Y=p,N=y[d+0x1];
        }
        else{
          var N=this,y=this["rightSpecialInfoTickHodler"]["active"];
          var d={
          }
          ;
          d["scale"]=0.8;
          var x={
          }
          ;
          x["scale"]=1.1;
          var q={
          }
          ;
          q["scale"]=0x1;
          var W={
          }
          ;
          W["easing"]="cubicOut";
          this["rightSpecialInfoTickHodler"]["active"]=p,this["bonusWalletIcon"]["active"]=!p,!y&&p&&(this["rightSpecialInfoTickAnimation"]["node"]["getComponent"](cc["Sprite"])["fillRange"]=0x0,this["rightSpecialInfoTickAnimation"]["stop"](),this["rightSpecialInfoTickAnimation"]["setCurrentTime"](0x0),cc["Tween"]["stopAllByTarget"](this["rightSpecialInfoTickCircleOutline"]),cc["tween"](this["rightSpecialInfoTickCircleOutline"])["set"](d)['to'](0.1,x)["call"](function(){
            var jg=jk;
            N["rightSpecialInfoTickAnimation"]["play"]();
          }
          )['to'](0.3,q,W)["start"]());
        }
      }
      ,Y["prototype"]["setLeftSpecialInfoLayout"]=function(p){
        var jT=BT;
        this["leftSpecialInfoLayout"]["horizontalDirection"]=p?cc["Layout"]["HorizontalDirection"]["LEFT_TO_RIGHT"]:cc["Layout"]["HorizontalDirection"]["RIGHT_TO_LEFT"];
      }
      ,Y["prototype"]["updateLayout"]=function(p){
        var ju=BT;
        this["languageSensitiveLayoutList"]["forEach"](function(N){
          var jr=ju;
          return N["horizontalDirection"]=p?cc["Layout"]["HorizontalDirection"]["RIGHT_TO_LEFT"]:cc["Layout"]["HorizontalDirection"]["LEFT_TO_RIGHT"];
        }
        );
      }
      ,Y["prototype"]['q_']=function(N,x){
        var ja=BT;
        var q=this["midSlotElementHolder"],W=this["midSlotNodeBg"],F=this["midSlotNodeHover"],J=this["leftSlotNodeBg"],E=this["leftSlotNodeHover"],U=this["rightSlotNodeBg"],z=this["rightSlotNodeHover"],j=this["walletButton"]["node"],k=this["balanceValueHolder"],T=this["betOptionsButton"]["node"],P=this["betAmountHolder"],L=this["winButton"]["node"],v0=this["pgIconHolder"],v1=this["pgIconBgLeft"],v2=this["pgIconBgRight"],v3=this["missonBarNode"],v4=this["rightSpecialInfoHolder"],v5=this["leftGradientBg"],v6=this["leftSpecialInfoLabel"]?this["leftSpecialInfoLabel"]["node"]:void 0x0;
        cc["Tween"]["stopAllByTarget"](W),cc["Tween"]["stopAllByTarget"](F),cc["Tween"]["stopAllByTarget"](J),cc["Tween"]["stopAllByTarget"](E),cc["Tween"]["stopAllByTarget"](U),cc["Tween"]["stopAllByTarget"](z),cc["Tween"]["stopAllByTarget"](j),cc["Tween"]["stopAllByTarget"](k),cc["Tween"]["stopAllByTarget"](T),cc["Tween"]["stopAllByTarget"](P),cc["Tween"]["stopAllByTarget"](L),cc["Tween"]["stopAllByTarget"](v1),cc["Tween"]["stopAllByTarget"](v2),v3&&cc["Tween"]["stopAllByTarget"](v3),v4&&cc["Tween"]["stopAllByTarget"](v4),v5&&cc["Tween"]["stopAllByTarget"](v5),v6&&cc["Tween"]["stopAllByTarget"](v6),v0["active"]=!N,q["active"]=N,W["active"]=N;
        var v7=this['K_'](N),v8=x?v7["duration"]:0x0,v9=cc["tween"]()['to'](v8,{
          'width':v7["midBg"]}
        ,{
          'easing':v7["easing"]}
        ),vv=cc["tween"]()['to'](v8,{
          'width':v7["midBg"]+0x14}
        ,{
          'easing':v7["easing"]}
        ),vK=cc["tween"]()['to'](v8,{
          'width':v7["midButton"]}
        ,{
          'easing':v7["easing"]}
        ),vD=cc["tween"]()['to'](v8,{
          'width':v7["pgSideBg"]}
        ,{
          'easing':v7["easing"]}
        ),vm=cc["tween"]()['to'](v8,{
          'width':v7["sideBg"]}
        ,{
          'easing':v7["easing"]}
        ),vl=cc["tween"]()['to'](v8,{
          'width':v7["sideBg"]+0x17}
        ,{
          'easing':v7["easing"]}
        ),vV=cc["tween"]()['to'](v8,{
          'width':v7["sideButton"]}
        ,{
          'easing':v7["easing"]}
        ),vX=cc["tween"]()['to'](v8,{
          'width':v7["sideLabel"]}
        ,{
          'easing':v7["easing"]}
        );
        v9["clone"](W)["start"](),vv["clone"](F)["start"](),vK["clone"](L)["start"](),vD["clone"](v1)["start"](),vD["clone"](v2)["start"](),vm["clone"](J)["start"](),vl["clone"](E)["start"](),vm["clone"](v3)["start"](),vm["clone"](v5)["start"](),vV["clone"](j)["start"](),vX["clone"](k)["start"](),vm["clone"](U)["start"](),vl["clone"](z)["start"](),vV["clone"](T)["start"](),vX["clone"](P)["start"]();
      }
      ,Y["prototype"]['K_']=function(p){
        var jP=BT;
        var N={
        }
        ;
        N["midBg"]=371.2;
        N["midButton"]=0x14a;
        N["pgSideBg"]=147.2;
        N["sideBg"]=371.2;
        N["sideButton"]=0x14a;
        N["sideLabel"]=0xf0;
        N["duration"]=0.75;
        N["easing"]="cubicOut";
        var y={
        }
        ;
        y["midBg"]=230.4;
        y["midButton"]=0xc8;
        y["pgSideBg"]=76.8;
        y["sideBg"]=441.6;
        y["sideButton"]=0x18c;
        y["sideLabel"]=0x127;
        y["duration"]=0x4;
        y["easing"]="sineOut";
        var d={
        }
        ;
        d["show"]=N;
        d["hide"]=y;
        return this['__']||(this['__']=d),p?this['__']["show"]:this['__']["hide"];
      }
      ,Y["prototype"]["onAudioStateUpdate"]=function(p){
        var ji=BT;
        var N=this;
        this["muteIcon"]["forEach"](function(y){
          var jL=ji;
          y["active"]=!p&&N['b_'];
        }
        ),this['N_']();
      }
      ,Object["defineProperty"](Y["prototype"],"previousBetAmount",{
        'get':function(){
          var k0=BT;
          if("ebvRe"==="TfHiP"){
            this["dataSource"]=K;
          }
          else{
            return this['y_'];
          }
        }
        ,'set':function(p){
          this['y_']=p;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Y["prototype"]["updateRollOverBalance"]=function(p,N){
        var k1=BT;
        var y=this['P_'],d=p<=N||!N?p:N;
        this["rolloverPrizeBalance"]=Q["isNumeric"](d)?d:0x0,y&&y["skip"](this["rolloverPrizeBalance"]),this["previousRolloverPrizeBalance"]=this["rolloverPrizeBalance"];
      }
      ,Y["prototype"]["updateOnGoingRollOverBalance"]=function(p){
        var k2=BT;
        var N=this['R_'];
        this["rolloverOnGoingBalance"]=Q["isNumeric"](p)?p:0x0,N&&N["skip"](p),this["previousRolloverOnGoingBalance"]=this["rolloverOnGoingBalance"];
      }
      ,Y["prototype"]["updateRolloverProgressBar"]=function(p,N){
        var k3=BT;
        var y=this,d=p>N?N:p,x=d/N,q=this["barProgress"];
        this["barProgress"]=x;
        var W=function(J){
          var k4=k3;
          if("XisKo"!=="XisKo"){
            return this['AM']["size"]()>0x0?this['AM']["get"]()["getComponent"]("WildItemController"):cc["instantiate"](this["wildSymbolPrefab"])["getComponent"]("WildItemController");
          }
          else{
            var E=x>0x0?0x36:0x0;
            cc["Tween"]["stopAllByTarget"](y["progressBarNode"]),y["progressBarNode"]['x']=E,Q["deferCallback"](!0x0)(function(){
              var k5=k4;
              if("PrXNZ"!=="UfpoZ"){
                J&&J();
              }
              else{
                return!!K["includes"](!0x0);
              }
            }
            );
          }
        }
        ,F=function(J){
          var k6=k3;
          if("LmpJI"==="LmpJI"){
            var E={
            }
            ;
            E['x']=0x320*x+0x36;
            var U={
            }
            ;
            U["easing"]="sineOut";
            cc["Tween"]["stopAllByTarget"](y["progressBarNode"]),cc["tween"](y["progressBarNode"])['to'](0.5,E,U)["call"](function(){
              J&&J();
            }
            )["start"]();
          }
          else{
            var z=this["slotItems"]["shift"]();
            z["node"]["parent"]=void 0x0,this["topIndex"]-=z["symbolRow"],this["releaseItem"](this,z);
          }
        }
        ,b=function(){
          var k7=k3;
          if("tftFZ"!=="tftFZ"){
            K.prototype.destroy.call(this),this["spinButtonController"]=void 0x0,this["slotController"]=void 0x0;
          }
          else{
            q!==y["barProgress"]&&(y['Y_'](),y["setBonusWalletIcon"](d===N));
          }
        }
        ;
        q!==this["barProgress"]&&x>=0x0&&(this['J_'](),this["barProgress"]>q?Q["sequenceCallback"](function(J){
          0x0===q?W(J):J&&J();
        }
        ,Q["delayCallback"](0.05),function(J){
          var k8=k3;
          y["barProgress"]>=0.0003&&(y["progressBarCircleMask"]["enabled"]=!0x1),J&&J();
        }
        ,F)(b):Q["sequenceCallback"](F,function(J){
          var k9=k3;
          if("xHQkT"!=="NyQDF"){
            y["barProgress"]<0.0003&&(y["progressBarCircleMask"]["enabled"]=!0x0),J&&J();
          }
          else{
            return G["visible"]=V;
          }
        }
        ,Q["delayCallback"](0.05),function(J){
          var kv=k3;
          0x0===y["barProgress"]?W(J):J&&J();
        }
        )(b));
      }
      ,Y["prototype"]['Y_']=function(){
        var kK=BT;
        var p={
        }
        ;
        p['x']=0x2ee;
        var N={
        }
        ;
        N['x']=-0x96;
        var y={
        }
        ;
        y["easing"]="sineOut";
        cc["Tween"]["stopAllByTarget"](this["progressBarShine"]),cc["tween"](this["progressBarShine"])["set"](p)['to'](0.7,N,y)["delay"](1.5)["union"]()["repeatForever"]()["start"]();
      }
      ,Y["prototype"]['J_']=function(){
        var kD=BT;
        cc["Tween"]["stopAllByTarget"](this["progressBarShine"]),this["progressBarShine"]["setPosition"](0x2ee,0x0);
      }
      ,Y["prototype"]["setUserProfileSpriteFrameList"]=function(p,N){
        this['p_']=p,this['b_']=N,this['Q_'](p,N);
      }
      ,Y["prototype"]['Q_']=function(p,N){
        var km=BT;
        0x0!==p?(this["userProfitSpriteFrame"][w["DEFAULT"]]=this["userProfitSpriteFrame"][w["SOUND_ON"]]=this["userProfitMenuOnAudioSpriteFrame"],this["userProfitSpriteFrame"][w["SOUND_OFF"]]=N?this["userProfitMenuOffAudioSpriteFrame"]:this["userProfitMenuOnAudioSpriteFrame"],this["userProfitDisableSpriteFrame"][w["DEFAULT"]]=this["userProfitDisableSpriteFrame"][w["SOUND_ON"]]=this["userProfitMenuOnAudioDisableSpriteFrame"],this["userProfitDisableSpriteFrame"][w["SOUND_OFF"]]=N?this["userProfitMenuOffAudioDisableSpriteFrame"]:this["userProfitMenuOnAudioDisableSpriteFrame"]):(this["userProfitSpriteFrame"][w["DEFAULT"]]=this["userProfitSpriteFrame"][w["SOUND_ON"]]=this["userProfitSingleIconOnAudioSpriteFrame"],this["userProfitSpriteFrame"][w["SOUND_OFF"]]=N?this["userProfitSingleIconOffAudioSpriteFrame"]:this["userProfitSingleIconOnAudioSpriteFrame"],this["userProfitDisableSpriteFrame"][w["DEFAULT"]]=this["userProfitDisableSpriteFrame"][w["SOUND_ON"]]=this["userProfitSingleIconOnAudioDisableSpriteFrame"],this["userProfitDisableSpriteFrame"][w["SOUND_OFF"]]=N?this["userProfitSingleIconOffAudioDisableSpriteFrame"]:this["userProfitSingleIconOnAudioDisableSpriteFrame"]),this["userProfitSpriteFrame"][w["OFFER_SOUND_ON"]]=this["userProfitMenuOnAudioSpriteFrame"],this["userProfitSpriteFrame"][w["OFFER_SOUND_OFF"]]=N?this["userProfitMenuOffAudioSpriteFrame"]:this["userProfitMenuOnAudioSpriteFrame"],this["userProfitDisableSpriteFrame"][w["OFFER_SOUND_ON"]]=this["userProfitMenuOnAudioDisableSpriteFrame"],this["userProfitDisableSpriteFrame"][w["OFFER_SOUND_OFF"]]=this["userProfitMenuOffAudioDisableSpriteFrame"],N&&(this["freeGameSpriteFrame"][w["OFFER_SOUND_OFF"]]=this["freeGameSpriteFrame"][w["SOUND_OFF"]]=this["freeGameSpriteFrame"][w["DEFAULT"]],this["freeGameDisableSpriteFrame"][w["OFFER_SOUND_OFF"]]=this["freeGameDisableSpriteFrame"][w["SOUND_OFF"]]=this["freeGameDisableSpriteFrame"][w["DEFAULT"]],this["bonusGameSpriteFrame"][w["OFFER_SOUND_OFF"]]=this["bonusGameSpriteFrame"][w["SOUND_OFF"]]=this["bonusGameSpriteFrame"][w["DEFAULT"]],this["bonusGameDisableSpriteFrame"][w["OFFER_SOUND_OFF"]]=this["bonusGameDisableSpriteFrame"][w["SOUND_OFF"]]=this["bonusGameDisableSpriteFrame"][w["DEFAULT"]]);
      }
      ,__decorate([G(cc["Node"])],Y["prototype"],"background",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"balanceNode",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"balanceValueHolder",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"balanceValueNode",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"leftSlotNode",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"leftSlotNodeBg",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"leftSlotNodeHover",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"midSlotNode",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"midSlotNodeBg",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"midSlotNodeHover",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"rightSlotNode",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"rightSlotNodeBg",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"rightSlotNodeHover",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"winValueNode",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"winHolderNode",void 0x0),__decorate([G(cc["Sprite"])],Y["prototype"],"winCashIconNode",void 0x0),__decorate([G(cc["Mask"])],Y["prototype"],"winCashIconMask",void 0x0),__decorate([G(cc["Button"])],Y["prototype"],"winButton",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"midSlotElementHolder",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"pgIconHolder",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"pgIconBgLeft",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"pgIconBgRight",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"pgIconBgMid",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"pgIcon",void 0x0),__decorate([G(cc["SpriteFrame"])],Y["prototype"],"pgIconOnSpriteFrame",void 0x0),__decorate([G(cc["SpriteFrame"])],Y["prototype"],"pgIconOffSpriteFrame",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"freeGamesNode",void 0x0),__decorate([G(cc["Sprite"])],Y["prototype"],"specialIcon",void 0x0),__decorate([G(cc["Label"])],Y["prototype"],"freeSpinValue",void 0x0),__decorate([G(cc["Button"])],Y["prototype"],"walletButton",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"walletButtonSensor",void 0x0),__decorate([G([cc["Node"]])],Y["prototype"],"walletNavigateIcon",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"walletNotificationIcon",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"menuIcon",void 0x0),__decorate([G([cc["Node"]])],Y["prototype"],"muteIcon",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"betAmountHolder",void 0x0),__decorate([G(cc["Label"])],Y["prototype"],"betAmountLabel",void 0x0),__decorate([G(cc["Button"])],Y["prototype"],"betOptionsButton",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"betOptionsIcon",void 0x0),__decorate([G([cc["Node"]])],Y["prototype"],"walletIconNode",void 0x0),__decorate([G([cc["Sprite"]])],Y["prototype"],"walletIconSprite",void 0x0),__decorate([G(cc["SpriteFrame"])],Y["prototype"],"userProfitMenuOnAudioSpriteFrame",void 0x0),__decorate([G(cc["SpriteFrame"])],Y["prototype"],"userProfitMenuOffAudioSpriteFrame",void 0x0),__decorate([G(cc["SpriteFrame"])],Y["prototype"],"userProfitSingleIconOnAudioSpriteFrame",void 0x0),__decorate([G(cc["SpriteFrame"])],Y["prototype"],"userProfitSingleIconOffAudioSpriteFrame",void 0x0),__decorate([G(cc["SpriteFrame"])],Y["prototype"],"userProfitMenuOnAudioDisableSpriteFrame",void 0x0),__decorate([G(cc["SpriteFrame"])],Y["prototype"],"userProfitMenuOffAudioDisableSpriteFrame",void 0x0),__decorate([G(cc["SpriteFrame"])],Y["prototype"],"userProfitSingleIconOnAudioDisableSpriteFrame",void 0x0),__decorate([G(cc["SpriteFrame"])],Y["prototype"],"userProfitSingleIconOffAudioDisableSpriteFrame",void 0x0),__decorate([G([cc["SpriteFrame"]])],Y["prototype"],"freeGameSpriteFrame",void 0x0),__decorate([G([cc["SpriteFrame"]])],Y["prototype"],"freeGameDisableSpriteFrame",void 0x0),__decorate([G([cc["SpriteFrame"]])],Y["prototype"],"bonusGameSpriteFrame",void 0x0),__decorate([G([cc["SpriteFrame"]])],Y["prototype"],"bonusGameDisableSpriteFrame",void 0x0),__decorate([G([cc["SpriteFrame"]])],Y["prototype"],"rewardFooterTypeSFList",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"maxBetButtonHolder",void 0x0),__decorate([G([cc["Layout"]])],Y["prototype"],"languageSensitiveLayoutList",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"rightSpecialInfoHolderNode",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"leftGradientBg",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"leftSpecialInfoHolderNode",void 0x0),__decorate([G(cc["RichText"])],Y["prototype"],"leftSpecialInfoLabel",void 0x0),__decorate([G(cc["Layout"])],Y["prototype"],"leftSpecialInfoLayout",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"leftSpecialInfoTickHodler",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"leftSpecialInfoTickCircleOutline",void 0x0),__decorate([G(cc["Animation"])],Y["prototype"],"leftSpecialInfoTickAnimation",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"missonBarNode",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"bonusWalletPrizeNode",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"bonusWalletIcon",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"rolloverPrizeValueNode",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"rolloverOnGoingValueNode",void 0x0),__decorate([G(cc["Label"])],Y["prototype"],"totalRolloverValueLabel",void 0x0),__decorate([G(cc["Mask"])],Y["prototype"],"progressBarCircleMask",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"progressBarNode",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"progressBarShine",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"rightSpecialInfoTickHodler",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"rightSpecialInfoTickCircleOutline",void 0x0),__decorate([G(cc["Animation"])],Y["prototype"],"rightSpecialInfoTickAnimation",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"rightSpecialInfoTextHolder",void 0x0),__decorate([H],Y);
    }
    (cc["Component"]);
    X["SettingInfoFooterController"]=O,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SettingInfoFooterController"]=module.exports;
}).call(this);
