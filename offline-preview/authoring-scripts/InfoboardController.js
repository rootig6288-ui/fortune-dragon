// Restored from the original Cocos module factory: InfoboardController
(function(){
var V=require;
var X=module;
var A=exports;

  'use strict';
  var N8=lf;
  if(!cc["_RF"]["push"](X,"f80a7TW4u5Od6QBc2ELwQeh","InfoboardController")){
    var M={
    }
    ;
    M["value"]=!0x0;
    Object["defineProperty"](A,"__esModule",M),A["InfoBoardState"]=A["InfoBoardType"]=void 0x0;
    var w,Q,S=require("./InfoboardMessageController"),I=require("./SpaceBarInterrupter"),R=require("./CameraEffect"),Z=require("./Utils"),H=require("./AudioManager"),G=require("./GeneralAudio"),O=require("./VoxHandler");
    (function(y){
      var N9=N8;
      if("YVFQu"!=="JqcqN"){
        y[y["SMALL_WIN"]=0x0]="SMALL_WIN",y[y["MEDIUM_WIN"]=0x1]="MEDIUM_WIN",y[y["BIG_WIN"]=0x2]="BIG_WIN",y[y["NONE"]=0x3]="NONE";
      }
      else{
        M();
      }
    }
    (w=A["InfoBoardType"]||(A["InfoBoardType"]={
    }
    )),function(y){
      var Nv=N8;
      y[y["SHOWING_MESSAGE"]=0x0]="SHOWING_MESSAGE",y[y["SHOWING_WIN"]=0x1]="SHOWING_WIN",y[y["SHOWING_ROLL"]=0x2]="SHOWING_ROLL";
    }
    (Q=A["InfoBoardState"]||(A["InfoBoardState"]={
    }
    )));
    var C=cc["_decorator"],Y=C["ccclass"],p=C["property"],N=function(y){
      var ND=N8;
      function x(){
        var NK=m;
        var q=null!==y&&y["apply"](this,arguments)||this;
        return q["numberDisplayNode"]=void 0x0,q["infoboardMessageController"]=void 0x0,q["winDisplay"]=void 0x0,q["backgrounds"]=[],q["imageMasks"]=[],q["multiplierNumberHolder"]=void 0x0,q["bwCoinStageNode"]=void 0x0,q["bwRedEnvelopeStageNode"]=void 0x0,q["mwCoinStageNode"]=void 0x0,q["mwIngotStageNode"]=void 0x0,q["swStage1Node"]=void 0x0,q["coinAnim"]=void 0x0,q["redGlowAnim"]=void 0x0,q["coinExplosionAnim"]=void 0x0,q["mbCoinDropAnimation"]=void 0x0,q["sHorizentalGlowNode"]=void 0x0,q["mbHorizentalGlowNode"]=void 0x0,q['ir']=[],q['sr']=[],q['er']=0x0,q['Ds']=void 0x0,q['nr']=void 0x0,q['or']=void 0x0,q['cr']=void 0x0,q['rr']=void 0x0,q['hr']=0x1,q;
      }
      return __extends(x,y),x["prototype"]["init"]=function(){
        var Nm=ND;
        if("CBaXA"!=="syiHd"){
          this['ir']["length"]=0x0,this["infoboardMessageController"]["initNumberDisplayNodeEvent"]();
          var q=0x258-this['rr']["getOriginalSize"]()["width"];
          this["infoboardMessageController"]["setNumberDisplayNodeWidth"](q),this['ar']();
        }
        else{
          this["normalSpriteFrame"]=void 0x0,this["blurSpriteFrame"]=void 0x0,this["visible"]=!0x0,M["prototype"]["unuse"]["call"](this);
        }
      }
      ,x["prototype"]["setLocalizedSprites"]=function(q){
        var Nl=ND;
        this['ir']["length"]=0x0,this['sr']["length"]=0x0,this['ir']["push"](q["getSpriteFrame"]("info_1"),q["getSpriteFrame"]("info_2"),q["getSpriteFrame"]("info_3"),q["getSpriteFrame"]("info_4")),this['sr']["push"](q["getSpriteFrame"]("info_5"));
      }
      ,x["prototype"]["setLocalizedWinAndTotalWinSprites"]=function(q){
        var NV=ND;
        var W=q["getSpriteFrame"]("info_win"),F=this['rr']=q["getSpriteFrame"]("info_tw");
        this["infoboardMessageController"]["setLocalizedSpriteFrame"](W,F);
      }
      ,x["prototype"]["getMultiplierHolder"]=function(){
        var NX=ND;
        return this["multiplierNumberHolder"];
      }
      ,Object["defineProperty"](x["prototype"],"infoboardState",{
        'get':function(){
          return this['Ds'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),x["prototype"]["resetInfoboard"]=function(q,W,F){
        var NA=ND;
        void 0x0===q&&(q=!0x1),void 0x0===W&&(W=0x0),void 0x0===F&&(F=!0x1),(this['nr']!==q||this['Ds']===Q["SHOWING_WIN"])&&(this['nr']=q,this['ar'](),this["backgrounds"][w["SMALL_WIN"]]["opacity"]=0xff,this["imageMasks"][w["SMALL_WIN"]]["opacity"]=0xff,this["backgrounds"][w["MEDIUM_WIN"]]["runAction"](cc["fadeOut"](0.1)),this["imageMasks"][w["MEDIUM_WIN"]]["runAction"](cc["fadeOut"](0.1)),this["backgrounds"][w["BIG_WIN"]]["runAction"](cc["fadeOut"](0.1)),this["imageMasks"][w["BIG_WIN"]]["runAction"](cc["fadeOut"](0.1)),this['Ds']!==Q["SHOWING_ROLL"]&&this["infoboardMessageController"]["clearNumberRoll"](),this['Ds']===Q["SHOWING_MESSAGE"]&&this["infoboardMessageController"]["clear"](!0x0),this["infoboardMessageController"]["clearDisplayNumber"](),this["infoboardMessageController"]["setTotalAndWinText"](!0x1,!0x1),this['ur'](q,W,F));
      }
      ,x["prototype"]['ur']=function(q,W,F){
        var No=ND;
        var b=this;
        void 0x0===W&&(W=0x0),void 0x0===F&&(F=!0x1),this["infoboardMessageController"]["unscheduleRandomSpriteTips"]();
        var J=function(){
          var NM=No;
          if("YEpnq"!=="YEpnq"){
            w&&Q["playWalletCountingAboveSfx"]();
            var z=S["toDecimalWithExp"](C&&Q["balance"]||I,0x2);
            R["settingInfoFooter"]["updateBalance"](void 0x0,z,Z),H['Rb']({
              'balance':z}
            );
          }
          else{
            var U=q?b['sr']:b['ir'];
            b["infoboardMessageController"]["setSprites"](U),F&&(b["infoboardMessageController"]["sprite"]["spriteFrame"]=void 0x0),b["infoboardMessageController"]["playScheduleRandomSpriteTips"](),b["infoboardMessageController"]["showInfoboardMessage"](),b['Ds']=Q["SHOWING_MESSAGE"];
          }
        }
        ,E=this['or'];
        this['or']=void 0x0,E&&E(),W>0x0?this['or']=Z["delayCallback"](W)(J):J();
      }
      ,x["prototype"]["playWin"]=function(q,W,F,b,J){
        var Nw=ND;
        var E=function(){
          var Ns=m;
          if("qxdFC"==="qxdFC"){
            J&&J();
          }
          else{
            return this['y_'];
          }
        }
        ;
        switch(this['ar'](),q){
          case w["SMALL_WIN"]:this["infoboardMessageController"]["clearNumberRoll"](),this["winDisplay"]["active"]=!0x1,this['lr'](W,F),this['dr'](E);
          break;
          case w["MEDIUM_WIN"]:this['er']=W,this['cr']=J,this['vr'](0x0,!0x0,b),this['_r']();
          break;
          case w["BIG_WIN"]:this['lr'](W,F),this['pr'](E);
          break;
          default:this["infoboardMessageController"]["clearNumberRoll"](),this["winDisplay"]["active"]=!0x1,this['lr'](W,F),E();
        }
      }
      ,x["prototype"]['lr']=function(q,W){
        var NQ=ND;
        void 0x0===W&&(W=!0x1);
        var F=this['or'];
        this['or']=void 0x0,F&&F(),this["infoboardMessageController"]["showDisplayNumber"](q,!0x1),this["infoboardMessageController"]["setTotalAndWinText"](W,!W),this["infoboardMessageController"]["unscheduleRandomSpriteTips"](),this['Ds']===Q["SHOWING_MESSAGE"]&&this['br'](),this['Ds']=Q["SHOWING_WIN"];
      }
      ,x["prototype"]["playTotalWin"]=function(q,W){
        var NS=ND;
        var F=this['or'];
        this['or']=void 0x0,F&&F(),this["infoboardMessageController"]["showDisplayNumber"](q,!0x1),this["infoboardMessageController"]["setTotalAndWinText"](!0x0,!0x1),this["infoboardMessageController"]["unscheduleRandomSpriteTips"](),this['Ds']===Q["SHOWING_MESSAGE"]&&this['br'](),this['Ds']=Q["SHOWING_WIN"],W&&W();
      }
      ,x["prototype"]['dr']=function(q){
        var Nf=ND;
        var W={
        }
        ;
        W["opacity"]=0xff;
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
        this['mr'](),this['Sr'](),this["backgrounds"][w["SMALL_WIN"]]["opacity"]=0xff,this["imageMasks"][w["SMALL_WIN"]]["opacity"]=0xff,this["winDisplay"]["scale"]=0.5,this["winDisplay"]["active"]=!0x0,this["winDisplay"]["stopAllActions"](),this["winDisplay"]["runAction"](cc["sequence"](cc["scaleTo"](0.2,1.3),cc["scaleTo"](0.1,0x1),cc["callFunc"](q))),cc["tween"](this["swStage1Node"])['to'](0x0,W)['to'](0.5,F)['to'](0x0,b)['to'](0.5,J)["union"]()["repeatForever"]()["start"](),this["coinAnim"]["node"]["opacity"]=0xff,this["coinAnim"]["play"](),this["coinExplosionAnim"]["node"]["opacity"]=0xff,this["coinExplosionAnim"]["play"](),this["redGlowAnim"]["node"]["opacity"]=0xff,this["redGlowAnim"]["play"](),cc["tween"](this["sHorizentalGlowNode"])['to'](0.5,E)["start"](),q&&q();
      }
      ,x["prototype"]['gr']=function(){
        var Nn=ND;
        this["swStage1Node"]["stopAllActions"](),this["swStage1Node"]["opacity"]=0x0,this["coinAnim"]["node"]["opacity"]=0x0,this["coinAnim"]["stop"](),this["coinAnim"]["setCurrentTime"](0x0),this["redGlowAnim"]["node"]["opacity"]=0x0,this["redGlowAnim"]["stop"](),this["redGlowAnim"]["setCurrentTime"](0x0),this["coinExplosionAnim"]["node"]["opacity"]=0x0,this["coinExplosionAnim"]["stop"](),this["coinExplosionAnim"]["setCurrentTime"](0x0),this["sHorizentalGlowNode"]["stopAllActions"](),this["sHorizentalGlowNode"]["opacity"]=0x0;
      }
      ,x["prototype"]['_r']=function(q){
        var NI=ND;
        var W=this;
        this['Sr'](),this['gr'](),this["winDisplay"]["scale"]=0.5,this["winDisplay"]["active"]=!0x0,this["winDisplay"]["stopAllActions"](),this["winDisplay"]["runAction"](cc["sequence"](cc["scaleTo"](0.2,1.3),cc["scaleTo"](0.1,0x1))),this["backgrounds"][w["MEDIUM_WIN"]]["runAction"](cc["sequence"](cc["fadeIn"](0.1),cc["callFunc"](function(){
          var NR=NI;
          W["backgrounds"][w["SMALL_WIN"]]["opacity"]=0x0,W["imageMasks"][w["SMALL_WIN"]]["opacity"]=0x0;
        }
        ))),this["imageMasks"][w["MEDIUM_WIN"]]["runAction"](cc["fadeIn"](0.1));
        var F=function(){
          var NZ=NI;
          W['yr']=Z["sequenceCallback"](function(J){
            var NH=NZ;
            var E={
            }
            ;
            E["opacity"]=0xff;
            var U={
            }
            ;
            U["opacity"]=0xff;
            var z={
            }
            ;
            z["opacity"]=0x0;
            cc["tween"](W["mwCoinStageNode"])['to'](0x0,E)['to'](0.5,U)['to'](0x0,z)["union"]()["call"](function(){
              var NG=NH;
              if("vFPRC"==="dYPpy"){
                M();
              }
              else{
                J();
              }
            }
            )["start"]();
          }
          ,function(J){
            var NO=NZ;
            var E={
            }
            ;
            E["opacity"]=0xff;
            var U={
            }
            ;
            U["opacity"]=0xff;
            var z={
            }
            ;
            z["opacity"]=0x0;
            cc["tween"](W["mwIngotStageNode"])['to'](0x0,E)['to'](0.5,U)['to'](0x0,z)["union"]()["call"](function(){
              J();
            }
            )["start"]();
          }
          )(function(){
            W['yr']&&W['yr'](),F();
          }
          );
        }
        ;
        var b={
        }
        ;
        b["opacity"]=0xff;
        F(),this["coinExplosionAnim"]["node"]["opacity"]=0xff,this["coinExplosionAnim"]["play"](),this["coinAnim"]["node"]["opacity"]=0xff,this["coinAnim"]["play"](),this["schedule"](function(){
          var NC=NI;
          W["mbCoinDropAnimation"]["node"]["opacity"]=0xff,W["mbCoinDropAnimation"]["play"]();
        }
        ,0x0,0x0,0.5),cc["tween"](this["mbHorizentalGlowNode"])['to'](0.5,b)["start"](),this["redGlowAnim"]["node"]["opacity"]=0xff,this["redGlowAnim"]["play"](),q&&q();
      }
      ,x["prototype"]['Cr']=function(){
        this['yr']&&this['yr']();
      }
      ,x["prototype"]['mr']=function(){
        var NY=ND;
        this['Cr'](),this["mwCoinStageNode"]["stopAllActions"](),this["mwCoinStageNode"]["opacity"]=0x0,this["mwIngotStageNode"]["stopAllActions"](),this["mwIngotStageNode"]["opacity"]=0x0,this["coinExplosionAnim"]["node"]["opacity"]=0x0,this["coinExplosionAnim"]["stop"](),this["coinExplosionAnim"]["setCurrentTime"](0x0),this["redGlowAnim"]["node"]["opacity"]=0x0,this["redGlowAnim"]["stop"](),this["redGlowAnim"]["setCurrentTime"](0x0),this["mbCoinDropAnimation"]["node"]["opacity"]=0x0,this["mbCoinDropAnimation"]["setCurrentTime"](0x0),this["mbCoinDropAnimation"]["stop"](),this["coinAnim"]["node"]["opacity"]=0x0,this["coinAnim"]["setCurrentTime"](0x0),this["coinAnim"]["stop"](),this["mbHorizentalGlowNode"]["stopAllActions"](),this["mbHorizentalGlowNode"]["opacity"]=0x0;
      }
      ,x["prototype"]['pr']=function(q){
        var Np=ND;
        if("rDprR"!=="dJpnq"){
          var W=this;
          this['mr'](),this['gr'](),this["backgrounds"][w["SMALL_WIN"]]["opacity"]=0x0,this["imageMasks"][w["SMALL_WIN"]]["opacity"]=0x0,this["backgrounds"][w["MEDIUM_WIN"]]["opacity"]=0x0,this["imageMasks"][w["MEDIUM_WIN"]]["opacity"]=0x0,this["backgrounds"][w["BIG_WIN"]]["opacity"]=0xff,this["imageMasks"][w["BIG_WIN"]]["opacity"]=0xff;
          var F=function(){
            var NN=Np;
            W['yr']=Z["sequenceCallback"](function(J){
              var Ny=NN;
              if("VmlRE"==="VmlRE"){
                var E={
                }
                ;
                E["opacity"]=0xff;
                var U={
                }
                ;
                U["opacity"]=0xff;
                var z={
                }
                ;
                z["opacity"]=0x0;
                cc["tween"](W["bwCoinStageNode"])['to'](0x0,E)['to'](0.5,U)['to'](0x0,z)["union"]()["call"](function(){
                  var Nd=Ny;
                  if("xxvWx"!=="RSuCb"){
                    J();
                  }
                  else{
                    if(0x0===I["length"])return void R(Z);
                    H["length"]>0x0&&(G["canRetry"]()?(O(C["getRetryCount"]()),Y["execute"]()):p(N["execute"]["bind"](y),Y,x,q["getRetryCount"]()));
                  }
                }
                )["start"]();
              }
              else{
                O&&E();
              }
            }
            ,function(J){
              var Nt=NN;
              var E={
              }
              ;
              E["opacity"]=0xff;
              var U={
              }
              ;
              U["opacity"]=0xff;
              var z={
              }
              ;
              z["opacity"]=0x0;
              cc["tween"](W["bwRedEnvelopeStageNode"])['to'](0x0,E)['to'](0.5,U)['to'](0x0,z)["union"]()["call"](function(){
                var Nx=Nt;
                if("ogClZ"==="ogClZ"){
                  J();
                }
                else{
                  this["spinButtonController"]["clearOnClickCallback"]();
                }
              }
              )["start"]();
            }
            )(function(){
              W['yr']&&W['yr'](),F();
            }
            );
          }
          ;
          var b={
          }
          ;
          b["opacity"]=0xff;
          F(),this["coinExplosionAnim"]["node"]["opacity"]=0xff,this["coinExplosionAnim"]["play"](),this["coinAnim"]["node"]["opacity"]=0xff,this["coinAnim"]["play"](),this["schedule"](function(){
            var Nq=Np;
            W["mbCoinDropAnimation"]["node"]["opacity"]=0xff,W["mbCoinDropAnimation"]["play"]();
          }
          ,0x0,0x0,0.5),cc["tween"](this["mbHorizentalGlowNode"])['to'](0.5,b)["start"](),this["redGlowAnim"]["node"]["opacity"]=0xff,this["redGlowAnim"]["play"](),q&&q();
        }
        else{
          var J=S>0x0?0x36:0x0;
          cc["Tween"]["stopAllByTarget"](M["progressBarNode"]),F["progressBarNode"]['x']=J,w["deferCallback"](!0x0)(function(){
            J&&Q();
          }
          );
        }
      }
      ,x["prototype"]['Sr']=function(){
        var NW=ND;
        this['Cr'](),this["bwCoinStageNode"]["stopAllActions"](),this["bwCoinStageNode"]["opacity"]=0x0,this["bwRedEnvelopeStageNode"]["stopAllActions"](),this["bwRedEnvelopeStageNode"]["opacity"]=0x0,this["coinExplosionAnim"]["node"]["opacity"]=0x0,this["coinExplosionAnim"]["stop"](),this["coinExplosionAnim"]["setCurrentTime"](0x0),this["redGlowAnim"]["node"]["opacity"]=0x0,this["redGlowAnim"]["stop"](),this["redGlowAnim"]["setCurrentTime"](0x0),this["mbCoinDropAnimation"]["node"]["opacity"]=0x0,this["mbCoinDropAnimation"]["setCurrentTime"](0x0),this["mbCoinDropAnimation"]["stop"](),this["coinAnim"]["node"]["opacity"]=0x0,this["coinAnim"]["setCurrentTime"](0x0),this["coinAnim"]["stop"](),this["mbHorizentalGlowNode"]["stopAllActions"](),this["mbHorizentalGlowNode"]["opacity"]=0x0;
      }
      ,x["prototype"]["instantEffect"]=function(q,W,F){
        var Nh=ND;
        if("vKEsX"==="vKEsX"){
          switch(this['ar'](),this["backgrounds"][w["SMALL_WIN"]]["opacity"]=0x0,this["imageMasks"][w["SMALL_WIN"]]["opacity"]=0x0,this["backgrounds"][q]["opacity"]=0xff,this["imageMasks"][q]["opacity"]=0xff,this['lr'](W,F),q){
            case w["SMALL_WIN"]:this['dr']();
            break;
            case w["MEDIUM_WIN"]:this['_r']();
            break;
            case w["BIG_WIN"]:this['pr']();
          }
        }
        else{
          if(!this['rf']&&H!==this['$y']){
            var b=this['cf'];
            if(!(J>=b["length"])){
              var J=this['Xy'],E=b[v1];
              if(void 0x0!==J&&void 0x0!==E)if(this['hC'](v2),this['rf']=!0x0,this["tabBar"]["selectItemAtIndex"](v3),this['$y']=v4,this['Xy']=E,E["setSelect"]&&E["setSelect"](),E["enabled"]=!0x0,J["viewWillDisappear"]&&J["viewWillDisappear"](v5),E["viewWillAppear"]&&E["viewWillAppear"](v6),v7)if(this["tabBarControllerDelegate"]&&(this["tabBarControllerDelegate"]["transitionAnimationForTabBarToRight"]||this["tabBarControllerDelegate"]["transitionAnimationForTabBarToLeft"])){
                var U;
                (U=vX>this['$y']?this["tabBarControllerDelegate"]["transitionAnimationForTabBarToRight"]():this["tabBarControllerDelegate"]["transitionAnimationForTabBarToLeft"]())?this['aC'](U,J,E,vA):(this['cC'](vo),this['uC'](J,E,vM));
              }
              else this['cC'](vD),this['uC'](J,E,vm);
              else this['cC'](vl),this['lC'](J,E,vV,!0x1);
            }
          }
        }
      }
      ,x["prototype"]['vr']=function(q,W,F){
        var NF=ND;
        var b=this;
        void 0x0===q&&(q=0x0),void 0x0===W&&(W=!0x0),this["infoboardMessageController"]["unscheduleRandomSpriteTips"](),this["infoboardMessageController"]["setTotalAndWinText"](W,!0x1),this['Ds']===Q["SHOWING_MESSAGE"]&&this['br'](),this['Ds']=Q["SHOWING_ROLL"],F>0x1&&H["playSfx"](G["GENERAL_AUDIO"]["prizeInfobarTotalwinMedwin"]),Z["delayCallback"](0.1)(function(){
          var Nb=NF;
          switch(b['hr']){
            case 0x1:O["voxHandler"]["playVox"]("voxMedA");
            break;
            case 0x2:O["voxHandler"]["playVox"]("voxMedB");
          }
          b['hr']>=0x2?b['hr']=0x1:b['hr']++;
        }
        ),this["infoboardMessageController"]["showNumberRoll"](1.5,q,this['er'],this['Mr']["bind"](this),!this["numberDisplayNode"]["active"]);
      }
      ,x["prototype"]['Mr']=function(){
        var NJ=ND;
        R["cameraEffect"]["shakeOnce"](),this['Ir']();
      }
      ,x["prototype"]['Ir']=function(){
        var Nc=ND;
        var q;
        I["spaceBarInterrupter"]["unsubscribeEventInterrupter"]("medium_win"),this['lr'](this['er'],!0x0),this["winDisplay"]["scale"]=0x0,this["winDisplay"]["active"]=!0x0,this["winDisplay"]["runAction"](cc["scaleTo"](0.2,0x1)["easing"](cc["easeBackOut"]())),q=this['cr'],this['cr']=void 0x0,q&&q();
      }
      ,x["prototype"]['br']=function(){
        var Ne=ND;
        this["infoboardMessageController"]["hideInfoboardMessage"]();
      }
      ,x["prototype"]['ar']=function(){
        var NE=ND;
        if("uBCva"==="uBCva"){
          this["node"]["stopAllActions"](),this["winDisplay"]["stopAllActions"](),this["backgrounds"][w["MEDIUM_WIN"]]["stopAllActions"](),this["imageMasks"][w["MEDIUM_WIN"]]["stopAllActions"](),this["backgrounds"][w["BIG_WIN"]]["stopAllActions"](),this["imageMasks"][w["BIG_WIN"]]["stopAllActions"](),this["backgrounds"][w["SMALL_WIN"]]["opacity"]=0xff,this["backgrounds"][w["MEDIUM_WIN"]]["opacity"]=0x0,this["backgrounds"][w["BIG_WIN"]]["opacity"]=0x0,this["imageMasks"][w["SMALL_WIN"]]["opacity"]=0xff,this["imageMasks"][w["MEDIUM_WIN"]]["opacity"]=0x0,this["imageMasks"][w["BIG_WIN"]]["opacity"]=0x0,this['gr'](),this['mr'](),this['Sr']();
        }
        else{
          this['mv']&&this['mv'](),this['mv']=void 0x0,this['Sv']&&this['Sv'](),this['Sv']=void 0x0;
        }
      }
      ,x["prototype"]['Or']=function(){
      }
      ,x["prototype"]["destroy"]=function(){
        var NU=ND;
        return this['Or'](),y.prototype.destroy.call(this);
      }
      ,__decorate([p(cc["Node"])],x["prototype"],"numberDisplayNode",void 0x0),__decorate([p(S["default"])],x["prototype"],"infoboardMessageController",void 0x0),__decorate([p(cc["Node"])],x["prototype"],"winDisplay",void 0x0),__decorate([p([cc["Node"]])],x["prototype"],"backgrounds",void 0x0),__decorate([p([cc["Node"]])],x["prototype"],"imageMasks",void 0x0),__decorate([p(cc["Node"])],x["prototype"],"multiplierNumberHolder",void 0x0),__decorate([p(cc["Node"])],x["prototype"],"bwCoinStageNode",void 0x0),__decorate([p(cc["Node"])],x["prototype"],"bwRedEnvelopeStageNode",void 0x0),__decorate([p(cc["Node"])],x["prototype"],"mwCoinStageNode",void 0x0),__decorate([p(cc["Node"])],x["prototype"],"mwIngotStageNode",void 0x0),__decorate([p(cc["Node"])],x["prototype"],"swStage1Node",void 0x0),__decorate([p(cc["Animation"])],x["prototype"],"coinAnim",void 0x0),__decorate([p(cc["Animation"])],x["prototype"],"redGlowAnim",void 0x0),__decorate([p(cc["Animation"])],x["prototype"],"coinExplosionAnim",void 0x0),__decorate([p(cc["Animation"])],x["prototype"],"mbCoinDropAnimation",void 0x0),__decorate([p(cc["Node"])],x["prototype"],"sHorizentalGlowNode",void 0x0),__decorate([p(cc["Node"])],x["prototype"],"mbHorizentalGlowNode",void 0x0),__decorate([Y],x);
    }
    (cc["Component"]);
    A["default"]=N,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["InfoboardController"]=module.exports;
}).call(this);
