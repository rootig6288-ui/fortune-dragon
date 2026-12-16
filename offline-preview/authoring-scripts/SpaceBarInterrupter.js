// Restored from the original Cocos module factory: SpaceBarInterrupter
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v2U=lf;
  if(!cc["_RF"]["push"](l,"676cajSckdANomyB/3kyE3c","SpaceBarInterrupter")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["spaceBarInterrupter"]=void 0x0;
    var A=require("./BVFramework"),M=cc["_decorator"]["ccclass"],w=new(function(Q){
      var v2B=v2U;
      function S(){
        var v2z=m;
        var f=null!==Q&&Q["apply"](this,arguments)||this;
        return f['Og']=[],f['Ag']=!0x1,f['wg']=!0x1,f['Bg']=!0x1,f['Hg']=!0x1,f;
      }
      return __extends(S,Q),S["prototype"]["init"]=function(f){
        var v2j=v2B;
        var I=this,R=A["getGameContext"]();
        R["emit"]("Game.RequestUIIdleState",void 0x0,function(Z){
          var v2k=v2j;
          if("gVhDq"!=="gVhDq"){
            for(var H=this['Zy'],G=0x0;
            G<H["length"];
            G++)H[G]["setTintColor"](K);
          }
          else{
            I['Bg']=Z["response"],I["subscribeEventInterrupter"]("default",void 0x0,I['Bg']?f["spinButtonClickCallback"]:f["reelClickCallback"]),I['Gg']=f,R['on']("Game.BlockUI",I['Tg'],I),R['on']("Game.InUIIdleState",I['Ng'],I),I['Eg']=I['Lg']["bind"](I),cc["systemEvent"]['on'](cc["SystemEvent"]["EventType"]["KEY_DOWN"],I['Eg']),R['on']("Game.SkipEvent",I['Pg'],I),R['on']("Game.RequestReplay",I['Rg'],I),R['on']("Game.ReplayQuit",I['Dg'],I);
          }
        }
        );
      }
      ,S["prototype"]['Rg']=function(){
        var v2g=v2B;
        if("YZooA"!=="YZooA"){
          var f=this['ds'];
          f&&(f["transition"]=this["transition"]);
        }
        else{
          this['Hg']=!0x0;
        }
      }
      ,S["prototype"]['Dg']=function(){
        this['Hg']=!0x1;
      }
      ,S["prototype"]["subscribeEventInterrupter"]=function(f,I,R){
        var v2T=v2B;
        for(var Z=this['Og'],H=0x0,G=Z["length"];
        H<G;
        H++)if(Z[H]["event"]===f)return;
        var O={
        }
        ;
        O["event"]=f;
        O["node"]=I;
        O["callback"]=R;
        Z["push"](O);
      }
      ,S["prototype"]["unsubscribeEventInterrupter"]=function(f){
        var v2u=v2B;
        for(var I=this['Og'],R=0x0,Z=I["length"];
        R<Z;
        R++)if(I[R]["event"]===f){
          I["splice"](R,0x1);
          break;
        }
      }
      ,S["prototype"]["pause"]=function(){
        var v2r=v2B;
        this['Gg']&&(this['Ag']||(cc["systemEvent"]["off"](cc["SystemEvent"]["EventType"]["KEY_DOWN"],this['Eg']),this['Ag']=!0x0));
      }
      ,S["prototype"]["resume"]=function(){
        var v2a=v2B;
        this['Gg']&&this['Ag']&&(cc["systemEvent"]['on'](cc["SystemEvent"]["EventType"]["KEY_DOWN"],this['Eg']),this['Ag']=!0x1);
      }
      ,S["prototype"]["stop"]=function(){
        var v2P=v2B;
        if("tqwNT"!=="regTD"){
          var f=A["getGameContext"]();
          f["off"]("Game.InUIIdleState",this['Ng'],this),f["off"]("Game.BlockUI",this['Tg'],this),cc["systemEvent"]["off"](cc["SystemEvent"]["EventType"]["KEY_DOWN"],this['Eg']),f["off"]("Game.SkipEvent",this['Pg'],this),f["off"]("Game.RequestReplay",this['Rg'],this),f["off"]("Game.ReplayQuit",this['Dg'],this),this['Gg']=void 0x0,this['Eg']=void 0x0,this['Og']["length"]=0x0;
        }
        else{
          this['Cr'](),this["mwCoinStageNode"]["stopAllActions"](),this["mwCoinStageNode"]["opacity"]=0x0,this["mwIngotStageNode"]["stopAllActions"](),this["mwIngotStageNode"]["opacity"]=0x0,this["coinExplosionAnim"]["node"]["opacity"]=0x0,this["coinExplosionAnim"]["stop"](),this["coinExplosionAnim"]["setCurrentTime"](0x0),this["redGlowAnim"]["node"]["opacity"]=0x0,this["redGlowAnim"]["stop"](),this["redGlowAnim"]["setCurrentTime"](0x0),this["mbCoinDropAnimation"]["node"]["opacity"]=0x0,this["mbCoinDropAnimation"]["setCurrentTime"](0x0),this["mbCoinDropAnimation"]["stop"](),this["coinAnim"]["node"]["opacity"]=0x0,this["coinAnim"]["setCurrentTime"](0x0),this["coinAnim"]["stop"](),this["mbHorizentalGlowNode"]["stopAllActions"](),this["mbHorizentalGlowNode"]["opacity"]=0x0;
        }
      }
      ,S["prototype"]['Lg']=function(f){
        var v2i=v2B;
        f["keyCode"]===cc["macro"]["KEY"]["space"]&&this['Pg']();
      }
      ,S["prototype"]['Pg']=function(){
        var v2L=v2B;
        if("QYsXc"!=="QYsXc"){
          V['nl']["exit"]({
            'after':function(){
              var v30=v2L;
              w["replayModeHandler"]["stopReplay"](function(){
                var v31=v30;
                R["replayModeHandler"]["endReplay"]();
              }
              );
            }
          }
          );
        }
        else{
          for(var f=this['Og'],I=f["length"]-0x1;
          I>=0x0;
          I--){
            var R=f[I],Z=R["node"];
            if(!Z){
              if("MRayE"!=="YnfnJ"){
                (H=R["callback"])&&H();
                break;
              }
              else{
                return K;
              }
            }
            if(cc["isValid"](Z)){
              if(Z["active"]){
                var H;
                (H=R["callback"])&&H();
                break;
              }
            }
            else f["splice"](I,0x1);
          }
        }
      }
      ,S["prototype"]['Ng']=function(f){
        var v32=v2B;
        this['Bg']=f["payload"],this['Ug']();
      }
      ,S["prototype"]['Tg']=function(f){
        var v33=v2B;
        var I=f["payload"];
        this['wg']="boolean"==typeof I?I:I["isBlocked"],this['Ug']();
      }
      ,S["prototype"]['Ug']=function(){
        var v34=v2B;
        var f=this['wg'],I=this['Bg'],R=this['Hg'],Z=this['Og'][0x0];
        if(R)Z["callback"]=this['Gg']["spinButtonClickCallback"];
        else if(f)Z["callback"]&&(Z["callback"]=void 0x0);
        else{
          var H=this['Gg'],G=H["spinButtonClickCallback"],O=H["reelClickCallback"];
          Z["callback"]=I?G:O;
        }
      }
      ,__decorate([M("SpaceBarInterrupter")],S);
    }
    (cc["Object"]))();
    V["spaceBarInterrupter"]=w,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SpaceBarInterrupter"]=module.exports;
}).call(this);
