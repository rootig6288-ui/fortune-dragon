// Restored from the original Cocos module factory: VoxHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v9p=lf;
  if(!cc["_RF"]["push"](l,"86eb7YEcPFDMoOcfsiCZU2d","VoxHandler")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["voxHandler"]=void 0x0;
    var A=require("./GeneralAudio"),M=require("./AudioManager"),w=(function(){
      var v9N=v9p;
      if("xpivp"==="KOBxa"){
        l+=V["width"];
      }
      else{
        function Q(){
          var v9y=v9N;
          if("JkSPA"==="ODZGO"){
            var S=l["get"]("automation")&&V["get"]("automation")["GameData"];
            var f={
            }
            ;
            f["displayState"]="SkipNumberRollEnabled";
            S&&S["emit"]("BigWin",f);
          }
          else{
            this['CM']=["voxMedA","voxMedB","voxWh1A","voxWh1B","voxWh1C","voxWh2A","voxWh2B","voxWh2C","voxWh3A","voxWh3B","voxTeaseStartA","voxTeaseStartB"];
          }
        }
        return Q["prototype"]["playVox"]=function(S){
          var v9d=v9N;
          if("bvNps"!=="bvNps"){
            this['wf']&&(this['If'](void 0x0),this['Mf']()),this['gf']=0x0,this['yf']=0x0,this["emit"](K["WebAudioEvent"]["ENDED"]);
          }
          else{
            this['CM']["forEach"](function(f){
              var v9t=v9d;
              S===f?M["playSfx"](A["GENERAL_AUDIO"][S]):M["stopAudioIfPlaying"](A["GENERAL_AUDIO"][f],!0x0,0.1);
            }
            );
          }
        }
        ,Q;
      }
    }
    ());
    V["voxHandler"]=new w(),cc["_RF"]["pop"]();
  }

window.__FD_MODULES["VoxHandler"]=module.exports;
}).call(this);
