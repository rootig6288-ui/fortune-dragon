// Restored from the original Cocos module factory: AudioManager
(function(){
var X=require;
var Q=module;
var R=exports;

  'use strict';
  var XP=lf;
  if(!cc["_RF"]["push"](Q,"dfe1dryYlpP7qdOteAgbIYD","AudioManager")){
    var Z={
    }
    ;
    Z["value"]=!0x0;
    Object["defineProperty"](R,"__esModule",Z),R["updatePlayRate"]=R["generalGameAudio"]=R["stopSfx"]=R["playSfx"]=R["fadeOutAudioIfPlaying"]=R["stopAudioIfPlaying"]=R["playAudio"]=R["playAudioIfNotPlaying"]=R["audioId"]=R["crossFadeAudio"]=R["toggleEffectMuted"]=R["toggleMusicMuted"]=R["GeneralAudioPool"]=R["releaseAudio"]=R["loadAudio"]=R["toggleAudioGameStarted"]=R["unregisterAudio"]=R["registerAudio"]=R["init"]=R["AUDIO_TYPE"]=void 0x0;
    var H=require("./SettingMenuHelper"),G=require("./RtConfig"),Y=require("./NoSoundAdapter"),N=require("./GeneralAudio"),x=require("./GameAudioAdapter"),q=Object["create"](null);
    R["GeneralAudioPool"]=q;
    var W=Object["create"](null);
    R["audioId"]=W;
    var F={
    }
    ;
    F["SOUND"]=0x0;
    F["MUSIC"]=0x1;
    var J=Object["create"](null),E=F;
    R["AUDIO_TYPE"]=E;
    var U=!0x1,z=!0x1,B=0x1,j=[],k="audio/";
    q["bgm_mg_loop"]=void 0x0,q["bgm_fs_loop"]=void 0x0,q["bgm_bigwin"]=void 0x0,q["bgm_mg_intro"]=void 0x0,q["bgm_totalwin"]=void 0x0;
    var T,P=["bgm_mg_loop","bgm_fs_loop"];
    R["generalGameAudio"]=T,R["init"]=function(){
      var Xi=XP;
      if("ZqtkK"!=="BUBFm"){
        var v8;
        cc["game"]['on'](cc["game"]["EVENT_HIDE"],v3),cc["game"]['on'](cc["game"]["EVENT_SHOW"],v4),Object["keys"](v8=q)["forEach"](function(v9){
          var XL=Xi;
          var vv=-0x1!==P["indexOf"](v9)?E["MUSIC"]:E["SOUND"];
          v8[v9]=v2(v9,vv);
        }
        ),q["bgm_mg_loop"]["setLoop"](!0x0),q["bgm_fs_loop"]["setLoop"](!0x0),R["generalGameAudio"]=T=v1("GeneralAudio",!0x1,N["GENERAL_AUDIO"]),v6(!0x0),v7(!0x0);
      }
      else{
        var v9={
        }
        ;
        v9["scale"]=0x3;
        v9["opacity"]=0xff;
        var vv={
        }
        ;
        vv["scale"]=0x4;
        vv["opacity"]=0xff;
        var vK={
        }
        ;
        vK["opacity"]=0x0;
        cc["tween"](v6["circleGlow"])['to'](0.1,v9)["parallel"](cc["tween"]()['to'](0x1,vv),cc["tween"]()['to'](0x1,vK),cc["tween"]()["call"](function(){
          var A0=Xi;
          vv["yellowParticle"]["node"]["opacity"]=0xff,L["yellowParticle"]["resetSystem"]();
        }
        ))["call"](function(){
          vv&&L();
        }
        )["start"]();
      }
    }
    ,R["playAudio"]=function(v8,v9,vv,vK){
      var A1=XP;
      if("PBTtY"!=="PBTtY"){
        this['Pf']=Z;
      }
      else{
        void 0x0===v9&&(v9=!0x1),void 0x0===vv&&(vv=0x0),void 0x0===vK&&(vK=!0x1),N["GENERAL_AUDIO"]["hasOwnProperty"](v8)&&(W[v8]=T["play"](v8),v9?T["fade"](0x0,0x1,vv,W[v8]):T["setVolume"](0x1,W[v8]),vK&&T["setLoop"](!0x0,W[v8]));
      }
    }
    ,R["playAudioIfNotPlaying"]=L,R["stopAudioIfPlaying"]=v0,R["fadeOutAudioIfPlaying"]=function(v8,v9){
      var A2=XP;
      if("HzaDA"!=="HzaDA"){
        var vK=v7[Q+L];
        vK[U]=G?-v4["height"]:R;
        for(var vD=0x1;
        vD<Z["height"];
        vD++)vK[vD+H]=void 0x0;
      }
      else{
        if(void 0x0===v9&&(v9=0x0),N["GENERAL_AUDIO"]["hasOwnProperty"](v8)&&W[v8]&&T["isPlaying"](W[v8])){
          if("tarTy"==="adCoG"){
            this["normalNeonHolder"]["stopAllActions"](),this["normalNeonHolder"]["opacity"]=0x0,this["normalNeonBtmBlue"]["stopAllActions"](),this["normalNeonBtmBlue"]["opacity"]=0x0,this["normalNeonBtmPink"]["stopAllActions"](),this["normalNeonBtmPink"]["opacity"]=0x0,this["normalNeonCloud"]["stopAllActions"](),this["normalNeonCloud"]["opacity"]=0x0,this["normalNeonSideArc"]["stopAllActions"](),this["normalNeonSideArc"]["opacity"]=0x0,this["normalNeonTop"]["stopAllActions"](),this["normalNeonTop"]["opacity"]=0x0,this['Z']&&this['Z']();
          }
          else{
            var vv=T["getInstantVolume"](W[v8]);
            T["fade"](vv,0x0,v9,W[v8]),T["once"]("fade",function(){
              var A3=A2;
              if("yLRwe"==="eAUBC"){
                this['Ke'][E]["updateRunTimeConfig"](F);
              }
              else{
                T["stop"](W[v8]);
              }
            }
            ,W[v8]);
          }
        }
      }
    }
    ,R["registerAudio"]=function(v8,v9){
      var A4=XP;
      var vv=v9?E["MUSIC"]:E["SOUND"];
      if(U){
        var vK=H["settingMenuHelper"]["soundEnable"];
        v8["setMute"](vK);
      }
      return J[vv]||(J[vv]=[]),J[vv]["push"](v8),v8["setRate"](B),vv;
    }
    ,R["unregisterAudio"]=function(v8,v9){
      var A5=XP;
      var vv=J[v9],vK=vv["indexOf"](v8);
      if(-0x1===vK)throw Error("Audio Manager :: unRegisterAudio : audio not found");
      vv["splice"](vK,0x1);
    }
    ,R["updatePlayRate"]=function(v8){
      var A6=XP;
      if("amwwg"==="amwwg"){
        for(var v9 in(B=v8,J))if(J[v9])for(var vv=J[v9],vK=0x0,vD=vv["length"];
        vK<vD;
        vK++)vv[vK]["setRate"](v8);
      }
      else{
        this['qe']["setReelData"](Z);
      }
    }
    ,R["toggleAudioGameStarted"]=function(){
      var A7=XP;
      U=!0x0,v6(!H["settingMenuHelper"]["soundEnable"]),v7(!H["settingMenuHelper"]["soundEnable"]);
    }
    ,R["toggleMusicMuted"]=v6,R["toggleEffectMuted"]=v7,R["crossFadeAudio"]=function(v8,v9,vv){
      var A8=XP;
      void 0x0===vv&&(vv=0x1),v9["setVolume"](0x0),v9["play"](),v9["fade"](0x0,vv,0x3e8),0x0===v8["getVolume"]()?v8["stop"]():(v8["fade"](v8["getVolume"](),0x0,0x3e8),v8["once"]("fade",function(){
        var A9=A8;
        v8["stop"]();
      }
      ));
    }
    ,R["loadAudio"]=function(v8,v9){
      var Av=XP;
      if("XoLdV"!=="XoLdV"){
        this['hp']["length"]=0x0;
        for(var vD=0x0,vm=E["length"];
        vD<vm;
        vD++)this['hp']["push"](F[vD]);
        this['Ap']();
      }
      else{
        var vv=function(){
          var AK=Av;
          v8["off"]("loaderror",vK),v9&&v9();
        }
        ,vK=function(vD,vm){
          var AD=Av;
          if("Uxqzo"!=="Uxqzo"){
            var vl={
            }
            ;
            vl["opacity"]=0x0;
            var vV={
            }
            ;
            vV["easing"]=vV["TweenEasingTypes"]["cubicOut"];
            var vX={
            }
            ;
            vX["scale"]=0x1;
            cc["tween"](this["goldDiscoballSpinAnim"]["node"])['to'](v3["GOLD_DISCOBALL_FADE_OUT_DURATION"],vl)["start"](),cc["tween"](this["discoBallHolderNode"])["parallel"](cc["tween"]()['to'](vv["ZOOM_IN_DURATION"]+0.2,{
              'position':cc['v3'](v7["DISCOBALL_FAILED_PATH"][0x2])}
            ,vV),cc["tween"]()['to'](L["ZOOM_IN_DURATION"]+0.2,vX))["call"](function(){
              v4&&vX();
            }
            )["start"]();
          }
          else{
            v8["off"]("load",vv),v9&&v9(vm,vD);
          }
        }
        ;
        return v8["once"]("load",vv),v8["once"]("loaderror",vK),v8["load"]();
      }
    }
    ,R["releaseAudio"]=function(v8){
      var Am=XP;
      if("bPOvB"!=="Ixngh"){
        return v8["unload"]();
      }
      else{
        var v9=this['De'];
        v9["getSlotState"]()!==E["IDLE"]&&(v9["setSlotState"](F["STOP"]),v9["endCurrentState"]());
      }
    }
    ,R["playSfx"]=function(v8,v9,vv,vK){
      var Al=XP;
      if("ldJYh"==="XnmMT"){
        v3['lt'](),vv["skipHandler"]&&v7["skipHandler"]["removeEvent"](Q["node"]),L["node"]["active"]=!0x1;
        var vD=U["onBigWinCompleted"];
        G["onBigWinCompleted"]=void 0x0,vD&&vD();
      }
      else{
        void 0x0===v9&&(v9=!0x1),void 0x0===vv&&(vv=!0x1),void 0x0===vK&&(vK=0x0),v0(v8["key"]),L(v8["key"],vv,vK,v9);
      }
    }
    ,R["stopSfx"]=function(v8,v9,vv){
      var AV=XP;
      void 0x0===v9&&(v9=!0x1),void 0x0===vv&&(vv=0x0),v0(v8["key"],v9,vv);
    }
    ,cc["_RF"]["pop"]();
  }
  function L(v8,v9,vv,vK){
    var AX=XP;
    if("XXoBe"!=="VskNN"){
      void 0x0===v9&&(v9=!0x1),void 0x0===vv&&(vv=0x0),void 0x0===vK&&(vK=!0x1),N["GENERAL_AUDIO"],N["GENERAL_AUDIO"]["hasOwnProperty"](v8)&&(T["isPlaying"](W[v8])&&void 0x0!==W[v8]||(W[v8]=T["play"](v8),v9?T["fade"](0x0,0x1,vv,W[v8]):T["setVolume"](0x1,W[v8]),vK&&T["setLoop"](!0x0,W[v8])));
    }
    else{
      void 0x0===Q&&(L=0x0),void 0x0===U&&(G=0x0),this["fullScreenTint"]["stopAllActions"]();
      var vD=void 0x0!==v4?R:Z["SLOT_TINT_TIMING"]["FADE_IN_DURATION"];
      var vm={
      }
      ;
      vm["opacity"]=H["SLOT_TINT_OPACITY"];
      cc["tween"](this["fullScreenTint"])['to'](vD,vm)["call"](function(){
        vD&&Y();
      }
      )["start"]();
    }
  }
  function v0(v8,v9,vv){
    var AA=XP;
    if(void 0x0===v9&&(v9=!0x1),void 0x0===vv&&(vv=0x0),N["GENERAL_AUDIO"]["hasOwnProperty"](v8)&&W[v8]&&T["isPlaying"](W[v8]))if(v9){
      if("ePaSN"==="ePaSN"){
        var vK=T["getInstantVolume"](W[v8]);
        T["fade"](vK,0x0,vv,W[v8]),T["once"]("fade",function(){
          var Ao=AA;
          T["stop"](W[v8]);
        }
        ,W[v8]);
      }
      else{
        var vD=this['dh']=new cc["Texture2D"](),vm=v6["generateTextureData"](Y);
        vD["initWithData"](vm,cc["Texture2D"]["PixelFormat"]["RGBA8888"],v3["length"],0x1),vv["texture"]=vD,v7["useTexture"]=!0x0;
      }
    }
    else T["stop"](W[v8]);
  }
  function v1(v8,v9,vv){
    var AM=XP;
    if("CgkJf"!=="CgkJf"){
      var vD=F["get"]("common")["APIEncryptor"];
      for(var vm in vD)X["exports"][vm]=vD[vm];
      v6["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
    }
    else{
      void 0x0===v9&&(v9=E["SOUND"]);
      var vK={
        'preload':!0x1,'src':v5(v8),'mute':!0x0,'sprite':vv}
      ;
      return'1'===G["cs_Launch"]["noAudio"]?new Y["default"](vK):new x["default"](vK,v9);
    }
  }
  function v2(v8,v9){
    var As=XP;
    void 0x0===v9&&(v9=E["SOUND"]);
    var vv={
      'preload':!0x1,'src':v5(v8),'mute':!0x0}
    ;
    return'1'===G["cs_Launch"]["noAudio"]?new Y["default"](vv):new x["default"](vv,v9);
  }
  function v3(){
    var Aw=XP;
    if("zPpcg"!=="FUdPb"){
      if(!z)for(var v8 in(z=!0x0,J))if(J[v8])for(var v9=J[v8],vv=0x0,vK=v9["length"];
      vv<vK;
      vv++)v9[vv]["isPlaying"]()&&(v9[vv]["pause"](),j["push"](v9[vv]));
    }
    else{
      var vD,vm,vl=this['$y'],vV=this['cf'];
      vl>F?(vD=X,vm=vl):(vD=vl,vm=v6);
      for(var vX=vD;
      vX<=vm;
      vX++)vV[vX]["node"]["opacity"]=0xff;
    }
  }
  function v4(){
    var AQ=XP;
    var v8,v9;
    if(z){
      if("YovPp"==="YovPp"){
        z=!0x1;
        try{
          if("crjKH"!=="YKQOu"){
            for(var vv=__values(j),vK=vv["next"]();
            !vK["done"];
            vK=vv["next"]())vK["value"]["play"]();
          }
          else{
            Z();
          }
        }
        catch(vm){
          var vD={
          }
          ;
          vD["error"]=vm;
          v8=vD;
        }
        finally{
          try{
            vK&&!vK["done"]&&(v9=vv["return"])&&v9["call"](vv);
          }
          finally{
            if(v8)throw v8["error"];
          }
        }
        j["length"]=0x0;
      }
      else{
        return this['xp']["isButtonLocked"](Z);
      }
    }
  }
  function v5(v8){
    return k+v8;
  }
  function v6(v8){
    var AS=XP;
    if("csvzF"==="eHZwe"){
      var v9=F["get"]("common")["FPSTracker"];
      X["exports"]["default"]=v9,v6["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
    }
    else{
      void 0x0===v8&&(v8=!0x1),J[E["MUSIC"]]&&J[E["MUSIC"]]["map"](function(v9){
        var Af=AS;
        v9["setMute"](v8);
      }
      );
    }
  }
  function v7(v8){
    var An=XP;
    void 0x0===v8&&(v8=!0x1),J[E["SOUND"]]&&J[E["SOUND"]]["map"](function(v9){
      var AI=An;
      v9["setMute"](v8);
    }
    );
  }

window.__FD_MODULES["AudioManager"]=module.exports;
}).call(this);
