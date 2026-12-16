// Restored from the original Cocos module factory: LoadingController
(function(){
var V=require;
var X=module;
var Q=exports;

  'use strict';
  var xq=lf;
  if(!cc["_RF"]["push"](X,"cf377Ra5DJLq7ygs6y+8YsO","LoadingController")){
    var Z={
    }
    ;
    Z["value"]=!0x0;
    Object["defineProperty"](Q,"__esModule",Z);
    var Y=require("./ResourceLoader"),x=require("./NoSoundAdapter"),q=require("./SettingMenuHelper"),W=require("./SpaceBarInterrupter"),F=require("./SkipHandler"),J=require("./GameAudioAdapter"),U=require("./AnalyticsHelper"),z=require("./BVFrameworkEnum"),j=require("./ErrorHandler"),k=require("./QuitGameWithEvent"),v0=require("./LaunchConfig"),v1=require("./GeneralAssetConfig"),v2=require("./AudioAssetConfig"),v3=require("./CustomAssetConfig"),v4=require("./SlotProperties"),v5=require("./SymbolImageHandler"),v6=require("./SpineConfigHandler"),v7=require("./AudioManager"),v8=require("./GBigWinController"),v9=require("./GSpinButtonController"),vv=require("./GTotalWinController"),vK=require("./MainSceneHolderHandler"),vD=require("./BonusIntroController"),vm=require("./SureWinController"),vl=require("./GDataSource"),vV=require("./DiscoBallController"),vX=require("./DragonAvatarController"),vA=require("./GSlotTransactionModel"),vo=require("./WildEffectController"),vM=require("./GConstants"),vs=require("./GeneralAudio"),vw=cc["_decorator"],vQ=vw["ccclass"],vS=vw["property"],vf=function(vn){
      var xh=xq;
      function vI(){
        var xW=m;
        var vZ=null!==vn&&vn["apply"](this,arguments)||this;
        return vZ["scaleHolder"]=[],vZ["backgroundControllerHolder"]=void 0x0,vZ["slotBackgroundControllerHolder"]=void 0x0,vZ["footerControllerHolder"]=void 0x0,vZ["bigWinControllerHolder"]=void 0x0,vZ["clickEffectHolder"]=void 0x0,vZ["freeSpinRemainingControllerHolder"]=void 0x0,vZ["infoboardControllerHolder"]=void 0x0,vZ["multiplierControllerHolder"]=void 0x0,vZ["multiplierNumberControllerHolder"]=void 0x0,vZ["payLineControllerHolder"]=void 0x0,vZ["payLineNumberControllerHolder"]=void 0x0,vZ["payoutEffectControllerHolder"]=void 0x0,vZ["settingMenuFooterHolder"]=void 0x0,vZ["settingMenuHolder"]=void 0x0,vZ["slotControllerHolder"]=void 0x0,vZ["symbolPayoutControllerHolder"]=void 0x0,vZ["symbolPayoutTintHolder"]=void 0x0,vZ["spinButtonControllerHolder"]=void 0x0,vZ["wildEffectControllerHolder"]=void 0x0,vZ["bonusIntroControllerHolder"]=void 0x0,vZ["sureWinControllerHolder"]=void 0x0,vZ["discoBallControllerHolder"]=void 0x0,vZ["dragonAvatarBackgroundHolder"]=void 0x0,vZ["dragonAvatarForegroundHolder"]=void 0x0,vZ["totalWinControllerHolder"]=void 0x0,vZ["slotTintControllerHolder"]=void 0x0,vZ["arcAnimationHolder"]=void 0x0,vZ['pu']=new Y["default"](),vZ['Be']={
        }
        ,vZ['bu']={
        }
        ,vZ['mu']=void 0x0,vZ['Su']=!0x1,vZ;
      }
      var vR={
      }
      ;
      vR["get"]=function(){
        return this['Be'];
      }
      ;
      vR["enumerable"]=!0x1;
      vR["configurable"]=!0x0;
      return __extends(vI,vn),Object["defineProperty"](vI["prototype"],"generalControllers",vR),Object["defineProperty"](vI["prototype"],"bonusControllers",{
        'get':function(){
          var xF=xh;
          if("FwEhI"!=="HddfY"){
            return this['bu'];
          }
          else{
            for(var vZ=0x0,vH=(v0=v1,v2);
            v3<v4&&this['Ga']();
            ){
              var vG;
              (vG=this['ka'](vU,vz))&&this['Oi'](vG),(vB=this['pi']["getItem"](this,vj))&&(vk["lv_type"],vg['x']=0x0,vT['y']=vH-vu["height"]*vr["anchorY"],va["listViewIndex"]=vP,vZ+=vi["height"],this["content"]["addChild"](vL),K0["push"](K1),vH=K2(K3),K4++);
            }
            var vO=this["content"]["originY"]-vH-this["view"]["height"];
            if(this["content"]["height"]=vS["abs"](vH),vZ<this["view"]["height"]&&vf>0x0){
              K5=K6-0x1;
              for(var vC=this["view"]["height"]-vZ,vY=0x0,vp=K7;
              K8>=0x0&&vY<vC;
              )(K9=this['pi']["getItem"](this,Kv))&&(KK["lv_type"],KD['x']=0x0,Km['y']=vp+Kl["height"]*(0x1-KV["anchorY"]),KX["listViewIndex"]=KA,vY+=Ko["height"],this["content"]["addChild"](KM),Ks["unshift"](Kw),vp=KQ(KS),Kf--);
              this["content"]["runAction"](cc["sequence"](cc["moveTo"](0.2,cc['v2'](0x0,vO)),cc["callFunc"](function(){
                var xb=xF;
                vZ["content"]['y']=vO,vH["content"]["oldY"]=vO,vG['ya']=!0x1,vO['ja']();
              }
              )));
            }
            else this['ya']=!0x1,this['ja']();
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),vI["prototype"]["setup"]=function(){
        var xJ=xh;
        if("UTsOm"==="UTsOm"){
          this['gu'](),this['yu'](),this['Cu'](),this["spinButtonControllerHolder"]["zIndex"]=z["EN_GAME_LAYER_Z_INDEX_HIGH"]+0x32,this["settingMenuHolder"]["zIndex"]=z["EN_GAME_LAYER_Z_INDEX_HIGH"]+0x32,this["bigWinControllerHolder"]["zIndex"]=z["EN_GAME_LAYER_Z_INDEX_HIGH"]+0x32,this["sureWinControllerHolder"]["zIndex"]=z["EN_GAME_LAYER_Z_INDEX_HIGH"]+0x32,this["settingMenuFooterHolder"]["zIndex"]=z["EN_GAME_LAYER_Z_INDEX_HIGH"]+0x32,this["totalWinControllerHolder"]["zIndex"]=z["EN_GAME_LAYER_Z_INDEX_HIGH"]+0x32;
        }
        else{
          j["onReelStopped"](vR);
        }
      }
      ,vI["prototype"]["loadGeneralBundle"]=function(vZ,vH){
        var xc=xh;
        if("vKhRB"==="vKhRB"){
          void 0x0===vH&&(vH=!0x1);
          var vG=[]["concat"](v1["generalAssetConfig"],v2["audioAssetConfig"],v3["customAssetConfig"]);
          this['Su']=vH,this['Mu'](vG,this['Iu']["bind"](this),this['Ou']["bind"](this),vZ);
        }
        else{
          this["defaultMenuLayerNode"]['y']=0x0,this["settingToast"]["opacity"]=0x0,this["featureBuyToast"]["opacity"]=0x0,this["featureBuyToast"]["active"]=!0x1,this["reminderBoard"]["active"]=!0x1,this["reminderBoard"]["opacity"]=0x1,this["blackTintBackground"]["active"]=!0x1,this["settingMenuUIBlock"]["active"]=!0x1,this["subControllerHolder"]["height"]=this['bp']=cc["view"]["getVisibleSize"]()["height"];
          var vO=j["default"]["subscribe"](this['yi']["bind"](this));
          this['mp']="function"==typeof vO?vO:void 0x0,this['Sp']=vR["getGameContext"]();
        }
      }
      ,vI["prototype"]['Mu']=function(vZ,vH,vG,vO){
        var xe=xh;
        shell["setProgressVisible"](!0x0),this['mu']=vO;
        var vC={
          'bundle':vZ,'progressCallback':vH,'retryHandling':this['Au']["bind"](this),'retryingCallback':this['wu']["bind"](this),'retryMessage':shell["I18n"]['t']("General.ResourceRetryMessage")}
        ;
        this['pu']["loadBundle"](vC)["then"](vG);
      }
      ,vI["prototype"]['gu']=function(){
        var xE=xh;
        var vZ='1'===v0["cs_Launch"]["noAudio"]?x["default"]:J["default"];
        q["settingMenuHelper"]["initAudio"](vZ);
      }
      ,vI["prototype"]['yu']=function(){
        var xU=xh;
        var vZ=v7["GeneralAudioPool"];
        Object["keys"](vZ)["forEach"](function(vH){
          var xz=xU;
          v2["audioAssetConfig"]["push"]({
            'name':vH,'type':Y["LoaderType"]["CUSTOM"],'loadFunc':function(vG,vO){
              var xB=xz;
              if("vHpNd"==="vHpNd"){
                v7["loadAudio"](vZ[vH],function(vC){
                  vC&&vO(vC),vG(void 0x0);
                }
                );
              }
              else{
                this["spinArrow"]["active"]=!X,this["spinHolder"]["active"]=!vm,this["autoSpinHolder"]["active"]=q,vv&&(this["spinHolder"]["stopAllActions"](),this["spinHolder"]["scale"]=0x1);
              }
            }
          }
          );
        }
        ),v2["audioAssetConfig"]["push"]({
          'name':"general_audio",'type':Y["LoaderType"]["CUSTOM"],'loadFunc':function(vH,vG){
            var xj=xU;
            v7["loadAudio"](v7["generalGameAudio"],function(vO){
              vO&&vG(vO),vH(void 0x0);
            }
            );
          }
        }
        );
      }
      ,vI["prototype"]['Cu']=function(){
        var xk=xh;
        var vZ={
        }
        ;
        vZ["setting_menu"]=q["settingMenuHelper"]["path"]+("prefab/setting_menu/setting_menu");
        vZ["setting_menu_auto_spin_button"]=q["settingMenuHelper"]["path"]+("prefab/others/spin_options_button");
        vZ["setting_menu_more_menu_button"]=q["settingMenuHelper"]["path"]+("prefab/others/more_menu_button");
        vZ["setting_menu_setting_button"]=q["settingMenuHelper"]["path"]+("prefab/others/sound_button");
        vZ["setting_menu_minus_bet_button"]=q["settingMenuHelper"]["path"]+("prefab/others/minus_bet_button");
        vZ["setting_menu_plus_bet_button"]=q["settingMenuHelper"]["path"]+("prefab/others/plus_bet_button");
        vZ["setting_menu_turbo_spin_button"]=q["settingMenuHelper"]["path"]+("prefab/others/turbo_spin_button");
        var vH=vZ;
        var vG={
        }
        ;
        vG["name"]="setting_menu_locale";
        vG["url"]=q["settingMenuHelper"]["path"]+("texture/hd/setting_menu_locale");
        vG["type"]=cc["SpriteAtlas"];
        vG["isLocalized"]=!0x0;
        v3["customAssetConfig"]["push"](vG),Object["keys"](vH)["forEach"](function(vO){
          var xg=xk;
          var vC={
          }
          ;
          vC["name"]=vO;
          vC["url"]=vH[vO];
          vC["type"]=cc["Prefab"];
          vC["isLocalized"]=!0x1;
          v3["customAssetConfig"]["push"](vC);
        }
        );
      }
      ,vI["prototype"]['Au']=function(vZ,vH,vG,vO){
        var xT=xh;
        var vC=shell["Error"],vY=shell["ClientError"],vp=new vC(vY["Domain"],vY["GameLoadResourceError"]),vN=vO>0x0?vO:void 0x0;
        U["sendLoadFailReport"](vN);
        var vy=this['Su']?j["ErrContext"]["Launch"]:j["ErrContext"]["Preload"];
        j["showError"](vp,vy,function(vd){
          var xu=xT;
          switch(vd){
            case j["ErrAction"]["Retry"]:vZ&&vZ();
            break;
            case j["ErrAction"]["Quit"]:k["quitGameWithEvent"]("Load resource fail")();
          }
        }
        );
      }
      ,vI["prototype"]['wu']=function(vZ){
        var xr=xh;
        var vH=vZ>0x0?vZ:void 0x0;
        U["sendLoadFailReport"](vH);
      }
      ,vI["prototype"]['Iu']=function(vZ,vH){
        var xa=xh;
        shell["setProgress"](vZ,vH);
      }
      ,vI["prototype"]['Ou']=function(vZ){
        var xP=xh;
        var vH,vG,vO=vZ["click_effect"],vC=vZ["spin_button_controller"],vY=vZ["slot_controller"],vp=vZ["payselect_effect_controller"],vN=vZ["background_controller"],vy=vZ["infoboard_controller"],vd=vZ["multiplier_controller"],vt=vZ["multiplier_number_controller"],vx=vZ["big_win_controller"],vq=vZ["slot_tint_controller"],vW=vZ["symbol_payout_controller"],vh=vZ["pay_line_controller"],vF=vZ["pay_line_number_controller"],vb=vZ["wild_effect_controller"],vJ=vZ["bonus_intro_controller"],vc=vZ["disco_ball_controller"],ve=vZ["dragon_avatar_controller"],vE=vZ["footer_controller"],vU=vZ["slot_background_controller"],vz=vZ["freespin_remaining_controller"],vB=vZ["total_win_controller"],vj=vZ["free_spin_text"],vk=vZ["total_win_text"],vg=vZ["infoboard_text"],vT=vZ["infoboard_win_text"],vu=vZ["big_win_text"],vr=vZ["avatar_bgF_atlas_avatar"],va=vZ["avatar_bgB_atlas_avatar"],vP=vZ["avatar_mg_atlas_avatar"],vi=vl["gameDataSource"]["transactionModel"]["stateTransitionTo"];
        this['Bu'](vZ),this['Hu'](vZ);
        var vL=this["slotControllerHolder"]['y'];
        this["payLineControllerHolder"]['y']=vL,this["payLineNumberControllerHolder"]['y']=vL,this["payoutEffectControllerHolder"]['y']=vL,this["symbolPayoutControllerHolder"]['y']=vL,this["slotTintControllerHolder"]['y']=vL,this["wildEffectControllerHolder"]['y']=vL,this["slotBackgroundControllerHolder"]['y']=vL;
        var K0=[this["slotControllerHolder"],this["payLineNumberControllerHolder"],this["payoutEffectControllerHolder"],this["symbolPayoutControllerHolder"],this["slotTintControllerHolder"],this["wildEffectControllerHolder"],this["slotBackgroundControllerHolder"]];
        var K1={
        }
        ;
        K1["DISMISS_TOTAL_WIN_DELAY"]=vl["gameDataSource"]["isGameReplaying"]?0x1:0x6;
        K1["TOTAL_WIN_ROLL_DURATION"]=vM["TOTAL_WIN_TIMING"]["TOTAL_WIN_ROLL_DURATION"];
        vK["mainSceneHolderHandler"]["setSlotHolder"](K0),vK["mainSceneHolderHandler"]["setPayLineHolder"](this["payLineControllerHolder"]),vH=cc["instantiate"](vN["result"]),this["backgroundControllerHolder"]["addChild"](vH),(vG=vH["getComponent"]("BackgroundController"))["init"](),this['Be']["backgroundController"]=vG,vH=cc["instantiate"](vU["result"]),this["slotBackgroundControllerHolder"]["addChild"](vH),(vG=vH["getComponent"]("SlotBackgroundController"))["init"](),this['Be']["slotBackgroundController"]=vG,vH=cc["instantiate"](vE["result"]),this["footerControllerHolder"]["addChild"](vH),(vG=vH["getComponent"]("FooterController"))["init"](),this['Be']["footerController"]=vG,vH=cc["instantiate"](vx["result"]),this["bigWinControllerHolder"]["addChild"](vH),(vG=vH["getComponent"](v8["default"]))["init"](),vG["setLocalizedSpriteFrame"](vu["result"]),vG["setSkipPlayHandler"](W["spaceBarInterrupter"],F["default"]),this['Be']["bigWinController"]=vG,vH=cc["instantiate"](vO["result"]),this["clickEffectHolder"]["addChild"](vH),vG=vH["getComponent"]("ClickEffectController"),this['Be']["clickEffectController"]=vG,vH=cc["instantiate"](vq["result"]),this["slotTintControllerHolder"]["addChild"](vH),(vG=vH["getComponent"]("SlotTintController"))["init"](),this['Be']["slotTintController"]=vG,vH=cc["instantiate"](vy["result"]),this["infoboardControllerHolder"]["addChild"](vH),(vG=vH["getComponent"]("InfoboardController"))["setLocalizedWinAndTotalWinSprites"](vT["result"]),vG["init"](),vG["setLocalizedSprites"](vg["result"]),this['Be']["infoboardController"]=vG,vH=cc["instantiate"](vd["result"]),this["multiplierControllerHolder"]["addChild"](vH),(vG=vH["getComponent"]("MultiplierController"))["init"](),vG["setInfobarEffectHolder"](this['Be']["infoboardController"]["getMultiplierHolder"]()),this['Be']["multiplierController"]=vG,vH=cc["instantiate"](vt["result"]),this["multiplierNumberControllerHolder"]["addChild"](vH),(vG=vH["getComponent"]("MultiplierNumberController"))["init"](),vG["setInfobarHolder"](this['Be']["infoboardController"]["getMultiplierHolder"]()),this['Be']["multiplierNumberController"]=vG,vH=cc["instantiate"](vY["result"]),this["slotControllerHolder"]["addChild"](vH),vG=vH["getComponent"]("SlotController"),this['Be']["slotController"]=vG,vG["setHorizontalHolder"](this["generalControllers"]["multiplierController"]["getMultiplierHolder"]()),vH=cc["instantiate"](vh["result"]),this["payLineControllerHolder"]["addChild"](vH),(vG=vH["getComponent"]("PayLineController"))["init"](),this['Be']["payLineController"]=vG,vH=cc["instantiate"](vF["result"]),this["payLineNumberControllerHolder"]["addChild"](vH),(vG=vH["getComponent"]("PayLineNumberController"))["init"](vi===vA["SpinType"]["FREESPIN"]),this['Be']["payLineNumberController"]=vG,vH=cc["instantiate"](vJ["result"]),this["bonusIntroControllerHolder"]["addChild"](vH),(vG=vH["getComponent"](vD["default"]))["setBonusIntroArcAnimationHolder"](this["arcAnimationHolder"]),vG["init"](),vG["setLocalizedSpriteFrame"](vj["result"]),this['Be']["bonusIntroController"]=vG,vH=cc["instantiate"](vc["result"]),this["discoBallControllerHolder"]["addChild"](vH),(vG=vH["getComponent"](vV["default"]))["init"](this['Be']["bonusIntroController"]["getDiscoBallHolder"]),this['Be']["discoBallController"]=vG,vH=cc["instantiate"](vb["result"]),this["wildEffectControllerHolder"]["addChild"](vH),(vG=vH["getComponent"](vo["default"]))["init"](),vG["setDiscoBall"](this['Be']["discoBallController"]["getDiscoBallNode"]()),this['Be']["wildEffectController"]=vG,vH=cc["instantiate"](vp["result"]),this["payoutEffectControllerHolder"]["addChild"](vH),(vG=vH["getComponent"]("PaySelectEffectController"))["init"](this['Be']["slotController"],this['Be']["payLineNumberController"],this['Be']["payLineController"],this['Be']["wildEffectController"]),this['Be']["paySelectEffectController"]=vG,vH=cc["instantiate"](vC["result"]),this["spinButtonControllerHolder"]["addChild"](vH),(vG=vH["getComponent"](v9["default"]))["init"](),this['Be']["spinButtonController"]=vG,vH=cc["instantiate"](ve["result"]),this["dragonAvatarForegroundHolder"]["addChild"](vH),(vG=vH["getComponent"](vX["default"]))["init"](va["result"],vr["result"],vP["result"],this["dragonAvatarBackgroundHolder"]),this['Be']["dragonAvatarController"]=vG,vG=(vH=cc["instantiate"](vW["result"]))["getComponent"]("SymbolPayoutController"),this['Be']["symbolPayoutController"]=vG,this["symbolPayoutControllerHolder"]["addChild"](vH),vH=new cc["Node"]("symbol_payout_tint_node"),this["symbolPayoutControllerHolder"]["addChild"](vH),this['Be']["symbolPayoutController"]["setPopOutTintHolder"](vH),vH=new cc["Node"]("symbol_payout_display_node"),this["symbolPayoutControllerHolder"]["addChild"](vH),this['Be']["symbolPayoutController"]["setPopOutDisplayHolder"](vH),vH=cc["instantiate"](vz["result"]),this["freeSpinRemainingControllerHolder"]["addChild"](vH),(vG=vH["getComponent"]("FreeSpinRemainingController"))["init"](),vG["setLocalizedSprites"](vj["result"]),this['Be']["freeSpinRemainingController"]=vG,vH=cc["instantiate"](vB["result"]),this["totalWinControllerHolder"]["addChild"](vH),(vG=vH["getComponent"](vv["default"]))["init"](),vG["setLocalizedSprites"](vk["result"]),vG["setTotalWinConfig"](K1),vG["setSkipPlayHandler"](W["spaceBarInterrupter"],F["default"]),this['Be']["totalWinController"]=vG,this['Gu'](vZ),vK["mainSceneHolderHandler"]["setScaleHolder"](this["scaleHolder"]),vK["mainSceneHolderHandler"]["setSettingMenuHolder"](this["settingMenuHolder"]);
        var K2=this['mu'];
        this['mu']=void 0x0,K2&&K2();
      }
      ,vI["prototype"]['Bu']=function(vZ){
        var xi=xh;
        var vH,vG,vO=vZ["setting_menu"],vC=vZ["setting_menu_auto_spin_button"],vY=vZ["setting_menu_more_menu_button"],vp=vZ["setting_menu_setting_button"],vN=vZ["setting_menu_wallet_panel"],vy=vZ["setting_menu_locale"],vd=vZ["setting_menu_minus_bet_button"],vt=vZ["setting_menu_plus_bet_button"],vx=vZ["setting_menu_turbo_spin_button"];
        vH=cc["instantiate"](vO["result"]),this["settingMenuHolder"]["addChild"](vH),vG=vH["getComponent"]("SettingMenuController"),this['Be']["settingController"]=vG,q["settingMenuHelper"]["setButtonPrefab"](q["ButtonPrefabType"]["SPIN_OPTIONS"],vC["result"]),q["settingMenuHelper"]["setButtonPrefab"](q["ButtonPrefabType"]["MORE_MENU"],vY["result"]),q["settingMenuHelper"]["setButtonPrefab"](q["ButtonPrefabType"]["SOUND"],vp["result"],!0x0),q["settingMenuHelper"]["setButtonPrefab"](q["ButtonPrefabType"]["TURBO_SPIN"],vx["result"],!0x0),q["settingMenuHelper"]["setButtonPrefab"](q["ButtonPrefabType"]["MINUS_BET"],vd["result"]),q["settingMenuHelper"]["setButtonPrefab"](q["ButtonPrefabType"]["PLUS_BET"],vt["result"]),q["settingMenuHelper"]["settingMenuLocaleIcons"]=vy["result"],vH=cc["instantiate"](vN["result"]),this['Be']["settingMenuFooterController"]=vH["getComponent"]("SettingInfoFooterController");
      }
      ,vI["prototype"]['Gu']=function(vZ){
        var xL=xh;
        var vH=this,vG=vl["gameDataSource"]["systemModel"]["featureBuy"],vO=vl["gameDataSource"]["transactionModel"]["sureWinState"],vC=vZ["sure_win_controller"],vY=vZ["sure_win_text"],vp=cc["instantiate"](vC["result"]);
        this["sureWinControllerHolder"]["addChild"](vp);
        var vN=vp["getComponent"](vm["default"]),vy=!(null==vG||!vG["isSupported"]||0x1!==vO);
        vN["setLocalizedSpriteFrame"](vY["result"]);
        var vd=this["generalControllers"]["settingMenuFooterController"]["rightSlotNodeBg"];
        vN["init"](vy,vd),vN["activeSureWinCallback"]=function(vt){
          var q0=xL;
          vl["gameDataSource"]["isSureWinIn"]=!0x0,vt&&q["settingMenuHelper"]["updateBetValues"](),vH["generalControllers"]["spinButtonController"]["setIsSureWin"](!0x0),v7["playSfx"](vs["GENERAL_AUDIO"]["surewinBtnOn"]);
        }
        ,vN["deactiveSureWinCallback"]=function(vt){
          var q1=xL;
          vl["gameDataSource"]["isSureWinIn"]=!0x1,vt&&q["settingMenuHelper"]["updateBetValues"](),vH["generalControllers"]["spinButtonController"]["setIsSureWin"](!0x1),v7["playSfx"](vs["GENERAL_AUDIO"]["surewinBtnOff"]);
        }
        ,this['Be']["sureWinController"]=vN;
      }
      ,vI["prototype"]['Hu']=function(vZ){
        var q2=xh;
        var vH=vZ["still_symbol"],vG=vZ["special_symbol"],vO=vZ["blur_symbol"],vC=vZ["blur_special_symbol"],vY=vZ["s_wild"],vp=vZ["h1_coins_atlas_symbols"],vN=vZ["h2_ribbon_atlas_symbols"],vy=vZ["h3_firecracker_atlas_symbols"],vd=vZ["h4_lantern_atlas_symbols"],vt=vZ["h5_angbao_atlas_symbols"],vx=vZ["h6_ingot_atlas_symbols"],vq=vZ["h1_coins_shadow_atlas_symbols"],vW=vZ["h2_ribbon_shadow_atlas_symbols"],vh=vZ["h3_firecracker_shadow_atlas_symbols"],vF=vZ["h4_lantern_shadow_atlas_symbols"],vb=vZ["h5_angbao_shadow_atlas_symbols"],vJ=vZ["h6_ingot_shadow_atlas_symbols"],vc={
        }
        ;
        var ve={
        }
        ;
        ve['0']=vY["result"];
        var vE={
        }
        ;
        vE['0']=vx["result"];
        vE['1']=vJ["result"];
        var vU={
        }
        ;
        vU['0']=vt["result"];
        vU['1']=vb["result"];
        var vz={
        }
        ;
        vz['0']=vd["result"];
        vz['1']=vF["result"];
        var vB={
        }
        ;
        vB['0']=vy["result"];
        vB['1']=vh["result"];
        var vj={
        }
        ;
        vj['0']=vN["result"];
        vj['1']=vW["result"];
        var vk={
        }
        ;
        vk['0']=vp["result"];
        vk['1']=vq["result"];
        vc[v4["SLOT_INDEX"]["WILD"]]=ve,vc[v4["SLOT_INDEX"]["INGOT"]]=vE,vc[v4["SLOT_INDEX"]["ANGPAO"]]=vU,vc[v4["SLOT_INDEX"]["LANTERN"]]=vz,vc[v4["SLOT_INDEX"]["FIRECRACKER"]]=vB,vc[v4["SLOT_INDEX"]["RIBBON"]]=vj,vc[v4["SLOT_INDEX"]["COINS"]]=vk,v6["spineConfigHandler"]["setSymbolSpine"](vc),v5["symbolImageHandler"]["setSymbolImage"](vH["result"],vO["result"],vG["result"],vC["result"]);
      }
      ,__decorate([vS([cc["Node"]])],vI["prototype"],"scaleHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"backgroundControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"slotBackgroundControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"footerControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"bigWinControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"clickEffectHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"freeSpinRemainingControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"infoboardControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"multiplierControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"multiplierNumberControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"payLineControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"payLineNumberControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"payoutEffectControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"settingMenuFooterHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"settingMenuHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"slotControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"symbolPayoutControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"symbolPayoutTintHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"spinButtonControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"wildEffectControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"bonusIntroControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"sureWinControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"discoBallControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"dragonAvatarBackgroundHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"dragonAvatarForegroundHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"totalWinControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"slotTintControllerHolder",void 0x0),__decorate([vS(cc["Node"])],vI["prototype"],"arcAnimationHolder",void 0x0),__decorate([vQ],vI);
    }
    (cc["Component"]);
    Q["default"]=vf,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["LoadingController"]=module.exports;
}).call(this);
