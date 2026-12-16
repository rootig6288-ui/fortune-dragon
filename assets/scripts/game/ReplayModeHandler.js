// Restored from the original Cocos module factory: ReplayModeHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var zD=lf;
  if(!cc["_RF"]["push"](l,"70f1bVIbhNKEI6LZ1X2sLaK","ReplayModeHandler")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["replayModeHandler"]=void 0x0;
    var A=require("./TransactionStateMachineHandler"),M=require("./Utils"),w=require("./SpaceBarInterrupter"),Q=(function(){
      var zm=zD;
      function f(){
        this['Zv']=!0x1,this['Xv']=!0x1;
      }
      return f["prototype"]["startReplay"]=function(){
        var zl=zm;
        if("Dypkh"!=="PxgsC"){
          A["cacheTransitionCallback"](),A["clearTransition"](),w["spaceBarInterrupter"]["pause"](),this['Xv']=!0x0;
        }
        else{
          var vv={
          }
          ;
          vv["value"]=!0x0;
          vm["defineProperty"](vl,"__esModule",vv),w["generalAssetConfig"]=void 0x0;
          var vK={
          }
          ;
          vK["name"]="background_controller";
          vK["url"]="load_res/background_controller";
          vK["type"]=cc["Prefab"];
          vK["isLocalized"]=!0x1;
          var vD={
          }
          ;
          vD["name"]="slot_background_controller";
          vD["url"]="load_res/slot_background_controller";
          vD["type"]=cc["Prefab"];
          vD["isLocalized"]=!0x0;
          var vm={
          }
          ;
          vm["name"]="footer_controller";
          vm["url"]="load_res/footer_controller";
          vm["type"]=cc["Prefab"];
          vm["isLocalized"]=!0x1;
          var vl={
          }
          ;
          vl["name"]="big_win_controller";
          vl["url"]="load_res/big_win_controller";
          vl["type"]=cc["Prefab"];
          vl["isLocalized"]=!0x0;
          var vV={
          }
          ;
          vV["name"]="click_effect";
          vV["url"]="lib/click_effect/prefab/click_effect_layer";
          vV["type"]=cc["Prefab"];
          vV["isLocalized"]=!0x1;
          var vX={
          }
          ;
          vX["name"]="pay_line_controller";
          vX["url"]="load_res/pay_line_controller";
          vX["type"]=cc["Prefab"];
          vX["isLocalized"]=!0x1;
          var vA={
          }
          ;
          vA["name"]="pay_line_number_controller";
          vA["url"]="load_res/pay_line_number_controller";
          vA["type"]=cc["Prefab"];
          vA["isLocalized"]=!0x1;
          var vo={
          }
          ;
          vo["name"]="payselect_effect_controller";
          vo["url"]="load_res/payselect_effect_controller";
          vo["type"]=cc["Prefab"];
          vo["isLocalized"]=!0x1;
          var vM={
          }
          ;
          vM["name"]="symbol_bounce_controller";
          vM["url"]="load_res/symbol_bounce_controller";
          vM["type"]=cc["Prefab"];
          vM["isLocalized"]=!0x1;
          var vs={
          }
          ;
          vs["name"]="slot_tint_controller";
          vs["url"]="load_res/slot_tint_controller";
          vs["type"]=cc["Prefab"];
          vs["isLocalized"]=!0x1;
          var vw={
          }
          ;
          vw["name"]="infoboard_controller";
          vw["url"]="load_res/infoboard_controller";
          vw["type"]=cc["Prefab"];
          vw["isLocalized"]=!0x1;
          var vQ={
          }
          ;
          vQ["name"]="multiplier_controller";
          vQ["url"]="load_res/multiplier_controller";
          vQ["type"]=cc["Prefab"];
          vQ["isLocalized"]=!0x1;
          var vS={
          }
          ;
          vS["name"]="multiplier_number_controller";
          vS["url"]="load_res/multiplier_number_controller";
          vS["type"]=cc["Prefab"];
          vS["isLocalized"]=!0x1;
          var vf={
          }
          ;
          vf["name"]="setting_menu_wallet_panel";
          vf["url"]="lib/setting_menu/prefab/info_footer/setting_info_footer_controller";
          vf["type"]=cc["Prefab"];
          vf["isLocalized"]=!0x1;
          var vn={
          }
          ;
          vn["name"]="slot_controller";
          vn["url"]="load_res/slot_controller";
          vn["type"]=cc["Prefab"];
          vn["isLocalized"]=!0x1;
          var vI={
          }
          ;
          vI["name"]="symbol_payout_controller";
          vI["url"]="load_res/symbol_payout_controller";
          vI["type"]=cc["Prefab"];
          vI["isLocalized"]=!0x1;
          var vR={
          }
          ;
          vR["name"]="spin_button_controller";
          vR["url"]="load_res/spin_button_controller";
          vR["type"]=cc["Prefab"];
          vR["isLocalized"]=!0x1;
          var vZ={
          }
          ;
          vZ["name"]="bonus_intro_controller";
          vZ["url"]="load_res/bonus_intro_controller";
          vZ["type"]=cc["Prefab"];
          vZ["isLocalized"]=!0x0;
          var vH={
          }
          ;
          vH["name"]="wild_effect_controller";
          vH["url"]="load_res/wild_effect_controller";
          vH["type"]=cc["Prefab"];
          vH["isLocalized"]=!0x1;
          var vG={
          }
          ;
          vG["name"]="sure_win_controller";
          vG["url"]="load_res/sure_win_controller";
          vG["type"]=cc["Prefab"];
          vG["isLocalized"]=!0x1;
          var vO={
          }
          ;
          vO["name"]="disco_ball_controller";
          vO["url"]="load_res/disco_ball_controller";
          vO["type"]=cc["Prefab"];
          vO["isLocalized"]=!0x1;
          var vC={
          }
          ;
          vC["name"]="dragon_avatar_controller";
          vC["url"]="load_res/dragon_avatar_controller";
          vC["type"]=cc["Prefab"];
          vC["isLocalized"]=!0x0;
          var vY={
          }
          ;
          vY["name"]="freespin_remaining_controller";
          vY["url"]="load_res/freespin_remaining_controller";
          vY["type"]=cc["Prefab"];
          vY["isLocalized"]=!0x1;
          var vp={
          }
          ;
          vp["name"]="total_win_controller";
          vp["url"]="load_res/total_win_controller";
          vp["type"]=cc["Prefab"];
          vp["isLocalized"]=!0x1;
          var vN={
          }
          ;
          vN["name"]="s_wild";
          vN["url"]="spine/s_wild";
          vN["type"]=sp["SkeletonData"];
          vN["isLocalized"]=!0x0;
          var vy={
          }
          ;
          vy["name"]="h1_coins_atlas_symbols";
          vy["url"]="spine/h1_coins_atlas_symbols";
          vy["type"]=sp["SkeletonData"];
          vy["isLocalized"]=!0x1;
          var vd={
          }
          ;
          vd["name"]="h2_ribbon_atlas_symbols";
          vd["url"]="spine/h2_ribbon_atlas_symbols";
          vd["type"]=sp["SkeletonData"];
          vd["isLocalized"]=!0x1;
          var vt={
          }
          ;
          vt["name"]="h3_firecracker_atlas_symbols";
          vt["url"]="spine/h3_firecracker_atlas_symbols";
          vt["type"]=sp["SkeletonData"];
          vt["isLocalized"]=!0x1;
          var vx={
          }
          ;
          vx["name"]="h4_lantern_atlas_symbols";
          vx["url"]="spine/h4_lantern_atlas_symbols";
          vx["type"]=sp["SkeletonData"];
          vx["isLocalized"]=!0x1;
          var vq={
          }
          ;
          vq["name"]="h5_angbao_atlas_symbols";
          vq["url"]="spine/h5_angbao_atlas_symbols";
          vq["type"]=sp["SkeletonData"];
          vq["isLocalized"]=!0x1;
          var vW={
          }
          ;
          vW["name"]="h6_ingot_atlas_symbols";
          vW["url"]="spine/h6_ingot_atlas_symbols";
          vW["type"]=sp["SkeletonData"];
          vW["isLocalized"]=!0x1;
          var vh={
          }
          ;
          vh["name"]="h1_coins_shadow_atlas_symbols";
          vh["url"]="spine/h1_coins_shadow_atlas_symbols";
          vh["type"]=sp["SkeletonData"];
          vh["isLocalized"]=!0x1;
          var vF={
          }
          ;
          vF["name"]="h2_ribbon_shadow_atlas_symbols";
          vF["url"]="spine/h2_ribbon_shadow_atlas_symbols";
          vF["type"]=sp["SkeletonData"];
          vF["isLocalized"]=!0x1;
          var vb={
          }
          ;
          vb["name"]="h3_firecracker_shadow_atlas_symbols";
          vb["url"]="spine/h3_firecracker_shadow_atlas_symbols";
          vb["type"]=sp["SkeletonData"];
          vb["isLocalized"]=!0x1;
          var vJ={
          }
          ;
          vJ["name"]="h4_lantern_shadow_atlas_symbols";
          vJ["url"]="spine/h4_lantern_shadow_atlas_symbols";
          vJ["type"]=sp["SkeletonData"];
          vJ["isLocalized"]=!0x1;
          var vc={
          }
          ;
          vc["name"]="h5_angbao_shadow_atlas_symbols";
          vc["url"]="spine/h5_angbao_shadow_atlas_symbols";
          vc["type"]=sp["SkeletonData"];
          vc["isLocalized"]=!0x1;
          var ve={
          }
          ;
          ve["name"]="h6_ingot_shadow_atlas_symbols";
          ve["url"]="spine/h6_ingot_shadow_atlas_symbols";
          ve["type"]=sp["SkeletonData"];
          ve["isLocalized"]=!0x1;
          var vE={
          }
          ;
          vE["name"]="avatar_bgB_atlas_avatar";
          vE["url"]="spine/avatar_bgB_atlas_avatar";
          vE["type"]=sp["SkeletonData"];
          vE["isLocalized"]=!0x0;
          var vU={
          }
          ;
          vU["name"]="avatar_bgF_atlas_avatar";
          vU["url"]="spine/avatar_bgF_atlas_avatar";
          vU["type"]=sp["SkeletonData"];
          vU["isLocalized"]=!0x0;
          var vz={
          }
          ;
          vz["name"]="avatar_mg_atlas_avatar";
          vz["url"]="spine/avatar_mg_atlas_avatar";
          vz["type"]=sp["SkeletonData"];
          vz["isLocalized"]=!0x0;
          var vB={
          }
          ;
          vB["name"]="still_symbol";
          vB["url"]="texture/slot/still/still_symbol";
          vB["type"]=cc["SpriteAtlas"];
          vB["isLocalized"]=!0x1;
          var vj={
          }
          ;
          vj["name"]="special_symbol";
          vj["url"]="texture/slot/still/special_symbol";
          vj["type"]=cc["SpriteAtlas"];
          vj["isLocalized"]=!0x0;
          var vk={
          }
          ;
          vk["name"]="blur_symbol";
          vk["url"]="texture/slot/blur/blur_symbol";
          vk["type"]=cc["SpriteAtlas"];
          vk["isLocalized"]=!0x1;
          var vg={
          }
          ;
          vg["name"]="blur_special_symbol";
          vg["url"]="texture/slot/blur/blur_special_symbol";
          vg["type"]=cc["SpriteAtlas"];
          vg["isLocalized"]=!0x0;
          var vT={
          }
          ;
          vT["name"]="big_win_text";
          vT["url"]="texture/big_win/big_win_text";
          vT["type"]=cc["SpriteAtlas"];
          vT["isLocalized"]=!0x0;
          var vu={
          }
          ;
          vu["name"]="infoboard_text";
          vu["url"]="texture/infoboard/infoboard_text";
          vu["type"]=cc["SpriteAtlas"];
          vu["isLocalized"]=!0x0;
          var vr={
          }
          ;
          vr["name"]="infoboard_win_text";
          vr["url"]="texture/infoboard/infoboard_win_text";
          vr["type"]=cc["SpriteAtlas"];
          vr["isLocalized"]=!0x0;
          var va={
          }
          ;
          va["name"]="sure_win_text";
          va["url"]="texture/main_ui/sure_win_text";
          va["type"]=cc["SpriteAtlas"];
          va["isLocalized"]=!0x0;
          var vP={
          }
          ;
          vP["name"]="free_spin_text";
          vP["url"]="texture/free_spin/free_spin_text";
          vP["type"]=cc["SpriteAtlas"];
          vP["isLocalized"]=!0x0;
          var vi={
          }
          ;
          vi["name"]="total_win_text";
          vi["url"]="texture/total_win/total_win_text";
          vi["type"]=cc["SpriteAtlas"];
          vi["isLocalized"]=!0x0;
          var vL=[vK,vD,vm,vl,vV,vX,vA,vo,vM,vs,vw,vQ,vS,vf,vn,vI,vR,vZ,vH,vG,vO,vC,vY,vp,vN,vy,vd,vt,vx,vq,vW,vh,vF,vb,vJ,vc,ve,vE,vU,vz,vB,vj,vk,vg,vT,vu,vr,va,vP,vi];
          vV["generalAssetConfig"]=vL,cc["_RF"]["pop"]();
        }
      }
      ,f["prototype"]["completeReplay"]=function(){
        this['Zv']=!0x0;
      }
      ,f["prototype"]["stopReplay"]=function(I){
        var zV=zm;
        M["deferCallback"](this)(function(){
          var zX=zV;
          A["retrieveTransitionCallback"](),I&&I();
        }
        );
      }
      ,f["prototype"]["endReplay"]=function(){
        var zA=zm;
        this['Xv']=!0x1,this['Zv']=!0x1,w["spaceBarInterrupter"]["resume"]();
      }
      ,f["prototype"]["replayStarted"]=function(){
        var zo=zm;
        if("YFNjQ"!=="YFNjQ"){
          var I=null!==l&&V["apply"](this,arguments)||this;
          return I["symbolSpine"]=void 0x0,I;
        }
        else{
          return this['Xv'];
        }
      }
      ,f["prototype"]["replayCompleted"]=function(){
        var zM=zm;
        if("SGmjY"!=="SGmjY"){
          var I={
          }
          ;
          I["spacingLeft"]=0x0;
          I["spacingRight"]=0x0;
          I["spacingTop"]=0x0;
          I["spacingBottom"]=0x0;
          I["spacingX"]=0x0;
          I["spacingY"]=0x0;
          return this["layoutSetting"]?this["layoutSetting"]:this["layoutSetting"]=I;
        }
        else{
          return this['Zv'];
        }
      }
      ,f;
    }
    ());
    V["default"]=Q;
    var S=new Q();
    V["replayModeHandler"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["ReplayModeHandler"]=module.exports;
}).call(this);
