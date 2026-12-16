// Restored from the original Cocos module factory: InfoboardMessageController
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var Nk=lf;
  if(!cc["_RF"]["push"](V,"f962cm61b9P6rw9Yco9B/O4","InfoboardMessageController")){
    if("NEtSG"!=="NEtSG"){
      this['Gg']&&(this['Ag']||(cc["systemEvent"]["off"](cc["SystemEvent"]["EventType"]["KEY_DOWN"],this['Eg']),this['Ag']=!0x0));
    }
    else{
      var A={
      }
      ;
      A["value"]=!0x0;
      Object["defineProperty"](X,"__esModule",A),X["InfoboardMessageOrderState"]=void 0x0;
      var M,w,Q=require("./NumberDisplayController"),S=require("./NumberRollController"),I=require("./Utils"),R=require("./AutomationDecorator"),Z=require("./InfoboardMessageController.spec");
      (function(Y){
        var Ng=Nk;
        if("zFjvp"!=="zFjvp"){
          this['mv']&&this['mv'](),this['mv']=void 0x0,this['Sv']&&this['Sv'](),this['Sv']=void 0x0,this["wildSpine"]["setCompleteListener"](K["emptyFunc"]);
        }
        else{
          Y[Y["SEQUENCE"]=0x0]="SEQUENCE",Y[Y["RANDOM"]=0x1]="RANDOM";
        }
      }
      (M=X["InfoboardMessageOrderState"]||(X["InfoboardMessageOrderState"]={
      }
      )),function(Y){
        var NT=Nk;
        Y['Ar']="_fntConfig";
      }
      (w||(w={
      }
      )));
      var H=cc["_decorator"],G=H["ccclass"],O=H["property"],C=function(Y){
        var Nr=Nk;
        function p(){
          var Nu=m;
          var J=null!==Y&&Y["apply"](this,arguments)||this;
          return J["maskNode"]=void 0x0,J["padding"]=0x28,J["label"]=void 0x0,J["winLabelColor"]=new cc["Color"](),J["winLabelOutlineColor"]=new cc["Color"](),J["tipsLabelColor"]=new cc["Color"](),J["tipsLabelOutlineColor"]=new cc["Color"](),J["enableWinOutline"]=!0x0,J["enableTipsOutline"]=!0x0,J["spriteMessageNode"]=void 0x0,J["sprite"]=void 0x0,J["numberRollController"]=void 0x0,J["numberDisplayController"]=void 0x0,J["winText"]=void 0x0,J["totalText"]=void 0x0,J["winDisplayNode"]=void 0x0,J['wr']=void 0x0,J['Br']=[],J['Hr']=[],J['Gr']=[],J['Tr']=[],J['Nr']=void 0x0,J['Er']=void 0x0,J['Lr']=void 0x0,J['Pr']=void 0x0,J['Rr']=0x4,J['Dr']=0x3,J['Ur']=0x4,J['kr']=0x3,J['jr']=0x0,J['xr']=0x28a,J['Wr']=0x1,J['Fr']=M["RANDOM"],J['Vr']=0x0,J['zr']=-0x1,J['qr']=void 0x0,J;
        }
        var N={
        }
        ;
        N["get"]=function(){
          return this['Er'];
        }
        ;
        N["enumerable"]=!0x1;
        N["configurable"]=!0x0;
        var y={
        }
        ;
        y["tooltip"]='';
        var x={
        }
        ;
        x["tooltip"]='';
        var q={
        }
        ;
        q["tooltip"]='';
        var W={
        }
        ;
        W["tooltip"]='';
        var F={
        }
        ;
        F["tooltip"]='';
        var b={
        }
        ;
        b["tooltip"]='';
        return __extends(p,Y),Object["defineProperty"](p["prototype"],"willExpire",N),p["prototype"]["onLoad"]=function(){
          var Na=Nr;
          if(shell["isRTLLanguage"]()&&(this['Vr']=0x1,this['zr']=0x1),this["winText"]){
            var J=this["winText"]["node"]["parent"],E=this['qr']=J["getComponent"](cc["Layout"]);
            shell["isRTLLanguage"]()&&(E["horizontalDirection"]=cc["Layout"]["HorizontalDirection"]["RIGHT_TO_LEFT"]);
          }
        }
        ,p["prototype"]["initNumberDisplayNodeEvent"]=function(){
          var NP=Nr;
          if("TAurJ"==="mwfNm"){
            this["remainLayout"]["horizontalDirection"]=N["HORIZONTAL_DIRECTION"];
          }
          else{
            this['Wr']=this["winDisplayNode"]["scale"],this["winDisplayNode"]['on']("size-changed",this["resizeNumberDisplay"],this);
          }
        }
        ,p["prototype"]["setNumberDisplayNodeWidth"]=function(J){
          var Ni=Nr;
          if("vnMCp"==="zIqbL"){
            N["leftSpecialInfoTickAnimation"]["play"]();
          }
          else{
            this['xr']=J;
          }
        }
        ,p["prototype"]["setEventMessage"]=function(J,E,U){
          var NL=Nr;
          void 0x0===E&&(E=!0x0),void 0x0===U&&(U=!0x1),this['Nr']||(U&&(this["label"]["node"]["color"]=this["tipsLabelOutlineColor"],this["label"]["node"]["getComponent"](cc["LabelOutline"])["enabled"]=this["enableTipsOutline"]),this['Nr']=!0x1,this['Lr']=!0x0,this['Er']=E,this["unschedule"](this["playRandomTips"]),this["unschedule"](this["playRandomSpriteTips"]),J instanceof cc["SpriteFrame"]?this["setSpriteMessage"](J):"string"==typeof J&&this["setLabel"](J));
        }
        ,p["prototype"]["clear"]=function(J){
          var y0=Nr;
          if("KewZo"==="grIJV"){
            q["playBonusIntroBgm"](function(){
              b['oM']();
            }
            ),W["discoBallTeaseSuccuess"](),X["discoBallTeaseSuccuess"](F);
          }
          else{
            void 0x0===J&&(J=!0x1),(this['Nr']||this['Lr']||J||this['Fr']!==M["RANDOM"])&&(this["sprite"]?(this["unschedule"](this["playRandomSpriteTips"]),this["playRandomSpriteTips"]()):this["label"]&&(this["unschedule"](this["playRandomTips"]),this["playRandomTips"]()));
          }
        }
        ,p["prototype"]["stop"]=function(){
          var y1=Nr;
          this["sprite"]&&this["sprite"]["node"]["stopAllActions"](),this["label"]&&this["label"]["node"]["stopAllActions"]();
        }
        ,p["prototype"]["setLocalizedSpriteFrame"]=function(J,E){
          var y2=Nr;
          this["winText"]["spriteFrame"]=J,this["totalText"]["spriteFrame"]=E;
        }
        ,p["prototype"]["setSprites"]=function(J){
          var y3=Nr;
          this['Hr']=void 0x0,this['Hr']=J,this['Tr']=J["slice"]();
        }
        ,p["prototype"]["setOrderOfMessage"]=function(J){
          var y4=Nr;
          void 0x0===J&&(J=M["RANDOM"]),this['Fr']=J;
        }
        ,p["prototype"]["setRandomSpriteScheduleTime"]=function(J,E){
          void 0x0===J&&(J=0x4),void 0x0===E&&(E=0x3),this['kr']=E,this['Ur']=J;
        }
        ,p["prototype"]["playScheduleRandomSpriteTipsOverride"]=function(){
          var y5=Nr;
          var J=Math["floor"](Math["random"]()*this['kr'])+this['Ur'];
          this["unschedule"](this["playRandomSpriteTips"]),this["scheduleOnce"](this["playRandomSpriteTips"],J);
        }
        ,p["prototype"]["playScheduleRandomSpriteTips"]=function(J){
          var y6=Nr;
          void 0x0===J&&(J=0x0),this["unschedule"](this["playRandomSpriteTips"]),this["scheduleOnce"](this["playRandomSpriteTips"],J);
        }
        ,p["prototype"]["unscheduleRandomSpriteTips"]=function(){
          var y7=Nr;
          this["unschedule"](this["playRandomSpriteTips"]);
        }
        ,p["prototype"]["setTotalAndWinText"]=function(J,E){
          var y8=Nr;
          this["totalText"]["node"]["active"]=J,this["winText"]["node"]["active"]=E,this["winDisplayNode"]["opacity"]=0xff,this['qr']&&this['qr']["updateLayout"]();
        }
        ,p["prototype"]["showInfoboardMessage"]=function(){
          var y9=Nr;
          var J=this["maskNode"]["getComponent"](cc["Mask"]);
          J&&(J["enabled"]=!0x0),this["spriteMessageNode"]["active"]=!0x0;
        }
        ,p["prototype"]["hideInfoboardMessage"]=function(){
          var yv=Nr;
          this["spriteMessageNode"]["active"]=!0x1;
          var J=this["maskNode"]["getComponent"](cc["Mask"]);
          J&&(J["enabled"]=!0x1);
        }
        ,p["prototype"]["showDisplayNumber"]=function(J,E){
          var yK=Nr;
          void 0x0===E&&(E=!0x1),this['Nr']=!0x0,this["winDisplayNode"]&&this["winDisplayNode"]["setScale"](this['Wr']),this["numberDisplayController"]["clear"](),this["numberDisplayController"]["displayNumber"](J,E),this['qr']&&this['qr']["updateLayout"]();
        }
        ,p["prototype"]["clearDisplayNumber"]=function(){
          var yD=Nr;
          this["numberDisplayController"]["clear"]();
        }
        ,p["prototype"]["showNumberRoll"]=function(J,E,U,z,B){
          var ym=Nr;
          void 0x0===B&&(B=!0x0),this['Lr']=!0x1,this['Nr']=!0x0,this['Pr']=z,this["winDisplayNode"]&&this["winDisplayNode"]["setScale"](this['Wr']),this["numberRollController"]["rollDuration"]=J,this["numberRollController"]["play"](E,U,this["onNumberRollComplete"]["bind"](this),B);
        }
        ,p["prototype"]["skipNumberRoll"]=function(){
          var yl=Nr;
          this["numberRollController"]["skip"](),this["onNumberRollComplete"]();
        }
        ,p["prototype"]["clearNumberRoll"]=function(){
          var yV=Nr;
          if("BfYcX"!=="LFeXf"){
            this["numberRollController"]["stop"]();
          }
          else{
            y["push"]["apply"](x,__spread(q));
          }
        }
        ,p["prototype"]["setSpriteMessage"]=function(J){
          var yX=Nr;
          if("HPRyC"!=="XLZun"){
            var E=this,U=this["padding"],z=this["sprite"],B=z["node"];
            B["stopAllActions"](),z["spriteFrame"]=J;
            var j=this["maskNode"]["width"];
            if(B["width"]*B["scaleY"]+0x2*U>j){
              if("zuyHK"==="zuyHK"){
                var k=this['zr'];
                B["setAnchorPoint"](this['Vr'],B["anchorY"]),B["setPosition"](cc['v2']((j/0x2-U)*k,B['y'])),this['wr']=B["position"];
                var g=B["width"]*B["scaleY"]+0x2*U,T=cc["delayTime"](1.5),P=cc["moveBy"](g/0x82,cc['v2'](g*k,0x0)),L=void 0x0;
                L=this['Er']?cc["sequence"](T,P,cc["callFunc"](this["playScheduleRandomSpriteTips"],this)):cc["sequence"](T,P,cc["callFunc"](function(){
                  var yA=yX;
                  if("FanBp"==="lMBZz"){
                    var v0=null!==L&&y["apply"](this,arguments)||this;
                    return v0["buttonNode"]=void 0x0,v0["isIncreaseBet"]=!0x1,v0;
                  }
                  else{
                    B["position"]=E['wr'];
                  }
                }
                ))["repeatForever"](),B["runAction"](L);
              }
              else{
                this["betAmountNumberDisplay"]["clear"](),this["betAmountNumberDisplay"]["displayNumber"](this['iy']);
              }
            }
            else{
              if(B["setAnchorPoint"](0.5,B["anchorY"]),B['x']=0x0,!this['Er'])return;
              I["deferCallback"](!0x0)(this["playScheduleRandomSpriteTipsOverride"]["bind"](this));
            }
          }
          else{
            return this["factory"]["get"]()||new N["WebAudio"](this['Y']);
          }
        }
        ,p["prototype"]["playRandomSpriteTips"]=function(){
          var yo=Nr;
          this['Nr']=!0x1,this['Lr']=!0x1,this['Er']=!0x0,0x0===this['Tr']["length"]&&(this['Tr']=this['Hr']["slice"]());
          var J=this['Tr'];
          if(this['Fr']===M["RANDOM"]){
            var E=Math["floor"](Math["random"]()*J["length"]);
            if(J["length"]>0x1)for(;
            this["sprite"]["spriteFrame"]===J[E];
            )E=Math["floor"](Math["random"]()*J["length"]);
            this["setSpriteMessage"](J[E]),this['Tr']["splice"](E,0x1);
          }
          else this['Fr']===M["SEQUENCE"]&&(this["setSpriteMessage"](J[0x0]),this['Tr']["splice"](0x0,0x1));
        }
        ,p["prototype"]["resizeNumberDisplay"]=function(){
          var yM=Nr;
          var J=this['xr'],E=this["winDisplayNode"]["width"]*this['Wr'],U=E-J;
          if(U>0x0){
            var z=this['Wr']-U/E;
            this["winDisplayNode"]["scale"]=z;
          }
        }
        ,p["prototype"]["onNumberRollComplete"]=function(){
          var ys=Nr;
          if("NfNHG"==="udGfR"){
            return new cc["Color"](x[0x0],q[0x1],Q[0x2],W[0x3]);
          }
          else{
            var J=this['Pr'];
            this['Nr']=!0x1,this['Pr']=void 0x0,J&&J();
          }
        }
        ,p["prototype"]["initLabelNodeY"]=function(){
          var yw=Nr;
          this['jr']=this["label"]["node"]['y'];
        }
        ,p["prototype"]["setTips"]=function(J){
          var yQ=Nr;
          this['Br']=J,this['Gr']=J["slice"]();
        }
        ,p["prototype"]["setLocalizedFont"]=function(J){
          var yS=Nr;
          this["label"]["font"]=J;
        }
        ,p["prototype"]["setLabelFontHeight"]=function(J){
          var yf=Nr;
          void 0x0===J&&(J=0x0);
          var E=this["label"]["font"];
          E[w['Ar']]&&(this["label"]["lineHeight"]=E[w['Ar']]["commonHeight"]+J);
        }
        ,p["prototype"]["setWinLabelColor"]=function(J){
          var yn=Nr;
          this["winLabelColor"]=J;
        }
        ,p["prototype"]["setWinLabelOutlineColor"]=function(J){
          var yI=Nr;
          if("MTzEC"==="jFOqJ"){
            G&&y();
          }
          else{
            this["winLabelOutlineColor"]=J;
          }
        }
        ,p["prototype"]["setTipsLabelColor"]=function(J){
          var yR=Nr;
          if("aASfI"==="aASfI"){
            this["tipsLabelColor"]=J;
          }
          else{
            return this['Tp'];
          }
        }
        ,p["prototype"]["setTipsLabelOutlineColor"]=function(J){
          var yZ=Nr;
          this["tipsLabelOutlineColor"]=J;
        }
        ,p["prototype"]["setWinAmount"]=function(J,E,U){
          var yH=Nr;
          if(void 0x0===E&&(E=!0x1),void 0x0===U&&(U=!0x1),J&&J>0x0){
            if("hgWeP"==="hgWeP"){
              this["unschedule"](this["playRandomTips"]),this["unschedule"](this["playRandomSpriteTips"]),this['Lr']=!0x1,this['Nr']=!0x0,this['Er']=U;
              var z=this["label"]["node"],B=z["getComponent"](cc["LabelOutline"]);
              z["color"]=this["winLabelColor"],B&&(B["color"]=this["winLabelOutlineColor"],B["enabled"]=this["enableWinOutline"]);
              var j=(E?shell["I18n"]['t']("InfoboardMessage.TotalWin"):shell["I18n"]['t']("InfoboardMessage.Win"))+'\x20'+I["formatCurrency"](J,'','');
              this["setLabel"](j);
            }
            else{
              void 0x0===y&&(x=!0x0),this["navigationBar"]["node"]["active"]=!0x0,q&&this['af']();
            }
          }
        }
        ,p["prototype"]["setRandomLabelScheduleTime"]=function(J,E){
          var yG=Nr;
          if("mijyc"!=="mijyc"){
            if(this['gf']=0x0,this['yf']=0x0,void 0x0!==k){
              var U=O["loop"],z=j["volume"],B=I["muted"],j=R["rate"],k=Z["duration"];
              "boolean"==typeof U&&(this['W']=U),"number"==typeof z&&z>=0x0&&z<=0x1&&(this['U']=z),"boolean"==typeof B&&(this['bf']=B),"number"==typeof j&&j>0x0&&(this['k']=j),"number"==typeof k&&k>0x0&&(this['Sf']=k);
            }
          }
          else{
            void 0x0===J&&(J=0x4),void 0x0===E&&(E=0x3),this['Dr']=E,this['Rr']=J;
          }
        }
        ,p["prototype"]["scheduleRandomTips"]=function(){
          var yO=Nr;
          var J=Math["floor"](Math["random"]()*this['Dr'])+this['Rr'];
          this["unschedule"](this["playRandomTips"]),this["scheduleOnce"](this["playRandomTips"],J);
        }
        ,p["prototype"]["playScheduleRandomTips"]=function(J){
          var yC=Nr;
          void 0x0===J&&(J=0x0),this["unschedule"](this["playRandomTips"]),this["scheduleOnce"](this["playRandomTips"],J);
        }
        ,p["prototype"]["unscheduleRandomTips"]=function(){
          var yY=Nr;
          this["unschedule"](this["playRandomTips"]);
        }
        ,p["prototype"]["playRandomTips"]=function(){
          var yp=Nr;
          this['Nr']=!0x1,this['Lr']=!0x1,0x1!==this['Br']["length"]&&(this['Er']=!0x0),0x0===this['Gr']["length"]&&(this['Gr']=this['Br']["slice"]());
          var J=this['Gr'],E=Math["floor"](Math["random"]()*J["length"]),U=this["label"]["node"];
          U["color"]=this["tipsLabelColor"];
          var z=U["getComponent"](cc["LabelOutline"]);
          z&&(z["color"]=this["tipsLabelOutlineColor"],z["enabled"]=this["enableTipsOutline"]),this["setLabel"](J[E]),this['Gr']["splice"](E,0x1);
        }
        ,p["prototype"]["setLabel"]=function(J){
          var yN=Nr;
          var E=this["label"];
          E["string"]=J,E["node"]['y']=0x2*this["maskNode"]["height"],this["unschedule"](this["determineOverFlow"]),this["scheduleOnce"](this["determineOverFlow"]);
        }
        ,p["prototype"]["determineOverFlow"]=function(){
          var yy=Nr;
          var J=this["label"]["node"],E=this["padding"];
          J["width"]+0x2*E>this["maskNode"]["width"]?this["scrollLabel"]():(J["stopAllActions"](),J["setAnchorPoint"](0.5,J["anchorY"]),J['x']=0x0,this['Er']&&this["scheduleRandomTips"]()),J['y']=this['jr'];
        }
        ,p["prototype"]["scrollLabel"]=function(){
          var yd=Nr;
          if("EPVTi"==="EPVTi"){
            var J=this["label"],E=this["padding"],U=J["node"],z=this['zr'];
            U["stopAllActions"](),U["setAnchorPoint"](this['Vr'],U["anchorY"]),U["setPosition"](cc['v2']((this["maskNode"]["width"]/0x2-E)*z,U['y']));
            var B,j=U["width"]+0x2*E,k=cc["delayTime"](1.5),g=cc["moveBy"](j/0x82,cc['v2'](j*z,0x0));
            B=this['Er']?cc["sequence"](k,g,cc["callFunc"](this["playScheduleRandomTips"],this)):cc["sequence"](k,g,cc["callFunc"](this["scrollLabel"],this)),U["runAction"](B);
          }
          else{
            return this["mode"]===y["SpinButtonMode"]["AUTOSPIN"]?this['En'](x):this['Ln'](q);
          }
        }
        ,p["prototype"]['Kr']=function(){
          var yt=Nr;
          this["stop"](),this["numberRollController"]["stop"](),this["numberDisplayController"]["clear"](),this["unschedule"](this["scheduleRandomTips"]),this["unschedule"](this["playRandomSpriteTips"]),this["unschedule"](this["playRandomTips"]),this["padding"]=0x28,this['xr']=0x28a,this['jr']=0x0,this['Fr']=M["RANDOM"],this["enableTipsOutline"]=!0x0,this["enableWinOutline"]=!0x0,this['Nr']=!0x1,this['Br']=[],this['Hr']=[],this['Tr']=[],this['Gr']=void 0x0,this['Er']=void 0x0,this['Lr']=void 0x0,this["tipsLabelColor"]=void 0x0,this["tipsLabelOutlineColor"]=void 0x0,this['Pr']=void 0x0;
        }
        ,p["prototype"]["destroy"]=function(){
          var yx=Nr;
          if("CTEAB"==="OOBpV"){
            G["showLine"](y);
          }
          else{
            return this['Kr'](),this["node"]["destroy"](),Y.prototype.destroy.call(this);
          }
        }
        ,__decorate([O({
          'type':cc["Node"],'tooltip':''}
        )],p["prototype"],"maskNode",void 0x0),__decorate([O({
          'type':cc["Float"],'tooltip':''}
        )],p["prototype"],"padding",void 0x0),__decorate([O({
          'type':cc["Label"],'tooltip':''}
        )],p["prototype"],"label",void 0x0),__decorate([O(y)],p["prototype"],"winLabelColor",void 0x0),__decorate([O(x)],p["prototype"],"winLabelOutlineColor",void 0x0),__decorate([O(q)],p["prototype"],"tipsLabelColor",void 0x0),__decorate([O(W)],p["prototype"],"tipsLabelOutlineColor",void 0x0),__decorate([O(F)],p["prototype"],"enableWinOutline",void 0x0),__decorate([O(b)],p["prototype"],"enableTipsOutline",void 0x0),__decorate([O({
          'type':cc["Node"],'tooltip':''}
        )],p["prototype"],"spriteMessageNode",void 0x0),__decorate([O({
          'type':cc["Sprite"],'tooltip':''}
        )],p["prototype"],"sprite",void 0x0),__decorate([O({
          'type':S["default"],'tooltip':''}
        )],p["prototype"],"numberRollController",void 0x0),__decorate([O({
          'type':Q["default"],'tooltip':''}
        )],p["prototype"],"numberDisplayController",void 0x0),__decorate([O({
          'type':cc["Sprite"],'tooltip':''}
        )],p["prototype"],"winText",void 0x0),__decorate([O({
          'type':cc["Sprite"],'tooltip':''}
        )],p["prototype"],"totalText",void 0x0),__decorate([O({
          'type':cc["Node"],'tooltip':''}
        )],p["prototype"],"winDisplayNode",void 0x0),__decorate([R["automationDec"]({
          'func':Z["setTotalAndWinText"]}
        )],p["prototype"],"setTotalAndWinText",null),__decorate([R["automationDec"]({
          'func':Z["setWinAmount"]}
        )],p["prototype"],"setWinAmount",null),__decorate([G],p);
      }
      (cc["Component"]);
      X["default"]=C,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["InfoboardMessageController"]=module.exports;
}).call(this);
