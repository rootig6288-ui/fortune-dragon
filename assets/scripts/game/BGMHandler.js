// Restored from the original Cocos module factory: BGMHandler
(function(){
var A=require;
var M=module;
var w=exports;

  'use strict';
  var Ax=lf;
  if(!cc["_RF"]["push"](M,"b9c76jxP1tLlpH7x865pPam","BGMHandler")){
    var Q={
    }
    ;
    Q["value"]=!0x0;
    Object["defineProperty"](w,"__esModule",Q),w["playBonusIntroBgm"]=w["fadeCurrentMainBGM"]=w["stopAllBgm"]=w["stopTotalWinBgm"]=w["playTotalWinBgm"]=w["stopBigWinBgm"]=w["playBigWinBgm"]=w["turnOffBonusBgm"]=w["turnOffNormalBgm"]=w["playBonusBgm"]=w["playNormalBgm"]=void 0x0;
    var S,I=require("./GConstants"),R=require("./GeneralAudio"),Z=require("./AudioManager"),H=require("./Utils");
    (function(J){
      var Aq=Ax;
      J[J["NONE"]=0x0]="NONE",J[J["MAIN_LOOP"]=0x1]="MAIN_LOOP",J[J["MAIN_INTRO"]=0x2]="MAIN_INTRO",J[J["FREE_SPIN_LOOP"]=0x3]="FREE_SPIN_LOOP",J[J["BIG_WIN"]=0x4]="BIG_WIN",J[J["TOTAL_WIN"]=0x5]="TOTAL_WIN";
    }
    (S||(S={
    }
    )));
    var G={
    }
    ;
    G["state"]=S["NONE"];
    G["bonus"]=!0x1;
    G["adapter"]=void 0x0;
    G["key"]=void 0x0;
    G['id']=void 0x0;
    var O={
    }
    ;
    O["state"]=S["NONE"];
    O["bonus"]=!0x1;
    O["adapter"]=void 0x0;
    O["key"]=void 0x0;
    O['id']=void 0x0;
    var C=G,Y=O,N=void 0x0,y=void 0x0,x=void 0x0;
    w["playNormalBgm"]=W,w["playBonusBgm"]=F,w["turnOffNormalBgm"]=b,w["turnOffBonusBgm"]=function(J,E){
      var AW=Ax;
      if(void 0x0===J&&(J=0.5),void 0x0===E&&(E=0x0),Y["state"]===S["FREE_SPIN_LOOP"]&&Y["bonus"]){
        N&&N(),y&&y();
        var U=Y["adapter"];
        if(U&&Y['id'])if(J>0x0){
          var z=U["getInstantVolume"](Y['id']);
          z>0x0?(0x0===E&&U["once"]("fade",function(){
            var Ah=AW;
            if("evvQn"!=="evvQn"){
              if(this["snapPause"])return this["setSnapDone"](!0x0),void this["stopAutoScroll"]();
              if(!this["snapDone"]){
                if(!this["content"]["children"]["length"])return this["content"]["setPosition"](cc['v2'](0x0,0x0)),void this["setSnapDone"](!0x0);
                if(!(this["suddenStopIndex"]&&this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]>=this["suddenStopIndex"]))return this["stopAutoScroll"](),void(this["vertical"]?this["content"]['y']=this['Hi'](this["content"]['y'],this["target"],U,this["lerpSpeed"]):this["content"]['x']=-0x1*this['Hi'](-0x1*this["content"]['x'],this["target"],w,this["lerpSpeed"]));
                this["setMasterControl"](!0x0),this["scrollTo"](this["suddenStopIndex"]),this["suddenStopIndex"]=null;
              }
              R["prototype"]["update"]["call"](this,M);
            }
            else{
              U["stop"](Y['id']);
            }
          }
          ,Y['id']),U["fade"](z,E,z/0x1*J)):U["stop"]();
        }
        else U["stop"]();
        Y["state"]=void 0x0,Y["adapter"]=void 0x0,Y["bonus"]=!0x1,Y["key"]=void 0x0,Y['id']=void 0x0;
      }
    }
    ,w["playBigWinBgm"]=function(){
      var AF=Ax;
      if("PCMpQ"!=="PCMpQ"){
        var z=cc['v2'](0x0,0x0),B=A["node"]["convertToWorldSpaceAR"](z),j=R["node"]["convertToNodeSpaceAR"](B);
        M["node"]["setPosition"](j),U&&w["node"]["setPosition"](j);
      }
      else{
        if(N&&N(),y&&y(),C["adapter"]&&C['id']){
          C["adapter"]["getCurrentTime"](C['id']);
          var J=C["adapter"]["getInstantVolume"](C['id']),E=J/0x1*I["AUDIO_TIMING"]["BGM_TO_BIG_WIN_FADE_OUT_DURATION"];
          E>0x0?(C["adapter"]["setVolume"](0x0),!C["adapter"]["isPlaying"]()&&(C['id']=C["adapter"]["play"]()),C["adapter"]["fade"](J,0x0,E)):(C["adapter"]["setVolume"](0x0),!C["adapter"]["isPlaying"]()&&(C['id']=C["adapter"]["play"]()));
        }
        var U=q(S["BIG_WIN"]);
        U["isPlaying"]()&&U["stop"](),U["setVolume"](0x1),C['id']=U["play"](),C["key"]=void 0x0,C["adapter"]=U,C["state"]=S["BIG_WIN"];
      }
    }
    ,w["stopBigWinBgm"]=function(){
      var Ab=Ax;
      if("Iolvq"==="CGhit"){
        y&&G();
      }
      else{
        if(C["state"]===S["BIG_WIN"]){
          N&&N(),y&&y(),C["adapter"]&&C['id']&&(C["adapter"]["setVolume"](0x1),C["adapter"]["getCurrentTime"](C['id'])<I["BIG_WIN_TIMING"]["FULL_DURATION"]&&C["adapter"]["seek"](I["BIG_WIN_TIMING"]["FULL_DURATION"]));
          var J=I["AUDIO_TIMING"]["BIG_WIN_TO_BGM_DELAY"],E=I["AUDIO_TIMING"]["BIG_WIN_TO_BGM_FADE_IN_DURATION"];
          Y["bonus"]?F(J,E):W(!0x1,J,E);
        }
      }
    }
    ,w["playTotalWinBgm"]=function(){
      var AJ=Ax;
      if(Y["state"]===S["MAIN_LOOP"]||Y["state"]===S["FREE_SPIN_LOOP"]){
        if(N&&N(),y&&y(),Y["adapter"]&&Y['id']){
          if("rYKwO"!=="rYKwO"){
            this["node"]["off"]("size-changed",this['Ys'],this),this["graphics"]["clear"]();
          }
          else{
            Y["adapter"]["getCurrentTime"](Y['id']);
            var J=Y["adapter"]["getInstantVolume"](Y['id']),E=J/0x1*I["AUDIO_TIMING"]["BGM_TO_BIG_WIN_FADE_OUT_DURATION"];
            E>0x0?(Y["adapter"]["setVolume"](0x0),!Y["adapter"]["isPlaying"]()&&(Y['id']=Y["adapter"]["play"]()),Y["adapter"]["fade"](J,0x0,E)):(Y["adapter"]["setVolume"](0x0),!Y["adapter"]["isPlaying"]()&&(Y['id']=Y["adapter"]["play"]()));
          }
        }
        var U=q(S["TOTAL_WIN"]);
        U["isPlaying"]()&&U["stop"](),U["setVolume"](0x1),C['id']=U["play"](),C["key"]=void 0x0,C["adapter"]=U,C["state"]=S["TOTAL_WIN"];
      }
    }
    ,w["stopTotalWinBgm"]=function(){
      var Ac=Ax;
      if("FCpOS"!=="FCpOS"){
        this["tipsLabelColor"]=Q;
      }
      else{
        C["state"]===S["TOTAL_WIN"]&&(N&&N(),y&&y(),C["adapter"]&&C['id']&&(C["adapter"]["setVolume"](0x1),C["adapter"]["getCurrentTime"](C['id'])<I["TOTAL_WIN_TIMING"]["TOTAL_WIN_ROLL_DURATION"]&&C["adapter"]["seek"](I["TOTAL_WIN_TIMING"]["TOTAL_WIN_ROLL_DURATION"])),W(!0x1,I["AUDIO_TIMING"]["BIG_WIN_TO_BGM_DELAY"],I["AUDIO_TIMING"]["BIG_WIN_TO_BGM_FADE_IN_DURATION"]));
      }
    }
    ,w["stopAllBgm"]=function(){
      var Ae=Ax;
      if("KGQeW"!=="gzvOC"){
        N&&N(),y&&y(),Y["adapter"]&&Y["adapter"]["stop"](),C["adapter"]&&C["adapter"]["stop"](),Y["key"]=void 0x0,Y["adapter"]=void 0x0,Y["state"]=void 0x0,Y['id']=void 0x0,Y["bonus"]=!0x1,C["key"]=void 0x0,C["adapter"]=void 0x0,C["state"]=void 0x0,C['id']=void 0x0,C["bonus"]=!0x1;
      }
      else{
        G["symbolIndex"]<0x0?O["node"]["destroy"]():this["slotItemPool"]["put"](A["node"]);
      }
    }
    ,w["fadeCurrentMainBGM"]=function(J,E,U,z){
      var AU=Ax;
      void 0x0===J&&(J=0x0),void 0x0===U&&(U=0.2),y&&y(),x&&x();
      var B=function(){
        var AE=m;
        var j=0x0;
        if(C["adapter"]&&C['id']){
          if("FbnZH"==="FbnZH"){
            if((j=C["adapter"]["getInstantVolume"](C['id']))===E)return;
            var k=j/0x1*U;
            C["adapter"]["fade"](j,E,k),x=H["delayCallback"](k)(function(){
              z&&z();
            }
            );
          }
          else{
            if(vl=(vV=this['pi']["getItem"](this,vX,this['Si']))["width"]+vA,vo=vM["height"],!(vs>0x0))return this['Zo'](),this['Oi'](vw),void this["setMasterControl"](!0x1);
            if(this["outerCellsMatrix"][vQ]||(this["outerCellsMatrix"][vS]={
            }
            ,this["outerCellsMatrix"][vf][vn]=null,this["outerCellsMatrix"][vI]["itemCount"]=0x0,this["outerCellsMatrix"][vR]["height"]=0x0,this["outerCellsMatrix"][vZ]["freeWidth"]=this["viewSize"]["width"]-vH),this["outerCellsMatrix"][vG]["freeWidth"]-vO>=0x0)this["outerCellsMatrix"][vC]["height"]=vY["max"](vp,this["outerCellsMatrix"][vN]["height"]),this['ic'](vy,vd,vt,vx),this["outerCellsMatrix"][vq]["freeWidth"]-=vW,vh+=0x1,this["outerCellsMatrix"][vF]["itemCount"]=vb,vJ++,this['Zo']();
            else if(this["outerCellsMatrix"][vc]["freeWidth"]+ve-vE>=0x0)this["outerCellsMatrix"][vU]["height"]=vz["max"](vB,this["outerCellsMatrix"][vj]["height"]),this['ic'](vk,vg,vT,vu),this["outerCellsMatrix"][vr]["freeWidth"]-=va,vP+=0x1,this["outerCellsMatrix"][vi]["itemCount"]=vL,K0++,this['Zo']();
            else{
              var g=(KV-=KX)-(this["outerCellsMatrix"][KA]["height"]+Ko);
              g>0x0?KM=g:g+Ks>0x0?(Kw=g+KQ,KS=Kf):Kn=g,this['Zo'](),this['Oi'](KI),KR+=0x1,KZ=0x0;
            }
          }
        }
      }
      ;
      J>0x0?y=H["delayCallback"](J)(B):B();
    }
    ,w["playBonusIntroBgm"]=function(J){
      var Az=Ax;
      if("TDjiG"!=="TDjiG"){
        y&&G();
      }
      else{
        b(),Z["playSfx"](R["GENERAL_AUDIO"]["bgmFsIntro"]),H["delayCallback"](5.59)(function(){
          J&&J();
        }
        );
      }
    }
    ,cc["_RF"]["pop"]();
  }
  function q(J){
    var AB=Ax;
    if("yvUHm"!=="zXcPE"){
      switch(J){
        case S["MAIN_LOOP"]:return Z["GeneralAudioPool"]["bgm_mg_loop"];
        case S["MAIN_INTRO"]:return Z["GeneralAudioPool"]["bgm_mg_intro"];
        case S["FREE_SPIN_LOOP"]:return Z["GeneralAudioPool"]["bgm_fs_loop"];
        case S["BIG_WIN"]:return Z["GeneralAudioPool"]["bgm_bigwin"];
        case S["TOTAL_WIN"]:return Z["GeneralAudioPool"]["bgm_totalwin"];
        default:return;
      }
    }
    else{
      G["enableSpinAction"]();
      var E=O["isGameStatePaused"]()?0x1:0x0;
      A["delayAndStartAutoSpin"](E);
    }
  }
  function W(J,E,U,z){
    var Aj=Ax;
    if(void 0x0===J&&(J=!0x1),void 0x0===E&&(E=0x0),void 0x0===U&&(U=0x0),void 0x0===z&&(z=!0x1),Y["state"]!==S["MAIN_LOOP"]){
      var B=function(){
        var Ak=Aj;
        if("qFaWT"==="qFaWT"){
          var g;
          C["state"]===S["MAIN_INTRO"]&&(g=__assign({
          }
          ,C));
          var T=q(S["MAIN_LOOP"]);
          if(Y["adapter"]=T,Y["key"]=void 0x0,Y["state"]=S["MAIN_LOOP"],Y["bonus"]=!0x1,!z&&T["isPlaying"]()&&T["stop"](),C=Y,U>0x0)T["setVolume"](0x0),!T["isPlaying"]()&&(Y['id']=T["play"]()),T["fade"](0x0,0x1,U);
          else if(g&&g["adapter"]&&g['id']){
            var P=g["adapter"]["getInstantVolume"](g['id']);
            T["setVolume"](P),!T["isPlaying"]()&&(Y['id']=T["play"]());
            var L=P/0x1*0.2;
            T["fade"](P,0x1,L),g={
            }
            ;
          }
          else T["setVolume"](0x1),!T["isPlaying"]()&&(Y['id']=T["play"]());
        }
        else{
          var v0=function(){
            var Ag=Ak;
            v0["key"]&&vv["stopAudioIfPlaying"](vK["key"],vD>0x0,vm);
            var vO=vl(vV["FREE_SPIN_LOOP"]);
            vX["adapter"]=vO,vA["key"]=void 0x0,vo["state"]=vM["FREE_SPIN_LOOP"],vs["bonus"]=!0x0,vw=vQ,!vS&&vO["isPlaying"]()&&vO["stop"](),vf>0x0?(vO["setVolume"](0x0),!vO["isPlaying"]()&&(vn['id']=vO["play"]()),vO["fade"](0x0,vI,vR)):(vO["setVolume"](vZ),!vO["isPlaying"]()&&(vH['id']=vO["play"]()));
          }
          ;
          v1&&v2(),v3&&v4(),v5>0x0?v6=v7["delayCallback"](v8)(v0):v0();
        }
      }
      ;
      N&&N(),y&&y();
      var j=function(){
        var AT=Aj;
        if("nNOKU"!=="QxGoa"){
          N&&N(),y&&y(),E>0x0?N=H["delayCallback"](E)(B):B();
        }
        else{
          y["isStateRunning"]&&G["run"]();
        }
      }
      ;
      if(J){
        var k=q(S["MAIN_INTRO"]);
        Y["adapter"]=k,Y["key"]=void 0x0,Y["state"]=S["MAIN_INTRO"],Y["bonus"]=!0x1,!z&&k["isPlaying"]()&&k["stop"](),C=Y,U>0x0?(k["setVolume"](0x0),!k["isPlaying"]()&&(Y['id']=k["play"]()),k["fade"](0x0,0x1,U)):(k["setVolume"](0x1),!k["isPlaying"]()&&(Y['id']=k["play"]())),N=H["delayCallback"](0x6)(j);
      }
      else j();
    }
  }
  function F(J,E,U,z){
    var Au=Ax;
    if("VacBh"!=="wkbtd"){
      if(void 0x0===J&&(J=0x0),void 0x0===E&&(E=0x0),void 0x0===U&&(U=0x1),void 0x0===z&&(z=!0x1),Y["state"]!==S["FREE_SPIN_LOOP"]){
        if("wydJn"!=="nDuog"){
          var B=function(){
            var Ar=Au;
            if("JZNIx"!=="lmlvO"){
              Y["key"]&&Z["stopAudioIfPlaying"](Y["key"],E>0x0,E);
              var j=q(S["FREE_SPIN_LOOP"]);
              Y["adapter"]=j,Y["key"]=void 0x0,Y["state"]=S["FREE_SPIN_LOOP"],Y["bonus"]=!0x0,C=Y,!z&&j["isPlaying"]()&&j["stop"](),E>0x0?(j["setVolume"](0x0),!j["isPlaying"]()&&(Y['id']=j["play"]()),j["fade"](0x0,U,E)):(j["setVolume"](U),!j["isPlaying"]()&&(Y['id']=j["play"]()));
            }
            else{
              var k=null!==y&&G["apply"](this,arguments)||this;
              return k["paySelectItemPrefab"]=void 0x0,k["paySelectItemHolderNode"]=void 0x0,k['$d']=new cc["NodePool"]("PaySelectItem"),k['tv']=[],k['ev']=void 0x0,k;
            }
          }
          ;
          N&&N(),y&&y(),J>0x0?N=H["delayCallback"](J)(B):B();
        }
        else{
          return!!(G["megaWinThreshold"]&&O>=A["megaWinThreshold"]);
        }
      }
    }
    else{
      return y["horizontalDirection"]=G?cc["Layout"]["HorizontalDirection"]["RIGHT_TO_LEFT"]:cc["Layout"]["HorizontalDirection"]["LEFT_TO_RIGHT"];
    }
  }
  function b(J,E){
    var Aa=Ax;
    if(void 0x0===J&&(J=0.2),void 0x0===E&&(E=0x0),!(Y["state"]!==S["MAIN_INTRO"]&&Y["state"]!==S["MAIN_LOOP"]||Y["bonus"])){
      N&&N(),y&&y();
      var U=Y["adapter"];
      if(U&&Y['id'])if(J>0x0){
        var z=U["getInstantVolume"](Y['id']);
        z>0x0?(0x0===E&&U["once"]("fade",function(){
          var AP=Aa;
          U["stop"](Y['id']);
        }
        ,Y['id']),U["fade"](z,E,z/0x1*J)):U["stop"]();
      }
      else U["stop"]();
      Y["state"]=void 0x0,Y["adapter"]=void 0x0,Y["bonus"]=!0x1,Y["key"]=void 0x0,Y['id']=void 0x0;
    }
  }

window.__FD_MODULES["BGMHandler"]=module.exports;
}).call(this);
