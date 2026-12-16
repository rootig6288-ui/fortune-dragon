// Restored from the original Cocos module factory: GBigWinController
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var I2=lf;
  if(!cc["_RF"]["push"](X,"6f096V3NlNHH7PYGoRfzMqA","GBigWinController")){
    var M={
    }
    ;
    M["value"]=!0x0;
    Object["defineProperty"](A,"__esModule",M);
    var w=require("./GConstants"),Q=require("./Utils"),S=require("./BaseBigWinController"),I=require("./Easing"),R=require("./CameraEffect"),Z=require("./BGMHandler"),H=require("./AudioManager"),G=require("./GeneralAudio"),O=cc["_decorator"],C=O["ccclass"],Y=O["property"],p=function(N){
      var I5=I2;
      function y(){
        var I3=m;
        var x=null!==N&&N["apply"](this,arguments)||this;
        return x["MONEY_COIN_RAY_SCALE"]=1.3,x["MW_PARTICLE_EMISSION"]=0x5,x["MW_PARTICLE_COUNT"]=0x5,x["SMW_PARTICLE_EMISSION"]=0xa,x["SMW_PARTICLE_COUNT"]=0xa,x["numberDisplayNodeHolder"]=void 0x0,x["bgEffectFirst"]=void 0x0,x["bgEffectSecond"]=void 0x0,x["fireworkParticle"]=void 0x0,x["particleFx"]=void 0x0,x["dragonChar"]=[],x["moneyRays"]=[],x["bwMoney"]=void 0x0,x["bwCoin"]=void 0x0,x["mwMoney"]=void 0x0,x["mwCoin"]=void 0x0,x["smwIngot"]=void 0x0,x["impactConstant"]=void 0x0,x["colorGradient"]=void 0x0,x["lightRaysAnim"]=void 0x0,x["impactTransition"]=void 0x0,x["bgCloudUpperLeft"]=[],x["bgCloudUpperRight"]=[],x["bigCircleRaysAnim"]=[],x["upperFrame"]=[],x["lowerFrame"]=[],x["title"]=[],x['oe']=0x0,x['ce']=0x0,x['re']=[],x['he']=0x0,x['ae']=[],x['fi']=void 0x0,x["bigWinFadingOutCallback"]=void 0x0,x["initBigWinControllerNodes"]=function(){
        }
        ,x["skipButtonActive"]=function(){
        }
        ,x["skipAnimationActive"]=function(){
          var I4=I3;
          R["cameraEffect"]["shakeOnce"](),x['ue']();
        }
        ,x;
      }
      return __extends(y,N),y["prototype"]["extraInitialization"]=function(){
        var I6=I5;
        if("OKnXf"==="MzOoj"){
          if("number"==typeof A)(W=this['N'][S])&&W["playing"]&&(W["pause"](),this['q'](M["AUDIO_ADAPTER_EVENT"]["PAUSE"],W));
          else{
            if(this['T']=!0x0,0x0===this['L'])return;
            for(var q in this['N']){
              var W;
              (W=this['N'][q])["playing"]&&(W["pause"](),this['q'](S["AUDIO_ADAPTER_EVENT"]["PAUSE"],+q));
            }
          }
        }
        else{
          var x=this;
          this['fi']=this["fireworkParticle"]["getComponent"]("AnimParticleSystem"),this['oe']=this["bgCloudUpperLeft"][0x0]['x'],this['ce']=this["bgCloudUpperRight"][0x0]['x'],this["upperFrame"]["forEach"](function(q){
            var I7=I6;
            x['re']["push"](q['y']);
          }
          ),this['he']=this["lowerFrame"][0x0]['y'],this["dragonChar"]["forEach"](function(q){
            var I8=I6;
            if("fEVTg"==="ERToG"){
              O["changeTitleSpriteFrame"](V);
            }
            else{
              x['ae']["push"](q['y']);
            }
          }
          ),this["setBigWinConfig"](w["BIG_WIN_TIMING"]);
        }
      }
      ,y["prototype"]["setBigWinFadingOutCallback"]=function(x){
        var I9=I5;
        this["bigWinFadingOutCallback"]=x;
      }
      ,y["prototype"]["setLocalizedSpriteFrame"]=function(x){
        var Iv=I5;
        this["titleSpriteFrameList"][w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]]=this["title"][w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]]["spriteFrame"]=x["getSpriteFrame"]('wb'),this["titleSpriteFrameList"][w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]]=this["title"][w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]]["spriteFrame"]=x["getSpriteFrame"]('wm'),this["titleSpriteFrameList"][w["BIG_WIN_PRIZE_STATE"]["SUPER_MEGA_WIN"]]=this["title"][w["BIG_WIN_PRIZE_STATE"]["SUPER_MEGA_WIN"]]["spriteFrame"]=x["getSpriteFrame"]("wsm");
      }
      ,y["prototype"]["playFirstTimeEffect"]=function(x){
        var IK=I5;
        if("Ijfby"!=="fSuFU"){
          var q=this;
          var W={
          }
          ;
          W["opacity"]=0xaa;
          Z["playBigWinBgm"](),this["node"]["opacity"]=0xff,cc["tween"](this["screenTintNode"])["delay"](0.15)['to'](0.2,W)["start"]();
          var F={
          }
          ;
          F["distanceTravel"]=0x15e;
          F["speedUpDistnace"]=0xfa;
          F["bwState"]=w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"];
          var b,J=F;
          var E={
          }
          ;
          E["opacity"]=0xff;
          var U={
          }
          ;
          U["opacity"]=0x7f;
          var z={
          }
          ;
          z["scale"]=0x1;
          this["lightRaysAnim"]["play"](),b=cc["tween"]()['to'](0.3,E),cc["tween"](q["impactConstant"])['to'](0.3,U)["start"](),b["clone"](q["lightRaysAnim"]["node"])["start"](),b["clone"](q["colorGradient"])["start"](),(function(){
            var ID=IK;
            for(var B=0x0,j=0x0;
            j<q["config"]["BIG_WIN_ROLL_DURATION"]["length"];
            j++)B+=q["config"]["BIG_WIN_ROLL_DURATION"][j];
            var k={
            }
            ;
            k["scale"]=0x1;
            var g={
            }
            ;
            g["easing"]=I["TweenEasingTypes"]["cubicOut"];
            var T={
            }
            ;
            T["scale"]=0x1;
            var P={
            }
            ;
            P["easing"]=I["TweenEasingTypes"]["cubicOut"];
            var L={
            }
            ;
            L["scale"]=0x1;
            var v0={
            }
            ;
            v0["easing"]=I["TweenEasingTypes"]["cubicOut"];
            q["bwCoin"]&&q["bwMoney"]&&(cc["tween"](q["bwCoin"])['to'](0.4,k)['to'](B+0x2,{
              'scale':q["MONEY_COIN_RAY_SCALE"]}
            ,g)["start"](),cc["tween"](q["bwMoney"])['to'](0.4,T)['to'](B+0x5,{
              'scale':q["MONEY_COIN_RAY_SCALE"]}
            ,P)["start"]()),q["moneyRays"]["length"]>0x0&&cc["tween"](q["moneyRays"][w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])['to'](0.4,L)['to'](B+0x2,{
              'scale':q["MONEY_COIN_RAY_SCALE"]}
            ,v0)["start"]();
          }
          ()),cc["tween"](q["numberDisplayNodeHolder"])["delay"](0.15)['to'](0.4,z,{
            'easing':I["TweenEasingTypes"]["cubicOut"]}
          )["start"](),this['ue'](function(){
            var Im=IK;
            if("KMvnX"==="BaNvo"){
              var B=this['Js'];
              var j={
              }
              ;
              j["after"]=M;
              this['Js']=void 0x0,B&&B(),this["uiStateMachine"]["exit"](j);
            }
            else{
              x&&x();
            }
          }
          ),this['le'](w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]),this['fe'](J),this['de'](w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"],!0x0),this['ve'](w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]);
        }
        else{
          for(var B=W(this["scrollers"]),j=B["next"]();
          !j["done"];
          j=B["next"]()){
            var k;
            (k=j["value"])&&(k["update"]&&k["update"](S),k["isEnded"]||(U=!0x1));
          }
        }
      }
      ,y["prototype"]["playTransitionEffect"]=function(x,q,W,F,b,J){
        var Il=I5;
        if("cZgrL"==="muAoq"){
          this['lc']=!0x0,this['_c']=this['eu'],this['pc']=0x0,this['vc']=this['nu'];
        }
        else{
          var E=function(){
            J&&J();
          }
          ;
          b&&b(),this["numberHolder"]["stopAllActions"](),this["node"]["stopAllActions"](),x!==q&&(this["numberHolder"]["scale"]=0x1),W?(x!==q?this['_e'](x,q,E):E(),Z["stopBigWinBgm"](),this["currentPrizeState"]!==w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]&&H["playSfx"](G["GENERAL_AUDIO"]["fireworkBigwinEnd"])):this['_e'](x,q,E);
        }
      }
      ,y["prototype"]["fadeOutEffect"]=function(x){
        var IV=I5;
        if("GmZFI"==="mfYDl"){
          this["numberRollController"]["skip"](),this["onNumberRollComplete"]();
        }
        else{
          var q=this;
          Q["spawnCallback"](function(W){
            var IX=IV;
            var F={
            }
            ;
            F["opacity"]=0x0;
            q["node"]["stopAllActions"](),q["numberHolder"]["stopAllActions"](),cc["tween"](q["node"])['to'](0.3,F)["call"](function(){
              W&&W();
            }
            )["start"]();
          }
          ,function(W){
            var Io=IV;
            var F=function(){
              var IA=m;
              if("WNDtZ"!=="iJpQF"){
                W&&W();
              }
              else{
                this['YC']=A,this['JC']=S,this['QC']=M,this['ZC']=F,this['XC']=w;
              }
            }
            ;
            if(q["bigWinFadingOutCallback"]){
              if("LMkBK"==="LMkBK"){
                var b=q["bigWinFadingOutCallback"];
                q["bigWinFadingOutCallback"]=void 0x0,b(F);
              }
              else{
                this["numberLabel"]["string"]=this["num"];
              }
            }
            else F();
          }
          )(function(){
            x&&x();
          }
          );
        }
      }
      ,y["prototype"]["playValueReachedEffect"]=function(x,q){
        var IM=I5;
        Z["stopBigWinBgm"](),this["currentPrizeState"],w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"],R["cameraEffect"]["shakeOnce"](),this['ue'](),q&&q();
      }
      ,y["prototype"]["changeTitleSpriteFrame"]=function(){
      }
      ,y["prototype"]["clearEffect"]=function(){
        var Is=I5;
        this["node"]["stopAllActions"](),this["numberDisplayNodeHolder"]["stopAllActions"](),this["numberDisplayNodeHolder"]["scale"]=0x0,this["screenTintNode"]["opacity"]=0x0,this['fi']["stopSystem"](),this['fi']["emissionRate"]=this["MW_PARTICLE_EMISSION"],this['fi']["particleCount"]=this["MW_PARTICLE_COUNT"],this["particleFx"]["stopSystem"](),this["particleFx"]["node"]["opacity"]=0x0,this["bgEffectFirst"]["stopAllActions"](),this["bgEffectFirst"]["opacity"]=0x0,this["bgEffectSecond"]["stopAllActions"](),this["bgEffectSecond"]["opacity"]=0x0;
        for(var x=0x0;
        x<this["dragonChar"]["length"];
        x++)this["dragonChar"][x]["stopAllActions"](),this["dragonChar"][x]["opacity"]=0x0,this["dragonChar"][x]["scale"]=0x0;
        if(this["moneyRays"]["length"]>0x0)for(x=0x0;
        x<this["moneyRays"]["length"];
        x++)this["moneyRays"][x]["stopAllActions"](),this["moneyRays"][x]["scale"]=0x0,this["moneyRays"][x]["opacity"]=0xff;
        for(this["bwMoney"]&&this["bwCoin"]&&(this["bwMoney"]["stopAllActions"](),this["bwMoney"]["scale"]=0x0,this["bwMoney"]["opacity"]=0xff,this["bwCoin"]["stopAllActions"](),this["bwCoin"]["scale"]=0x0,this["bwCoin"]["opacity"]=0xff),this["mwMoney"]&&this["mwCoin"]&&(this["mwMoney"]["stopAllActions"](),this["mwMoney"]["scale"]=0x0,this["mwMoney"]["opacity"]=0xff,this["mwCoin"]["stopAllActions"](),this["mwCoin"]["scale"]=0x0,this["mwCoin"]["opacity"]=0xff),this["smwIngot"]&&(this["smwIngot"]["stopAllActions"](),this["smwIngot"]["scale"]=0x0,this["smwIngot"]["opacity"]=0xff),this["impactConstant"]["stopAllActions"](),this["impactConstant"]["opacity"]=0x0,this["colorGradient"]["stopAllActions"](),this["colorGradient"]["opacity"]=0x0,this["lightRaysAnim"]["stop"](),this["lightRaysAnim"]["setCurrentTime"](0x0),this["lightRaysAnim"]["node"]["opacity"]=0x0,this["impactTransition"]["stopAllActions"](),this["impactTransition"]["scale"]=0x0,this["impactTransition"]["opacity"]=0xff,x=0x0;
        x<this["bgCloudUpperLeft"]["length"];
        x++)this["bgCloudUpperLeft"][x]["stopAllActions"](),this["bgCloudUpperLeft"][x]["opacity"]=0xff,this["bgCloudUpperLeft"][x]['x']=this['oe'];
        for(x=0x0;
        x<this["bgCloudUpperRight"]["length"];
        x++)this["bgCloudUpperRight"][x]["stopAllActions"](),this["bgCloudUpperRight"][x]["opacity"]=0xff,this["bgCloudUpperRight"][x]['x']=this['ce'];
        for(x=0x0;
        x<this["bigCircleRaysAnim"]["length"];
        x++)this["bigCircleRaysAnim"][x]["stop"](),this["bigCircleRaysAnim"][x]["setCurrentTime"](0x0),this["bigCircleRaysAnim"][x]["node"]["stopAllActions"](),this["bigCircleRaysAnim"][x]["node"]["opacity"]=0x0;
        for(x=0x0;
        x<this["upperFrame"]["length"];
        x++)this["upperFrame"][x]["stopAllActions"](),this["upperFrame"][x]["opacity"]=0x0,this["upperFrame"][x]['y']=this['re'][x];
        for(x=0x0;
        x<this["lowerFrame"]["length"];
        x++)this["lowerFrame"][x]["stopAllActions"](),this["lowerFrame"][x]["opacity"]=0x0,this["lowerFrame"][x]['y']=this['he'];
        for(x=0x0;
        x<this["title"]["length"];
        x++)this["title"][x]["node"]["stopAllActions"](),this["title"][x]["node"]["opacity"]=0x0,this["title"][x]["node"]["scale"]=0x0;
      }
      ,y["prototype"]['_e']=function(x,q,W){
        var Iw=I5;
        switch(R["cameraEffect"]["shakeOnce"](),x){
          case w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]:this['pe']();
          break;
          case w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]:this['be']();
        }
        switch(q){
          case w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]:this['me']();
          break;
          case w["BIG_WIN_PRIZE_STATE"]["SUPER_MEGA_WIN"]:this['Se']();
        }
        W&&W();
      }
      ,y["prototype"]['me']=function(){
        var IQ=I5;
        if("RYRVc"!=="RYRVc"){
          S[M["BIG_WIN"]=0x0]="BIG_WIN",A[w["MEGA_WIN"]=0x1]="MEGA_WIN",Q[S["SUPER_MEGA_WIN"]=0x2]="SUPER_MEGA_WIN";
        }
        else{
          var x={
          }
          ;
          x["distanceTravel"]=0x172;
          x["speedUpDistnace"]=0x10e;
          x["bwState"]=w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"];
          var q=this,W=x;
          this['fi']["resetSystem"](),(function(){
            var IS=IQ;
            var F={
            }
            ;
            F["opacity"]=0xff;
            for(var b=cc["tween"]()['to'](0.3,F),J=0x0;
            J<q["bigCircleRaysAnim"]["length"];
            J++)q["bigCircleRaysAnim"][J]["play"](),b["clone"](q["bigCircleRaysAnim"][J]["node"])["start"]();
          }
          ()),(function(){
            var If=IQ;
            if("nVPgj"!=="nVPgj"){
              var k=this['_a'];
              if(k&&k["length"]&&!(k["length"]<=0x0)){
                this["content"]["off"]("position-changed",this['Oa'],this);
                var g=this['ma']=T;
                k=this['Wa'](g,k),this['_a']=k,0x0===k[0x0]["listViewIndex"]&&this['xa'](!0x0);
                var T,P,L=this["itemAtIndex"](L),v0=k["indexOf"](L),v1=0x0;
                if(P=g===P["scrollPosition"]["scrollPositionTop"]?0x0:P===F["scrollPosition"]["scrollPositionMiddle"]?this["view"]["height"]/0x2-L["height"]*L["anchorY"]:this["view"]["height"],L===v0["scrollPosition"]["scrollPositionBottom"])v1=(v1=P-(v2=this['Fa'](v0,k,P,!0x1)))>=0x0?v1:0x0,T=this["content"]["originY"]+v1["abs"](L['y'])+L["height"]*L["anchorY"]-P+v1;
                else if(v2===v3["scrollPosition"]["scrollPositionTop"]){
                  var v2=this['Fa'](v0,k,this["view"]["height"]-P,!0x0);
                  v1=(v1=this["view"]["height"]-P-v2)>=0x0?v1:0x0,T=this["content"]["originY"]+vl["abs"](L['y'])-L["height"]*L["anchorY"]-P-v1;
                }
                else v2=this['Fa'](v0,k,this["view"]["height"]-P,!0x0),(v1=this["view"]["height"]-P-v2)<=0x0&&(v1=P-(v2=this['Fa'](v0-0x1,k,P,!0x1))),v1=v1>=0x0?v1:0x0,T=this["content"]["originY"]+v5["abs"](L['y'])-L["height"]*L["anchorY"]-P-v1;
                if(v6===(T=T>=this["content"]["originY"]?T:this["content"]["originY"]))return this["content"]['y']=T,this["content"]["oldY"]=T,this['Va'](g),void this["content"]['on']("position-changed",this['Oa'],this);
                v7?this["content"]["runAction"](cc["sequence"](cc["moveTo"](0.2,cc['v2'](this["content"]['x'],T)),cc["callFunc"](function(){
                  var In=If;
                  k["content"]['y']=T,g["content"]["oldY"]=T,T['Va'](g),P["content"]['on']("position-changed",L['Oa'],v0);
                }
                ))):(this["content"]['y']=T,this["content"]["oldY"]=T,this['Va'](g),this["content"]['on']("position-changed",this['Oa'],this));
              }
            }
            else{
              for(var F=0x0,b=0x0;
              b<q["config"]["MEGA_WIN_ROLL_DURATION"]["length"];
              b++)F+=q["config"]["MEGA_WIN_ROLL_DURATION"][b];
              var J={
              }
              ;
              J["scale"]=0x1;
              var E={
              }
              ;
              E["easing"]=I["TweenEasingTypes"]["cubicOut"];
              var U={
              }
              ;
              U["scale"]=0x1;
              var z={
              }
              ;
              z["easing"]=I["TweenEasingTypes"]["cubicOut"];
              var B={
              }
              ;
              B["scale"]=0x1;
              var j={
              }
              ;
              j["easing"]=I["TweenEasingTypes"]["cubicOut"];
              q["mwCoin"]&&q["mwMoney"]&&(cc["tween"](q["mwCoin"])['to'](0.4,J)['to'](F+0x2,{
                'scale':q["MONEY_COIN_RAY_SCALE"]}
              ,E)["start"](),cc["tween"](q["mwMoney"])['to'](0.4,U)['to'](F+0x5,{
                'scale':q["MONEY_COIN_RAY_SCALE"]}
              ,z)["start"]()),q["moneyRays"]["length"]>0x0&&cc["tween"](q["moneyRays"][w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]])['to'](0.4,B)['to'](F+0x2,{
                'scale':q["MONEY_COIN_RAY_SCALE"]}
              ,j)["start"]();
            }
          }
          ()),this['ue'](),this['le'](w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]),this['fe'](W),this['de'](w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]),this['ve'](w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]);
        }
      }
      ,y["prototype"]['Se']=function(){
        var II=I5;
        var x={
        }
        ;
        x["distanceTravel"]=0x1e0;
        x["speedUpDistnace"]=0x17c;
        x["bwState"]=w["BIG_WIN_PRIZE_STATE"]["SUPER_MEGA_WIN"];
        var q=this,W=x;
        var F={
        }
        ;
        F["opacity"]=0xff;
        var b={
        }
        ;
        b["opacity"]=0x0;
        var J={
        }
        ;
        J["opacity"]=0x0;
        var E={
        }
        ;
        E["opacity"]=0xff;
        this['fi']["resetSystem"](),this['fi']["emissionRate"]=this["SMW_PARTICLE_EMISSION"],this['fi']["particleCount"]=this["SMW_PARTICLE_COUNT"],this["particleFx"]["resetSystem"](),this["particleFx"]["node"]["opacity"]=0xff,(function(){
          var IR=II;
          var U={
          }
          ;
          U["opacity"]=0xff;
          if(0x0===q["bigCircleRaysAnim"][0x0]["node"]["opacity"])for(var z=cc["tween"]()['to'](0.3,U),B=0x0;
          B<q["bigCircleRaysAnim"]["length"];
          B++)q["bigCircleRaysAnim"][B]["play"](),z["clone"](q["bigCircleRaysAnim"][B]["node"])["start"]();
        }
        ()),(function(){
          var IZ=II;
          for(var U=0x0,z=0x0;
          z<q["config"]["SUPER_MEGA_WIN_ROLL_DURATION"]["length"];
          z++)U+=q["config"]["SUPER_MEGA_WIN_ROLL_DURATION"][z];
          var B={
          }
          ;
          B["scale"]=0x1;
          var j={
          }
          ;
          j["easing"]=I["TweenEasingTypes"]["cubicOut"];
          var k={
          }
          ;
          k["scale"]=0x1;
          var g={
          }
          ;
          g["easing"]=I["TweenEasingTypes"]["cubicOut"];
          q["smwIngot"]&&cc["tween"](q["smwIngot"])['to'](0.4,B)['to'](U+0x5,{
            'scale':q["MONEY_COIN_RAY_SCALE"]}
          ,j)["start"](),q["moneyRays"]["length"]>0x0&&cc["tween"](q["moneyRays"][w["BIG_WIN_PRIZE_STATE"]["SUPER_MEGA_WIN"]])['to'](0.4,k)['to'](U+0x2,{
            'scale':q["MONEY_COIN_RAY_SCALE"]}
          ,g)["start"]();
        }
        ()),cc["tween"](q["bgEffectFirst"])['to'](0.8,F)['to'](0.8,b)["union"]()["repeatForever"]()["start"](),cc["tween"](q["bgEffectSecond"])['to'](0.8,J)['to'](0.8,E)["union"]()["repeatForever"]()["start"](),this['ue'](),this['le'](w["BIG_WIN_PRIZE_STATE"]["SUPER_MEGA_WIN"]),this['fe'](W),this['de'](w["BIG_WIN_PRIZE_STATE"]["SUPER_MEGA_WIN"]),this['ve'](w["BIG_WIN_PRIZE_STATE"]["SUPER_MEGA_WIN"]);
      }
      ,y["prototype"]['fe']=function(x){
        var IH=I5;
        var q=x["distanceTravel"],W=x["speedUpDistnace"],F=this["upperFrame"][x["bwState"]],b=this["lowerFrame"][x["bwState"]],J=F['y'],E=b['y'];
        var U={
        }
        ;
        U['y']=J+W;
        var z={
        }
        ;
        z['y']=J+q;
        var B={
        }
        ;
        B["easing"]=I["TweenEasingTypes"]["quarticOut"];
        var j={
        }
        ;
        j["opacity"]=0xff;
        var k={
        }
        ;
        k['y']=E-0xa0;
        var g={
        }
        ;
        g['y']=E-0xd2;
        var T={
        }
        ;
        T["easing"]=I["TweenEasingTypes"]["quarticOut"];
        var P={
        }
        ;
        P["opacity"]=0xff;
        cc["tween"](F)['to'](0.2,U)['to'](0x7,z,B)["start"](),cc["tween"](F)['to'](0.2,j)["start"](),cc["tween"](b)['to'](0.2,k)['to'](0x7,g,T)["start"](),cc["tween"](b)['to'](0.2,P)["start"]();
      }
      ,y["prototype"]['le']=function(x){
        var IG=I5;
        var q={
        }
        ;
        q['x']=-0x1c2;
        var W={
        }
        ;
        W["easing"]=I["TweenEasingTypes"]["quinticOut"];
        var F={
        }
        ;
        F['x']=0x1c2;
        var b={
        }
        ;
        b["easing"]=I["TweenEasingTypes"]["quinticOut"];
        cc["tween"](this["bgCloudUpperLeft"][x])['to'](0x6,q,W)["start"](),cc["tween"](this["bgCloudUpperRight"][x])['to'](0x6,F,b)["start"]();
      }
      ,y["prototype"]['de']=function(x,q){
        var IO=I5;
        if("uuQWy"==="uuQWy"){
          void 0x0===q&&(q=!0x1);
          var W=this["dragonChar"][x];
          var F={
          }
          ;
          F["scale"]=0x1;
          var b={
          }
          ;
          b["easing"]=I["TweenEasingTypes"]["cubicOut"];
          var J={
          }
          ;
          J["easing"]=I["TweenEasingTypes"]["cubicOut"];
          var E={
          }
          ;
          E["opacity"]=0xff;
          W['y']-=0xc8,q?cc["tween"](W)['to'](0.5,F,b)["start"]():W["scale"]=0x1,cc["tween"](W)['to'](0.5,{
            'y':W['y']+0xc8}
          ,J)["start"](),cc["tween"](W)['to'](0.3,E)["start"]();
        }
        else{
          return this['P'];
        }
      }
      ,y["prototype"]['ve']=function(x){
        var IC=I5;
        if("WxRXs"==="WxRXs"){
          var q=this["title"][x];
          var W={
          }
          ;
          W["scale"]=1.8;
          var F={
          }
          ;
          F["easing"]=I["TweenEasingTypes"]["cubicOut"];
          var b={
          }
          ;
          b["scale"]=1.38;
          var J={
          }
          ;
          J["scale"]=1.43;
          var E={
          }
          ;
          E["easing"]=I["TweenEasingTypes"]["cubicOut"];
          q["node"]["opacity"]=0xff,q["spriteFrame"]=this["titleSpriteFrameList"][x],cc["tween"](q["node"])['to'](0.3,W,F)['to'](0.3,b)['to'](0.2,J,E)["start"]();
        }
        else{
          var U=function(){
            var IY=IC;
            U["off"]("loaderror",z),z&&C();
          }
          ,z=function(B,j){
            var Ip=IC;
            U["off"]("load",U),z&&C(j,B);
          }
          ;
          return R["once"]("load",U),Z["once"]("loaderror",z),H["load"]();
        }
      }
      ,y["prototype"]['pe']=function(x){
        var IN=I5;
        void 0x0===x&&(x=0x0);
        var q={
        }
        ;
        q["opacity"]=0x0;
        var W=cc["tween"]()["delay"](x)['to'](0.3,q);
        W["clone"](this["title"][w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]]["node"])["start"](),W["clone"](this["bgCloudUpperLeft"][w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])["start"](),W["clone"](this["bgCloudUpperRight"][w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])["start"](),W["clone"](this["upperFrame"][w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])["start"](),W["clone"](this["lowerFrame"][w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])["start"](),W["clone"](this["dragonChar"][w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])["start"](),this["bwCoin"]&&this["bwMoney"]&&(W["clone"](this["bwCoin"])["start"](),W["clone"](this["bwMoney"])["start"]()),this["moneyRays"]["length"]>0x0&&W["clone"](this["moneyRays"][w["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])["start"]();
      }
      ,y["prototype"]['be']=function(x){
        var Iy=I5;
        if("KyLJH"==="fTBPb"){
          return this['xg'];
        }
        else{
          void 0x0===x&&(x=0x0);
          var q={
          }
          ;
          q["opacity"]=0x0;
          var W=cc["tween"]()["delay"](x)['to'](0.3,q);
          W["clone"](this["title"][w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]]["node"])["start"](),W["clone"](this["bgCloudUpperLeft"][w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]])["start"](),W["clone"](this["bgCloudUpperRight"][w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]])["start"](),W["clone"](this["upperFrame"][w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]])["start"](),W["clone"](this["lowerFrame"][w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]])["start"](),W["clone"](this["dragonChar"][w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]])["start"](),this["mwCoin"]&&this["mwMoney"]&&(W["clone"](this["mwCoin"])["start"](),W["clone"](this["mwMoney"])["start"]()),this["moneyRays"]["length"]>0x0&&W["clone"](this["moneyRays"][w["BIG_WIN_PRIZE_STATE"]["MEGA_WIN"]])["start"]();
        }
      }
      ,y["prototype"]['ue']=function(x){
        var Id=I5;
        var q={
        }
        ;
        q["scale"]=2.5;
        var W={
        }
        ;
        W["easing"]=I["TweenEasingTypes"]["quinticOut"];
        var F={
        }
        ;
        F["opacity"]=0x0;
        this["impactTransition"]["stopAllActions"](),this["impactTransition"]["opacity"]=0xff,this["impactTransition"]["scale"]=0x0,cc["tween"](this["impactTransition"])['to'](1.5,q,W)["start"](),cc["tween"](this["impactTransition"])["delay"](0.75)['to'](0.75,F)["call"](function(){
          x&&x();
        }
        )["start"]();
      }
      ,__decorate([Y(cc["Node"])],y["prototype"],"numberDisplayNodeHolder",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"bgEffectFirst",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"bgEffectSecond",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"fireworkParticle",void 0x0),__decorate([Y(cc["ParticleSystem"])],y["prototype"],"particleFx",void 0x0),__decorate([Y([cc["Node"]])],y["prototype"],"dragonChar",void 0x0),__decorate([Y([cc["Node"]])],y["prototype"],"moneyRays",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"bwMoney",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"bwCoin",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"mwMoney",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"mwCoin",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"smwIngot",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"impactConstant",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"colorGradient",void 0x0),__decorate([Y(cc["Animation"])],y["prototype"],"lightRaysAnim",void 0x0),__decorate([Y(cc["Node"])],y["prototype"],"impactTransition",void 0x0),__decorate([Y([cc["Node"]])],y["prototype"],"bgCloudUpperLeft",void 0x0),__decorate([Y([cc["Node"]])],y["prototype"],"bgCloudUpperRight",void 0x0),__decorate([Y([cc["Animation"]])],y["prototype"],"bigCircleRaysAnim",void 0x0),__decorate([Y([cc["Node"]])],y["prototype"],"upperFrame",void 0x0),__decorate([Y([cc["Node"]])],y["prototype"],"lowerFrame",void 0x0),__decorate([Y([cc["Sprite"]])],y["prototype"],"title",void 0x0),__decorate([C],y);
    }
    (S["default"]);
    A["default"]=p,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GBigWinController"]=module.exports;
}).call(this);
