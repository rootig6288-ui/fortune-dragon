// Restored from the original Cocos module factory: GConstants
(function(){
var h=require;
var F=module;
var b=exports;

  'use strict';
  var It=lf;
  if(!cc["_RF"]["push"](F,"98a07XQ9YJNbLz8jKPOccMv","GConstants")){
    var J;
    var E={
    }
    ;
    E["value"]=!0x0;
    Object["defineProperty"](b,"__esModule",E),b["HORIZONTAL_DIRECTION"]=b["IS_RTL"]=b["DISCOBALL_SUCCUESS_PATH"]=b["DISCOBALL_FAILED_PATH"]=b["DISCOBALL_HALFWAY_PATH"]=b["MULTIPLIER_DISCOBALL_HALF_TO_TOP_POS"]=b["MULTIPLIER_DISCOBALL_ORI_TO_HALF_POS"]=b["MOVE_TO_MTP_DURATION"]=b["MULTIPLIER_DISCOBALL_TOP_POS"]=b["MULTIPLIER_DISCOBALL_HALFWAY_POS"]=b["MULTIPLIER_DISCOBALL_POS"]=b["LONG_SPIN_REEL_STOP_DELAY"]=b["LIGHT_GRAY"]=b["GRAY"]=b["WHITE"]=b["BLACK"]=b["BIG_WIN_PRIZE_STATE"]=b["TURBO_SPIN_SPEEDUP_FACTOR"]=b["BONUS_TRANSITION_TIMING"]=b["TRANSITION_TIMING"]=b["SLOT_EFFECT_TIMING"]=b["AUDIO_TIMING"]=b["SLOT_TINT_TIMING"]=b["FAST_SPIN_TIMING"]=b["SPIN_BUTTON_TIMING"]=b["FEATURE_TRANSITION_TIMING"]=b["TOTAL_WIN_TIMING"]=b["BIG_WIN_TIMING"]=b["INFOBOARD_TIMING"]=b["INFOBOARD_BONUS_TYPE"]=b["INFOBOARD_TYPE"]=b["PAY_SELECT_TIMING"]=b["PAYOUT_EFFECT_SPRITE_FILL"]=b["START_SCROLLER_CONFIG"]=b["SPIN_STATE_MACHINE"]=b["SlotDisplayScrollDirection"]=b["TURBO_SPIN_TIME"]=b["TURBO_SPEED_FACTOR"]=b["TURBO_MODE_SPEED_FACTOR"]=b["NUMBER_OF_TRAIN_COLUMN"]=b["NUMBER_OF_TRAIN_ROW"]=b["FAST_STOP_DELAY"]=b["MULTIPLIER_SCROLL_SPEED"]=b["UI_ENV_LIGHT_SWEEP_INTERVAL"]=b["PLUS_FS_UPDATE_INTERVAL"]=b["GLOBAL_CONST"]=b["PAY_OUT_DATA"]=void 0x0;
    var U=require("./SlotProperties");
    var z={
    }
    ;
    z['3']=0x64;
    var B={
    }
    ;
    B['3']=0x2;
    var j={
    }
    ;
    j['3']=0x3;
    var k={
    }
    ;
    k['3']=0x5;
    var g={
    }
    ;
    g['3']=0xa;
    var T={
    }
    ;
    T['3']=0x19;
    var u={
    }
    ;
    u['3']=0x32;
    var r={
    }
    ;
    r["TEST_MODE"]=!0x1;
    var a={
    }
    ;
    a["NONE"]=0x0;
    a["IDLE"]=0x1;
    a["SPIN"]=0x2;
    a["RESPIN"]=0x3;
    a["RESULT"]=0x4;
    a["CHECK"]=0x5;
    var P={
    }
    ;
    P["start"]=0x0;
    P["range"]=0x0;
    var L={
    }
    ;
    L["start"]=0.26;
    L["range"]=0.48;
    var v0={
    }
    ;
    v0["start"]=0.133;
    v0["range"]=0.733;
    var v1={
    }
    ;
    v1["start"]=0x0;
    v1["range"]=0x1;
    var v2={
    }
    ;
    v2["PLAY_ALTERNATE_LINE_DURATION"]=0x2;
    v2["PLAY_ALL_LINE_DURATION"]=0x0;
    v2["ALTERNATE_LINE_ONE_BY_ONE_INTERVAL"]=0.1;
    v2["ALL_LINE_ONE_BY_ONE_INTERVAL"]=0.075;
    v2["ALTERNATE_LINE_DELAY_TIME"]=0.075;
    v2["ITEM_INTERVAL"]=0.25;
    var v3={
    }
    ;
    v3["MEDIUM_WIN_ROLL_DURATION"]=1.5;
    v3["DELAY_RESET"]=0.2;
    var v4={
    }
    ;
    v4["SHOW_BIG_WIN_DELAY"]=0.4;
    v4["SKIP_ROLL_DELAY"]=0.7;
    v4["DISMISS_BIG_WIN_DELAY"]=0.5;
    v4["AUTO_DISMISS_BIG_WIN_DELAY"]=0x6;
    v4["BIG_WIN_ROLL_DURATION"]=[3.3,3.2];
    v4["MEGA_WIN_ROLL_DURATION"]=[3.2,3.2];
    v4["SUPER_MEGA_WIN_ROLL_DURATION"]=[6.4,4.8];
    v4["FULL_DURATION"]=24.1;
    var v5={
    }
    ;
    v5["NO_WIN_SHOW"]=1.5;
    v5["TINT_IN_DURATION"]=0.3;
    v5["TOTAL_WIN_ROLL_DURATION"]=5.921;
    v5["AUTO_DISMISS_TOTAL_WIN_DELAY"]=0x6;
    var v6={
    }
    ;
    v6["UI_TRANSITION_INTO_BONUS_DURATION"]=0x2;
    v6["UI_TRANSITION_INTO_NORMAL_DURATION"]=0x1;
    v6["UI_TRANSITION_INTO_NORMAL_DELAY"]=0x1;
    v6["FADE_OUT_BONUS_REEL_DURATION"]=0.35;
    v6["SHOW_SCATTER_DURATION"]=0.8;
    v6["SCATTER_BOOST_SYMBOL_INTERVAL"]=0.5;
    v6["SCATTER_BOOST_FS_FLY_DURATION"]=0.28;
    v6["SCATTER_BOOST_MUL_FLY_DURATION"]=0.14;
    var v7={
    }
    ;
    v7["SECONDS_PER_ROUND_SPINNING"]=0.3;
    v7["SECONDS_PER_ROUND_IDLE"]=0x4;
    var v8={
    }
    ;
    v8["FADE_IN_DURATION"]=0.1;
    v8["FADE_OUT_DURATION"]=0.1;
    var v9={
    }
    ;
    v9["FADE_IN_DURATION"]=0.1;
    v9["FADE_OUT_DURATION"]=0.1;
    var vv={
    }
    ;
    vv["MAIN_TO_BONUS_INTRO_FADE_OUT_DURATION"]=0.2;
    vv["BONUS_INTRO_TO_BONUS_FADE_OUT_DURATION"]=0x4;
    vv["BGM_TO_BIG_WIN_FADE_OUT_DURATION"]=0.2;
    vv["BGM_TO_TOTAL_WIN_FADE_OUT_DURATION"]=0.4;
    vv["BIG_WIN_TO_BGM_DELAY"]=0x1;
    vv["BIG_WIN_TO_BGM_FADE_IN_DURATION"]=0x2;
    vv["BONUS_INTRO_TO_BONUS_DELAY"]=1.92;
    var vK={
    }
    ;
    vK["SLOT_SHIFTING_DURATION"]=0.5;
    var vD={
    }
    ;
    vD["BACKGROUND_TRANSITION_DURATION"]=0.3;
    var vm={
    }
    ;
    vm["BONUS_TRANSITION_DELAY"]=0x1;
    vm["AUTO_DISMISS_BONUS_LOADING_DELAY"]=0x6;
    vm["FREE_SPIN_INCREMENT_INTERVAL"]=0.4;
    vm["MUL_INCREMENT_INTERVAL"]=0.4;
    b["PAY_OUT_DATA"]=((J={
    }
    )[U["SLOT_INDEX"]["WILD"]]=z,J[U["SLOT_INDEX"]["SCATTER"]]="PopOutSymbolDesc.ScatterDesc",J[U["SLOT_INDEX"]["COINS"]]=B,J[U["SLOT_INDEX"]["RIBBON"]]=j,J[U["SLOT_INDEX"]["FIRECRACKER"]]=k,J[U["SLOT_INDEX"]["LANTERN"]]=g,J[U["SLOT_INDEX"]["ANGPAO"]]=T,J[U["SLOT_INDEX"]["INGOT"]]=u,J),b["GLOBAL_CONST"]=r,b["PLUS_FS_UPDATE_INTERVAL"]=0.3,b["UI_ENV_LIGHT_SWEEP_INTERVAL"]=0.6,b["MULTIPLIER_SCROLL_SPEED"]=-0x9c4,b["FAST_STOP_DELAY"]=0.7,b["NUMBER_OF_TRAIN_ROW"]=0x9,b["NUMBER_OF_TRAIN_COLUMN"]=0x1,b["TURBO_MODE_SPEED_FACTOR"]=1.4,b["TURBO_SPEED_FACTOR"]=1.67,b["TURBO_SPIN_TIME"]=0x0,function(vX){
      var Ix=It;
      vX[vX["left"]=0x0]="left",vX[vX["right"]=0x1]="right";
    }
    (b["SlotDisplayScrollDirection"]||(b["SlotDisplayScrollDirection"]={
    }
    )),b["SPIN_STATE_MACHINE"]=cc["Enum"](a),b["START_SCROLLER_CONFIG"]=Object["freeze"]({
      'accelerateDuration':0.1*b["TURBO_MODE_SPEED_FACTOR"],'accelerateFactor':1.68*b["TURBO_MODE_SPEED_FACTOR"],'accelerateDistance':-0x12c*b["TURBO_MODE_SPEED_FACTOR"],'bounceDistance':0x3c,'bounceDuration':0.1,'bounceFactor':0x1}
    ),b["PAYOUT_EFFECT_SPRITE_FILL"]=[P,L,v0,v1],b["PAY_SELECT_TIMING"]=v2,function(vX){
      var Iq=It;
      if("GIJFH"!=="hIOSx"){
        vX[vX["SMALL_WIN"]=0x0]="SMALL_WIN",vX[vX["MEDIUM_WIN"]=0x1]="MEDIUM_WIN",vX[vX["BIG_WIN"]=0x2]="BIG_WIN";
      }
      else{
        this['$S']=z["NORMAL"],this['ig']=!0x1,this['sg']=!0x1,this['ng']=void 0x0,this['eg']=void 0x0;
      }
    }
    (b["INFOBOARD_TYPE"]||(b["INFOBOARD_TYPE"]={
    }
    )),function(vX){
      var IW=It;
      vX[vX["ONE_MORE_SCATTER"]=0x0]="ONE_MORE_SCATTER",vX[vX["FREESPIN_WON"]=0x1]="FREESPIN_WON";
    }
    (b["INFOBOARD_BONUS_TYPE"]||(b["INFOBOARD_BONUS_TYPE"]={
    }
    )),b["INFOBOARD_TIMING"]=v3,b["BIG_WIN_TIMING"]=v4,b["TOTAL_WIN_TIMING"]=v5,b["FEATURE_TRANSITION_TIMING"]=v6,b["SPIN_BUTTON_TIMING"]=v7,b["FAST_SPIN_TIMING"]=v8,b["SLOT_TINT_TIMING"]=v9,b["AUDIO_TIMING"]=vv,b["SLOT_EFFECT_TIMING"]=vK,b["TRANSITION_TIMING"]=vD,b["BONUS_TRANSITION_TIMING"]=vm,b["TURBO_SPIN_SPEEDUP_FACTOR"]=0.4,function(vX){
      var Ih=It;
      vX[vX["BIG_WIN"]=0x0]="BIG_WIN",vX[vX["MEGA_WIN"]=0x1]="MEGA_WIN",vX[vX["SUPER_MEGA_WIN"]=0x2]="SUPER_MEGA_WIN";
    }
    (b["BIG_WIN_PRIZE_STATE"]||(b["BIG_WIN_PRIZE_STATE"]={
    }
    )),b["BLACK"]=cc["color"](0x0,0x0,0x0),b["WHITE"]=cc["color"](0xff,0xff,0xff),b["GRAY"]=cc["color"](127.5,127.5,127.5),b["LIGHT_GRAY"]=cc["color"](0x4b,0x4b,0x4b),b["LONG_SPIN_REEL_STOP_DELAY"]=0x1,b["MULTIPLIER_DISCOBALL_POS"]=cc['v2'](-0xc8,-0xc8),b["MULTIPLIER_DISCOBALL_HALFWAY_POS"]=cc['v2'](-0x50,-0x32),b["MULTIPLIER_DISCOBALL_TOP_POS"]=cc['v2'](0x0,0x24e),b["MOVE_TO_MTP_DURATION"]=0.7,b["MULTIPLIER_DISCOBALL_ORI_TO_HALF_POS"]=b["MULTIPLIER_DISCOBALL_POS"]["sub"](b["MULTIPLIER_DISCOBALL_HALFWAY_POS"])["mag"](),b["MULTIPLIER_DISCOBALL_HALF_TO_TOP_POS"]=b["MULTIPLIER_DISCOBALL_HALFWAY_POS"]["sub"](b["MULTIPLIER_DISCOBALL_TOP_POS"])["mag"](),b["DISCOBALL_HALFWAY_PATH"]=[b["MULTIPLIER_DISCOBALL_POS"],b["MULTIPLIER_DISCOBALL_POS"]["lerp"](b["MULTIPLIER_DISCOBALL_HALFWAY_POS"],0.5),b["MULTIPLIER_DISCOBALL_HALFWAY_POS"]],b["DISCOBALL_FAILED_PATH"]=[b["MULTIPLIER_DISCOBALL_HALFWAY_POS"],cc['v2'](-0x1e,0x28),b["MULTIPLIER_DISCOBALL_POS"]],b["DISCOBALL_SUCCUESS_PATH"]=[b["MULTIPLIER_DISCOBALL_HALFWAY_POS"],cc['v2'](0x0,0x0),b["MULTIPLIER_DISCOBALL_TOP_POS"]],b["IS_RTL"]=shell["isRTLLanguage"]&&shell["isRTLLanguage"]();
    var vl=cc["Layout"]["HorizontalDirection"]["LEFT_TO_RIGHT"],vV=cc["Layout"]["HorizontalDirection"]["RIGHT_TO_LEFT"];
    b["HORIZONTAL_DIRECTION"]=b["IS_RTL"]?vV:vl,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GConstants"]=module.exports;
}).call(this);
