// Extracted Cocos factory: AnimParticleSystem
// Factory parameters preserved; requires its original loader context.
(function(l,V,X){
  'use strict';
  var lz=lf;
  if(!cc["_RF"]["push"](V,"3142aQR/shASo2uVaU35yUL","AnimParticleSystem")){
    if("iXGbf"==="vSFto"){
      'use strict';
      if(!cc["_RF"]["push"](y,"6da04mFMhpNcpdeGLQM+RKD","GameEventHandler")){
        var Z={
        }
        ;
        Z["subscribeGameInfoUpdateEvent"]="subscribeUpdateGameInfoEvent";
        Z["subscribeGameLayoutInfoRequestEvent"]="subscribeGameLayoutInfoEvent";
        Z["subscribeGameConfigRequestEvent"]="subscribeGameConfigRequest";
        Z["subscribeGameConfigUpdateEvent"]="subscribeGameConfigUpdateRequest";
        Z["subscribeAudioPlayRateUpdateEvent"]="subscribeUpdateAudioPlayRateEvent";
        Z["subscribeInUIIdleStateStatusUpdateEvent"]="subscribeUIIdleStateEvent";
        Z["subscribeOperatorCurrencyFormatUpdateEvent"]="subscribeOperatorCurrencyFormatUpdate";
        Z["subscribeStoredGamesNameRequestEvent"]="subscribeGameNameRequestEvent";
        Z["emitGameStateChangedEvent"]="emitGameStateChange";
        Z["emitAutoplayStartedEvent"]="emitAutoplayStarted";
        Z["emitAutoplayStoppedEvent"]="emitAutoplayStopped";
        Z["emitErrorLogEvent"]="emitErrorLog";
        Z["emitUIBlockEvent"]="emitBlockUIEvent";
        Z["addGamePausedEventCallback"]="setGamePauseEventCallback";
        Z["addGameResumedEventCallback"]="setGameResumeEventCallback";
        Z["addTransactionInfoChangedEventCallback"]="setTransactionInfoChangedCallback";
        Z["removeTransactionInfoChangedEventCallback"]="removeTransactionInfoChangedCallback";
        Z["addUIBlockEventCallback"]="setGamePlayUIBlockEventCallback";
        Z["addInUIIdleStateCallback"]="setInUIIdleStateCallback";
        Z["subscribeSessionSocketErrorEvent"]="subscribeOperationSocketErrorEvent";
        Z["subscribeSessionSocketConnectedEvent"]="subscribeOperationSocketConnectedEvent";
        Z["subscribeSessionSocketConnectionStatusRequestEvent"]="subscribeOperationSocketConnectionStatusRequestEvent";
        var Y=f["get"]("bvframework")["GameEventHandler"],p=Z,N=N({
        }
        ,Y);
        for(var y in(I["keys"](p)["forEach"](function(d){
          N[p[d]]=N[d];
        }
        ),N["emitGameWinAnnouncement"]=function(){
        }
        ,N))R["exports"][y]=N[y];
        Z["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
      }
    }
    else{
      X["__esModule"]=!0x0,X["default"]=void 0x0;
      var A={
      }
      ;
      A["LINEAR"]=0x0;
      A["GRAVITY"]=0x1;
      var M={
      }
      ;
      M["None"]=0x0;
      M["EaseIn"]=0x1;
      M["EaseOut"]=0x2;
      M["EaseInOut"]=0x3;
      M["EaseSineIn"]=0x4;
      M["EaseSineOut"]=0x5;
      M["EaseSineInOut"]=0x6;
      M["EaseCubicActionIn"]=0x7;
      M["EaseCubicActionOut"]=0x8;
      M["EaseCubicActionInOut"]=0x9;
      M["EaseQuinticActionIn"]=0xa;
      M["EaseQuinticActionOut"]=0xb;
      M["EaseQuinticActionInOut"]=0xc;
      M["EaseCircleActionIn"]=0xd;
      M["EaseCircleActionOut"]=0xe;
      M["EaseCircleActionInOut"]=0xf;
      M["EaseElasticIn"]=0x10;
      M["EaseElasticOut"]=0x11;
      M["EaseElasticInOut"]=0x12;
      M["EaseQuadraticActionIn"]=0x13;
      M["EaseQuadraticActionOut"]=0x14;
      M["EaseQuadraticActionInOut"]=0x15;
      M["EaseQuarticActionIn"]=0x16;
      M["EaseQuarticActionOut"]=0x17;
      M["EaseQuarticActionInOut"]=0x18;
      M["EaseExponentialIn"]=0x19;
      M["EaseExponentialOut"]=0x1a;
      M["EaseExponentialInOut"]=0x1b;
      M["EaseBackIn"]=0x1c;
      M["EaseBackOut"]=0x1d;
      M["EaseBackInOut"]=0x1e;
      M["EaseBounceIn"]=0x1f;
      M["EaseBounceOut"]=0x20;
      M["EaseBounceInOut"]=0x21;
      var w=l("AnimParticleSystemUtils"),Q=cc["Enum"](A),S=[void 0x0,{
        'proto':cc["easeIn"],'needParam':!0x0}
      ,{
        'proto':cc["easeOut"],'needParam':!0x0}
      ,{
        'proto':cc["easeInOut"],'needParam':!0x0}
      ,{
        'proto':cc["easeSineIn"]}
      ,{
        'proto':cc["easeSineOut"]}
      ,{
        'proto':cc["easeSineInOut"]}
      ,{
        'proto':cc["easeCubicActionIn"]}
      ,{
        'proto':cc["easeCubicActionOut"]}
      ,{
        'proto':cc["easeCubicActionInOut"]}
      ,{
        'proto':cc["easeQuinticActionIn"]}
      ,{
        'proto':cc["easeQuinticActionOut"]}
      ,{
        'proto':cc["easeQuinticActionInOut"]}
      ,{
        'proto':cc["easeCircleActionIn"]}
      ,{
        'proto':cc["easeCircleActionOut"]}
      ,{
        'proto':cc["easeCircleActionInOut"]}
      ,{
        'proto':cc["easeElasticIn"],'needParam':!0x0}
      ,{
        'proto':cc["easeElasticOut"],'needParam':!0x0}
      ,{
        'proto':cc["easeElasticInOut"],'needParam':!0x0}
      ,{
        'proto':cc["easeQuadraticActionIn"]}
      ,{
        'proto':cc["easeQuadraticActionOut"]}
      ,{
        'proto':cc["easeQuadraticActionInOut"]}
      ,{
        'proto':cc["easeQuarticActionIn"]}
      ,{
        'proto':cc["easeQuarticActionOut"]}
      ,{
        'proto':cc["easeQuarticActionInOut"]}
      ,{
        'proto':cc["easeExponentialIn"]}
      ,{
        'proto':cc["easeExponentialOut"]}
      ,{
        'proto':cc["easeExponentialInOut"]}
      ,{
        'proto':cc["easeBackIn"]}
      ,{
        'proto':cc["easeBackOut"]}
      ,{
        'proto':cc["easeBackInOut"]}
      ,{
        'proto':cc["easeBounceIn"]}
      ,{
        'proto':cc["easeBounceOut"]}
      ,{
        'proto':cc["easeBounceInOut"]}
      ],f=cc["Enum"](M),I=!0x1,R=cc["Class"]({
        'extends':cc["Component"],'properties':{
          'particlePrefab':{
            'type':cc["Prefab"],'tooltip':!0x1,'default':void 0x0}
          ,'duration':{
            'type':cc["Float"],'tooltip':!0x1,'default':-0x1}
          ,'emissionRate':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x14,'min':0.1}
          ,'life':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x1,'min':0.1}
          ,'lifeVar':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x0}
          ,'particleCount':{
            'type':cc["Integer"],'tooltip':!0x1,'default':0xa,'min':0x1}
          ,'particleMovementEasing':{
            'type':f,'tooltip':!0x1,'default':f["None"]}
          ,'particleMovementParam':{
            'visible':function(){
              var lB=lz;
              var Z;
              return!0x0===(null==(Z=S[this["particleMovementEasing"]])?void 0x0:Z["needParam"]);
            }
            ,'type':cc["Float"],'tooltip':!0x1,'default':0x0,'min':0x0}
          ,'startColor':{
            'tooltip':!0x1,'default':cc["Color"]["WHITE"]}
          ,'startColorVar':{
            'tooltip':!0x1,'default':cc["Color"]["BLACK"]}
          ,'endColor':{
            'tooltip':!0x1,'default':cc["Color"]["WHITE"]}
          ,'endColorVar':{
            'tooltip':!0x1,'default':cc["Color"]["BLACK"]}
          ,'colorDelayRatio':{
            'visible':function(){
              var lj=lz;
              return!this["startColor"]["equals"](this["endColor"])||!this["startColorVar"]["equals"](this["endColorVar"]);
            }
            ,'type':cc["Float"],'tooltip':!0x1,'range':[0x0,0x1,0.01],'default':0x0}
          ,'colorEasing':{
            'visible':function(){
              var lk=lz;
              return!this["startColor"]["equals"](this["endColor"])||!this["startColorVar"]["equals"](this["endColorVar"]);
            }
            ,'type':f,'tooltip':!0x1,'default':f["None"]}
          ,'colorEasingParam':{
            'visible':function(){
              var lg=lz;
              if("mGuyC"==="VApsD"){
                var H=this["getItemAtIndex"](V);
                if(H){
                  var G=this["symbolSize"]["height"],O=0.5*(H["symbolRow"]-this["functionalRow"])*G,C=(S-H["positionIndex"])*G;
                  this["changePositionY"](O-H["node"]['y']-C);
                }
                else this["reloadItemsToIndex"](A);
              }
              else{
                var Z;
                return!0x0===(null==(Z=S[this["colorEasing"]])?void 0x0:Z["needParam"]);
              }
            }
            ,'type':cc["Float"],'tooltip':!0x1,'default':0x0,'min':0x0}
          ,'startAlpha':{
            'type':cc["Float"],'tooltip':!0x1,'default':0xff,'min':0x0}
          ,'startAlphaVar':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x0}
          ,'endAlpha':{
            'type':cc["Float"],'tooltip':!0x1,'default':0xff,'min':0x0}
          ,'endAlphaVar':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x0}
          ,'alphaDelayRatio':{
            'visible':function(){
              var lT=lz;
              return this["startAlpha"]!==this["endAlpha"]||this["startAlphaVar"]!==this["endAlphaVar"];
            }
            ,'type':cc["Float"],'tooltip':!0x1,'range':[0x0,0x1,0.01],'default':0x0}
          ,'alphaEasing':{
            'visible':function(){
              var lu=lz;
              if("hOUSe"==="hOUSe"){
                return this["startAlpha"]!==this["endAlpha"]||this["startAlphaVar"]!==this["endAlphaVar"];
              }
              else{
                this["soundEnable"]&&this['Sp']["emit"]("Game.PlayUISound",M["WALLET_COUNTING_ABOVE"]);
              }
            }
            ,'type':f,'tooltip':!0x1,'default':f["None"]}
          ,'alphaEasingParam':{
            'visible':function(){
              var lr=lz;
              var Z;
              return!0x0===(null==(Z=S[this["alphaEasing"]])?void 0x0:Z["needParam"]);
            }
            ,'type':cc["Float"],'tooltip':!0x1,'default':0x0,'min':0x0}
          ,'speed':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x0}
          ,'speedVar':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x0}
          ,'angle':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x5a}
          ,'angleVar':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x14}
          ,'startScale':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x1}
          ,'startScaleVar':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x0}
          ,'endScale':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x1}
          ,'endScaleVar':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x0}
          ,'endScaleIsFactor':{
            'visible':function(){
              var la=lz;
              if("NtqZt"==="NtqZt"){
                return this["startScale"]!==this["endScale"]||this["startScaleVar"]!==this["endScaleVar"];
              }
              else{
                void 0x0===Q&&(S=0x0);
                var Z={
                }
                ;
                Z["opacity"]=0x0;
                var H=cc["tween"]()["delay"](f)['to'](0.3,Z);
                H["clone"](this["title"][Q["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]]["node"])["start"](),H["clone"](this["bgCloudUpperLeft"][I["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])["start"](),H["clone"](this["bgCloudUpperRight"][R["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])["start"](),H["clone"](this["upperFrame"][Z["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])["start"](),H["clone"](this["lowerFrame"][H["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])["start"](),H["clone"](this["dragonChar"][G["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])["start"](),this["bwCoin"]&&this["bwMoney"]&&(H["clone"](this["bwCoin"])["start"](),H["clone"](this["bwMoney"])["start"]()),this["moneyRays"]["length"]>0x0&&H["clone"](this["moneyRays"][O["BIG_WIN_PRIZE_STATE"]["BIG_WIN"]])["start"]();
              }
            }
            ,'default':!0x1}
          ,'scaleDelayRatio':{
            'visible':function(){
              var lP=lz;
              if("mmDUg"!=="mmDUg"){
                this["spinButtonController"]=M;
              }
              else{
                return this["startScale"]!==this["endScale"]||this["startScaleVar"]!==this["endScaleVar"];
              }
            }
            ,'type':cc["Float"],'tooltip':!0x1,'range':[0x0,0x1,0.01],'default':0x0}
          ,'scaleEasing':{
            'visible':function(){
              var li=lz;
              return this["startScale"]!==this["endScale"]||this["startScaleVar"]!==this["endScaleVar"];
            }
            ,'type':f,'tooltip':!0x1,'default':f["None"]}
          ,'scaleEasingParam':{
            'visible':function(){
              var lL=lz;
              var Z;
              return!0x0===(null==(Z=S[this["scaleEasing"]])?void 0x0:Z["needParam"]);
            }
            ,'type':cc["Float"],'tooltip':!0x1,'default':0x0,'min':0x0}
          ,'startSpin':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x0}
          ,'startSpinVar':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x0}
          ,'endSpin':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x0}
          ,'endSpinVar':{
            'type':cc["Float"],'tooltip':!0x1,'default':0x0}
          ,'endSpinLocked':{
            'visible':function(){
              var V0=lz;
              if("dzLZK"!=="jKdlS"){
                return 0x0!==this["startSpinVar"];
              }
              else{
                V["cleanup"](),X&&A();
              }
            }
            ,'default':!0x1}
          ,'spinDelayRatio':{
            'visible':function(){
              var V1=lz;
              return this["startSpin"]!==this["endSpin"]||this["startSpinVar"]!==this["endSpinVar"];
            }
            ,'type':cc["Float"],'tooltip':!0x1,'range':[0x0,0x1,0.01],'default':0x0}
          ,'spinEasing':{
            'visible':function(){
              var V2=lz;
              return this["startSpin"]!==this["endSpin"]||this["startSpinVar"]!==this["endSpinVar"];
            }
            ,'type':f,'tooltip':!0x1,'default':f["None"]}
          ,'spinEasingParam':{
            'visible':function(){
              var V3=lz;
              var Z;
              return!0x0===(null==(Z=S[this["spinEasing"]])?void 0x0:Z["needParam"]);
            }
            ,'type':cc["Float"],'tooltip':!0x1,'default':0x0,'min':0x0}
          ,'sourcePos':{
            'tooltip':!0x1,'default':cc['v2'](0x0,0x0)}
          ,'sourcePosVar':{
            'tooltip':!0x1,'default':cc['v2'](0x0,0x0)}
          ,'emitterMode':{
            'tooltip':!0x1,'default':Q["LINEAR"],'type':Q}
          ,'gravityVec':{
            'visible':function(){
              var V4=lz;
              return this["emitterMode"]===Q["GRAVITY"];
            }
            ,'tooltip':!0x1,'default':cc['v2'](0x0,0x0)}
          ,'gravityVecVar':{
            'visible':function(){
              var V5=lz;
              return this["emitterMode"]===Q["GRAVITY"];
            }
            ,'tooltip':!0x1,'default':cc['v2'](0x0,0x0)}
          ,'nodePool':{
            'visible':!0x1,'get':function(){
              var V6=lz;
              if("BrhTC"!=="daRYf"){
                return this['u']||(this['u']=new cc["NodePool"]("AnimParticleSystemPoolHandler")),this['u'];
              }
              else{
                M();
              }
            }
          }
          ,'l':[]}
        ,'resetSystem':function(Z){
          var V7=lz;
          void 0x0===Z&&(Z=!0x0),Z&&this["stopSystem"](!0x0);
          var H=0x1/this["emissionRate"];
          this["unschedule"](this['_']);
          var G=this["duration"];
          0x0!==G&&(this["schedule"](this['_'],H),G>0x0&&(this["unschedule"](this["stopSystem"]),this["scheduleOnce"](this["stopSystem"],G)));
        }
        ,'stopSystem':function(Z){
          var V8=lz;
          if("BTtRg"!=="EWYdd"){
            var H=this;
            void 0x0===Z&&(Z=!0x1),this["unschedule"](this['_']),this["unschedule"](this["stopSystem"]),!0x0===Z&&(this['l']["forEach"](function(G){
              var V9=V8;
              if("tfzuf"==="dtMPt"){
                var O=this['kg'],C=this['xg'];
                (O===V["AUTOSPIN"]||O!==X["DISABLED"]&&C!==A["STOPPED"])&&this["onPlayMouseOverEffect"]&&this["onPlayMouseOverEffect"]();
              }
              else{
                G["stopAllActions"](),H["nodePool"]["put"](G);
              }
            }
            ),this['l']=[]);
          }
          else{
            this['In']&&(this['Nn'](A)?!this["isHovered"]&&S["prototype"]["mouseHovered"]["call"](this,M):this["isHovered"]&&X["prototype"]["mouseLeave"]["call"](this,w));
          }
        }
        ,'_':function(){
          var Vv=lz;
          if(!(this['l']["length"]>=this["particleCount"])){
            if("mowbE"==="mowbE"){
              var Z=this["nodePool"]["get"]();
              Z||(Z=cc["instantiate"](this["particlePrefab"])),this['p'](Z),Z["getComponent"](cc["Animation"])["play"]();
            }
            else{
              var H,G,O,C,Y=R['x'],p=Z['y'];
              return 0x0!==H?(H=Y+G['dy']*O,G=p-C['dx']*Y,O=Y+p['dy']*N,C=p-y['dx']*d):(H=O=Y+x["dmx"]*q,G=C=p+W["dmy"]*Y),[H,G,O,C];
            }
          }
        }
        ,'getLife':function(Z,H){
          var VK=lz;
          return(0x0,w["getRandomFromRange"])(Z,H);
        }
        ,'getSpeed':function(Z,H){
          var VD=lz;
          if("pmBjQ"!=="pmBjQ"){
            S["symbolIndex"]<0x0?M["node"]["destroy"]():(this['Fe']||(X["callEnqueuePaySelectCallback"](),w["callEnqueueWildItemCallback"]()),Q["nodePoolHandler"]["enqueueReusableItem"](S["node"],this["slotItemNodeName"]));
          }
          else{
            return(0x0,w["getRandomFromRange"])(Z,H);
          }
        }
        ,'getEmissionAngle':function(Z,H){
          var Vm=lz;
          return(0x0,w["getRandomFromRange"])(Z,H);
        }
        ,'getSourceStartScale':function(Z,H){
          var Vl=lz;
          return(0x0,w["getRandomFromRange"])(Z,H);
        }
        ,'getSourceStartSpinAngle':function(Z,H){
          var VV=lz;
          return(0x0,w["getRandomFromRange"])(Z,H);
        }
        ,'getSourceStartAlpha':function(Z,H){
          var VX=lz;
          return(0x0,w["getRandomFromRange"])(Z,H);
        }
        ,'getSourceStartColor':function(Z,H){
          var VA=lz;
          return H["equals"](cc["Color"]["BLACK"])?Z:new cc["Color"]((0x0,w["getRandomFromRange"])(Z["getR"](),H["getR"]()),(0x0,w["getRandomFromRange"])(Z["getG"](),H["getG"]()),(0x0,w["getRandomFromRange"])(Z["getB"](),H["getB"]()));
        }
        ,'getSourceStartPosition':function(Z,H){
          var Vo=lz;
          if("qCgPT"!=="TJXce"){
            return cc['v2']((0x0,w["getRandomFromRange"])(Z['x'],H['x']),(0x0,w["getRandomFromRange"])(Z['y'],H['y']));
          }
          else{
            this["node"]["active"]=!0x1;
          }
        }
        ,'getSourceEndScale':function(Z,H,G,O){
          var VM=lz;
          return(O?Z:0x1)*(0x0,w["getRandomFromRange"])(H,G);
        }
        ,'getSourceEndSpinAngle':function(Z,H,G,O){
          var Vs=lz;
          return O?Z:(0x0,w["getRandomFromRange"])(H,G);
        }
        ,'getSourceEndAlpha':function(Z,H,G){
          var Vw=lz;
          if("yUxzs"==="yUxzs"){
            return(0x0,w["getRandomFromRange"])(H,G);
          }
          else{
            var O;
            this['yt']=this["progressBarNumberNode"]["getComponent"]("NumberDisplayController"),this['Ct']=null===(O=this["fsWonNumberDisplayNode"])||void 0x0===O?void 0x0:O["getComponent"]("NumberDisplayController"),this["extraInitialization"](),this['lt']();
          }
        }
        ,'getSourceEndColor':function(Z,H,G){
          var VQ=lz;
          return G["equals"](cc["Color"]["BLACK"])?H:new cc["Color"]((0x0,w["getRandomFromRange"])(H["getR"](),G["getR"]()),(0x0,w["getRandomFromRange"])(H["getG"](),G["getG"]()),(0x0,w["getRandomFromRange"])(H["getB"](),G["getB"]()));
        }
        ,'getSourceEndPositionLinear':function(Z,H,G,O){
          var VS=lz;
          if("mNUoZ"==="mNUoZ"){
            var C=Math["cos"](G/0xb4*Math['PI'])*H*O,Y=Math["sin"](G/0xb4*Math['PI'])*H*O;
            return cc['v2'](Z['x']+C,Z['y']+Y);
          }
          else{
            this["clickTarget"]=void 0x0,this["timer"]=void 0x0;
          }
        }
        ,'getSourceEndPositionGravity':function(Z,H,G,Y,N,x){
          var Vf=lz;
          var q=Math["cos"](G/0xb4*Math['PI'])*H*Y,W=Math["sin"](G/0xb4*Math['PI'])*H*Y,F=(0x0,w["getRandomFromRange"])(N['x'],x['x']),J=(0x0,w["getRandomFromRange"])(N['y'],x['y']),E=Z['x']+q/0x3,U=Z['y']+W/0x3,z=Z['x']+q/0x3*0x2,B=Z['y']+W/0x3*0x2,j=Z['x']+q,k=Z['y']+W,T=0x3c*Y/0x3,P=(0x0,w["getAccelerationDistance"])(F,T),L=(0x0,w["getAccelerationDistance"])(J,T),v0=0x2*T,v1=(0x0,w["getAccelerationDistance"])(F,v0),v2=(0x0,w["getAccelerationDistance"])(J,v0),v3=0x3*T,v4=(0x0,w["getAccelerationDistance"])(F,v3),v5=(0x0,w["getAccelerationDistance"])(J,v3),v6=j>0x0?0x1:-0x1;
          return[cc['v2'](E-P*v6,U-L),cc['v2'](z-v1*v6,B-v2),cc['v2'](j-v4*v6,k-v5)];
        }
        ,'getMoveAction':function(Z,H,G,O,C){
          var Vn=lz;
          var Y=cc["moveTo"](G,H);
          return O?Y["easing"](O(C)):Y;
        }
        ,'getBezierAction':function(Z,H,G,O,C){
          var VI=lz;
          var Y=cc["bezierTo"](G,H);
          return O?Y["easing"](O(C)):Y;
        }
        ,'getScaleAction':function(Z,H,G,O,C,Y){
          var VR=lz;
          if("bVPcq"==="RhPcS"){
            M["clearClickCallback"]();
          }
          else{
            if(!C)return 0x0===O?cc["scaleTo"](G,H):cc["sequence"](cc["delayTime"](O*G),cc["scaleTo"](G-O*G,H));
            var p=C(Y);
            return 0x0===O?cc["scaleTo"](G,H)["easing"](p):cc["sequence"](cc["delayTime"](O*G),cc["scaleTo"](G-O*G,H)["easing"](p));
          }
        }
        ,'getRotateAction':function(Z,H,G,O,C,Y){
          var VZ=lz;
          if("MkxcH"==="MkxcH"){
            if(!C)return 0x0===O?cc["rotateTo"](G,-H):cc["sequence"](cc["delayTime"](O*G),cc["rotateTo"](G-O*G,-H));
            var p=C(Y);
            return 0x0===O?cc["rotateTo"](G,-H)["easing"](p):cc["sequence"](cc["delayTime"](O*G),cc["rotateTo"](G-O*G,-H)["easing"](p));
          }
          else{
            'use strict';
            if(!cc["_RF"]["push"](X,"bd0a1JELztCYqizHJtWld7o","APIEncryptor")){
              var N=N["get"]("common")["APIEncryptor"];
              for(var y in N)w["exports"][y]=N[y];
              Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
            }
          }
        }
        ,'getFadeAction':function(Z,H,G,O,C,Y){
          var VH=lz;
          if(!C)return 0x0===O?cc["fadeTo"](G,H):cc["sequence"](cc["delayTime"](O*G),cc["fadeTo"](G-O*G,H));
          var p=C(Y);
          return 0x0===O?cc["fadeTo"](G,H)["easing"](p):cc["sequence"](cc["delayTime"](O*G),cc["fadeTo"](G-O*G,H)["easing"](p));
        }
        ,'getTintAction':function(Z,H,G,O,C,Y){
          var VG=lz;
          if(!C)return 0x0===O?cc["tintTo"](G,H):cc["sequence"](cc["delayTime"](O*G),cc["tintTo"](G-O*G,H));
          var p=C(Y);
          return 0x0===O?cc["tintTo"](G,H)["easing"](p):cc["sequence"](cc["delayTime"](O*G),cc["tintTo"](G-O*G,H)["easing"](p));
        }
        ,'onDestroy':function(){
          var VO=lz;
          this["nodePool"]["clear"]();
        }
        ,'p':function(Z){
          var VC=lz;
          var H=this,G=this["getLife"](this["life"],this["lifeVar"]),Y=this["getSourceStartPosition"](this["sourcePos"],this["sourcePosVar"]);
          Z["setPosition"](Y);
          var N=this["getSpeed"](this["speed"],this["speedVar"]),x=this["getEmissionAngle"](this["angle"],this["angleVar"]),q=[];
          if(this["emitterMode"]===Q["LINEAR"]){
            var W,F=this["getSourceEndPositionLinear"](Y,N,x,G);
            q["push"](this["getMoveAction"](Z["position"],F,G,null==(W=S[this["particleMovementEasing"]])?void 0x0:W["proto"],this["particleMovementEasingParam"]));
          }
          else if(this["emitterMode"]===Q["GRAVITY"]){
            var J,E=this["getSourceEndPositionGravity"](Y,N,x,G,this["gravityVec"],this["gravityVecVar"]);
            q["push"](this["getBezierAction"](Z["position"],E,G,null==(J=S[this["particleMovementEasing"]])?void 0x0:J["proto"],this["particleMovementEasingParam"]));
          }
          var U,z=Z["scale"]=this["getSourceStartScale"](this["startScale"],this["startScaleVar"]),B=this["getSourceEndScale"](z,this["endScale"],this["endScaleVar"],this["endScaleIsFactor"]);
          z!==B&&this["scaleDelayRatio"]<0x1&&q["push"](this["getScaleAction"](z,B,G,this["scaleDelayRatio"],null==(U=S[this["scaleEasing"]])?void 0x0:U["proto"],this["scaleEasingParam"]));
          var j,k=Z["angle"]=this["getSourceStartSpinAngle"](-this["startSpin"],-this["startSpinVar"]),T=this["getSourceEndSpinAngle"](k,-this["endSpin"],-this["endSpinVar"],this["endSpinLocked"]);
          k!==T&&this["spinDelayRatio"]<0x1&&q["push"](this["getRotateAction"](k,T,G,this["spinDelayRatio"],null==(j=S[this["spinEasing"]])?void 0x0:j["proto"],this["spinEasingParam"]));
          var P,L=Z["opacity"]=this["getSourceStartAlpha"](this["startAlpha"],this["startAlphaVar"]),v0=this["getSourceEndAlpha"](L,this["endAlpha"],this["endAlphaVar"]);
          if(L!==v0&&this["alphaDelayRatio"]<0x1&&q["push"](this["getFadeAction"](L,v0,G,this["alphaDelayRatio"],null==(P=S[this["alphaEasing"]])?void 0x0:P["proto"],this["alphaEasingParam"])),!(this["startColor"]["equals"](cc["Color"]["WHITE"])&&this["startColorVar"]["equals"](cc["Color"]["BLACK"])&&this["endColor"]["equals"](cc["Color"]["WHITE"])&&this["endColorVar"]["equals"](cc["Color"]["BLACK"]))){
            if("qkPyV"!=="qkPyV"){
              this['Sp']["emit"]("Game.TransactionInfoChanged",M);
            }
            else{
              var v1,v2=Z["color"]=this["getSourceStartColor"](this["startColor"],this["startColorVar"]),v3=this["getSourceEndColor"](v2,this["endColor"],this["endColorVar"]);
              !v2["equals"](v3)&&this["colorDelayRatio"]<0x1&&q["push"](this["getTintAction"](v2,v3,G,this["colorDelayRatio"],null==(v1=S[this["colorEasing"]])?void 0x0:v1["proto"],this["colorEasingParam"]));
            }
          }
          var v4,v5=q["length"];
          v5>0x1?v4=cc["sequence"](cc["spawn"](q),cc["callFunc"](function(){
            H['m'](Z);
          }
          ,this)):0x1===v5&&(v4=cc["sequence"](q[0x0],cc["callFunc"](function(){
            H['m'](Z);
          }
          ,this))),this['l']["push"](Z),this["node"]["addChild"](Z),Z["runAction"](v4);
        }
        ,'S':function(Z,H){
          var VY=lz;
          if("peeTC"==="WIeZd"){
            var G=this;
            this['xy'](this['jy']["bind"](this)),S["spawnCallback"](this['Wy']["bind"](this,M,X),this['Fy']["bind"](this,w,Q,S))(function(){
              G['Vy']();
            }
            );
          }
          else{
            return I||(I=!0x0),0.5*Z*H*H;
          }
        }
        ,'m':function(Z){
          var Vp=lz;
          var H=this['l'],G=H["indexOf"](Z);
          G>-0x1&&H["splice"](G,0x1),this["nodePool"]["put"](Z);
        }
      }
      );
      X["default"]=R,V["exports"]=X["default"],cc["_RF"]["pop"]();
    }
  }
}
);
