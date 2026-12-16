// Restored from the original Cocos module factory: SettingSliderSingle
(function(){
var v=require;
var K=module;
var l=exports;

  'use strict';
  var rR=lf;
  if(!cc["_RF"]["push"](K,"41cdfy0E9FKC7KilcTyf7iZ","SettingSliderSingle")){
    l["__esModule"]=!0x0,l["default"]=void 0x0;
    var V=cc["Class"]({
      'extends':cc["Component"],'properties':{
        'settingSliderNum':cc["Prefab"],'numbers':[cc["Float"]],'content':cc["Node"],'valueLabel':cc["Label"],'alwaysShow':!0x1}
      ,'onEnable':function(){
        var rZ=rR;
        if("Zfniz"!=="Zfniz"){
          return this['mS']["isFreeSpin"];
        }
        else{
          this['pm'](),this["node"]['on']("size-changed",this['pm'],this);
        }
      }
      ,'onDisable':function(){
        var rH=rR;
        if("mZiyn"!=="mZiyn"){
          return this['Iv'];
        }
        else{
          this["node"]["off"]("size-changed",this['pm'],this);
        }
      }
      ,'pm':function(){
        var rG=rR;
        if("yOyBG"==="rkodY"){
          l&&V();
        }
        else{
          if(this['mm']=cc["Canvas"]["instance"]["node"]["width"]/0x2,this['Sm']){
            if("TPVer"!=="PbdkL"){
              for(var X=this['ym'],A=0x0,o=X["length"];
              A<o;
              A++)X[A]["node"]['x']=this['mm']+0xb7*A;
              this["updateSlider"]();
            }
            else{
              l["featureConfig"]["fastStopFeature"]&&this["slotController"]["setOnClickCallback"](this["triggerFastStop"]["bind"](this)),this["spinButtonController"]["setOnClickCallback"](this["onClickSpinButton"]["bind"](this,V["SpinTrigger"]["CLICK"]));
            }
          }
        }
      }
      ,'setBiggestValue':function(){
        var rO=rR;
        if("BGarl"==="yKJyw"){
          var A=this;
          void 0x0===o&&(M=!0x0);
          var o=this['cm'](A);
          this['rm'](function(H){
            var rC=rO;
            o&&A["playWalletCountingAboveSfx"]();
            var G=A["toDecimalWithExp"](H&&H["balance"]||H,0x2);
            A["settingInfoFooter"]["updateBalance"](void 0x0,G,I),A['Rb']({
              'balance':G}
            );
          }
          ),this['Sp']["emit"]("Wallet.UpdateRollOverBalance");
        }
        else{
          var X=this["numbers"]["length"]-0x1;
          this["setLight"](X),this["content"]['x']=-this['mm']-0xb7*X;
        }
      }
      ,'setNumberList':function(X){
        var rY=rR;
        if("OdkPO"==="ZVqis"){
          0x0===A["barProgress"]?o(M):l&&w();
        }
        else{
          this["numbers"]=X;
        }
      }
      ,'setValueColor':function(X,A){
        this['Cm']=X,this['Mm']=A;
      }
      ,'setPlaySound':function(X){
        this['Im']=X;
      }
      ,'init':function(){
        var rp=rR;
        if("zbtVK"!=="zbtVK"){
          var Y=this;
          this["symbolSpine"]["skeletonData"]&&(this["symbolSpine"]["node"]["active"]=!0x0,this["symbolImage"]["node"]["opacity"]=0x0,this["symbolSpine"]["setAnimation"](0x0,"spawn",!0x1),this["shadowSpine"]["skeletonData"]&&(this["shadowSpine"]["node"]["active"]=!0x0,this["shadowSpine"]["setAnimation"](0x0,"spawn",!0x1)),this["symbolSpine"]["setCompleteListener"](function(){
            var rN=rp;
            Y["symbolIndex"]===Y["SLOT_INDEX"]["WILD"]?(Y["symbolSpine"]["clearTracks"](),Y["symbolSpine"]["setToSetupPose"](),Y["symbolSpine"]["setAnimation"](0x0,"idle",!0x0)):(Y["symbolSpine"]["node"]["active"]=!0x1,Y["symbolImage"]["node"]["opacity"]=0xff,!0x0===Y["shadowSpine"]["node"]["active"]&&(Y["shadowSpine"]["node"]["active"]=!0x1));
          }
          ));
        }
        else{
          var X=this;
          this['Sm']=!0x1;
          for(var A=this['ym']=[],M=this["numbers"],w=this["numbers"]["length"]-0x1,Q=this["content"],S=0x0,I=this["numbers"]["length"];
          S<I;
          S++){
            var R=cc["instantiate"](this["settingSliderNum"]),Z=A[S]=R["getComponent"]("SettingSliderSingleNum");
            Z["setColor"](this['Cm'],this['Mm']),Z["num"]=M[S],R['x']=this['mm']+0xb7*S,R["parent"]=this["content"];
          }
          var H=-this['mm']-0xb7*w,G=-this['mm'],O=this["node"];
          if(O['on'](cc["Node"]["EventType"]["TOUCH_START"],function(Y){
            var ry=rp;
            O["active"]&&(Y["stopPropagation"](),X['Om']=Y["getLocation"]()['x'],X['Am']=Q['x']);
          }
          ),O['on'](cc["Node"]["EventType"]["TOUCH_MOVE"],function(Y){
            var rd=rp;
            if(O["active"]){
              Y["stopPropagation"]();
              var p=Y["getLocation"]()['x']-X['Om'],N=X['Am']+p;
              if(N<H)Q['x']=H,X["setLight"](w);
              else if(N>G)Q['x']=G,X["setLight"](0x0);
              else{
                var y=Math["round"](p/0xb7),d=0xb7*y,x=X['Am']+d;
                Q['x']=x,X["setLight"](-((X['mm']+X['Am'])/0xb7+y));
              }
            }
          }
          ),O['on'](cc["Node"]["EventType"]["TOUCH_CANCEL"],function(Y){
            var rt=rp;
            if("YbVIt"==="EfpGx"){
              return this["state"]===K["RUNNING"];
            }
            else{
              O["active"]&&(Y["stopPropagation"](),X["updateValue"]&&X["updateValue"](X['wm']));
            }
          }
          ),O['on'](cc["Node"]["EventType"]["TOUCH_END"],function(Y){
            var rx=rp;
            if("BPoGB"==="ggJrn"){
              this["removeTouchAction"](),K.prototype.destroy.call(this);
            }
            else{
              O["active"]&&(Y["stopPropagation"](),X["updateValue"]&&X["updateValue"](X['wm']));
            }
          }
          ),this["alwaysShow"]){
            var C=this['wm']||0x0;
            this["setDefaultFirstSliderNum"](C);
          }
          else O["active"]=!0x1;
          this['Sm']=!0x0;
        }
      }
      ,'setLight':function(X,A){
        var rq=rR;
        if("mYKJL"==="mYKJL"){
          void 0x0===A&&(A=!0x1),X=Math["round"](X);
          var o=this['wm'];
          if(this["valueLabel"]?this['wm']=this["valueLabel"]["string"]=this["numbers"][X]:this['wm']=this["numbers"][X],A||o==this['wm']||this['Im'](),X%0x1==0x0){
            if("kkFWg"==="QFfav"){
              var w=null!==l&&V["apply"](this,arguments)||this;
              return w["totalWinTitle"]=void 0x0,w["collectButtonTitle"]=void 0x0,w["backgroundTint"]=void 0x0,w["twBgRaysAnim"]=void 0x0,w["twBgGlowA"]=void 0x0,w["yellowParticle"]=void 0x0,w["twFrameTop"]=void 0x0,w["twFrameBtm"]=void 0x0,w["twBgGlowB"]=void 0x0,w["circleGlow"]=void 0x0,w["buttomFrame"]=void 0x0,w["edgeCircleHolder"]=void 0x0,w["edgeDiamondHolder"]=void 0x0,w["btnFrameNode"]=void 0x0,w["btnEdgeCircleHolder"]=void 0x0,w["btnEdgeDiamondHolder"]=void 0x0,w['Pn']=void 0x0,w['Rn']=void 0x0,w;
            }
            else{
              var M=this['ym'][X];
              if(M==this['Bm'])return;
              M["setLight"](!0x0),this['Bm']&&this['Bm']["setLight"](!0x1),this['Bm']=M;
            }
          }
          else this['Bm']&&(this['Bm']["setLight"](!0x1),this['Bm']=null);
          this["saveValue"]&&this["saveValue"](this['wm']);
        }
        else{
          l&&V();
        }
      }
      ,'setDefaultFirstSliderNum':function(X){
        var rW=rR;
        var A=this["numbers"]["indexOf"](X);
        -0x1===A&&(A=0x0);
        var o=0xb7*A,M=-this['mm']-o;
        this["content"]['x']=M,this["setLight"](A,!0x0);
      }
      ,'setValue':function(X){
        this['wm']=X;
      }
      ,'getValue':function(){
        return this['wm'];
      }
      ,'updateSlider':function(){
        var rh=rR;
        this["setDefaultFirstSliderNum"](this['wm']);
      }
      ,'testSetSliderNum':function(){
        var rF=rR;
        this["setDefaultFirstSliderNum"](0x5*Math["floor"](0x15*Math["random"]()));
      }
      ,'Im':function(){
      }
    }
    );
    l["default"]=V,K["exports"]=l["default"],cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SettingSliderSingle"]=module.exports;
}).call(this);
