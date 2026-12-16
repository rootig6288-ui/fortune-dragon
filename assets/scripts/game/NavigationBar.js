// Restored from the original Cocos module factory: NavigationBar
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var FD=lf;
  if(!cc["_RF"]["push"](l,"0dc7dijGWtKO4QKzl8UL9Pz","NavigationBar")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=cc["_decorator"],M=A["ccclass"],w=A["property"],Q=function(S){
      var Fl=FD;
      function f(){
        var Fm=m;
        var I=null!==S&&S["apply"](this,arguments)||this;
        return I['jl']=void 0x0,I["animatedLayer"]=void 0x0,I["defaultLeftItem"]=void 0x0,I["rightItemContainer"]=void 0x0,I["leftItemContainer"]=void 0x0,I["middleItemContainer"]=void 0x0,I["titleLabel"]=void 0x0,I["background"]=void 0x0,I["shadow"]=void 0x0,I['xl']=[],I['Wl']=!0x1,I['Fl']=void 0x0,I;
      }
      return __extends(f,S),Object["defineProperty"](f["prototype"],"navigator",{
        'get':function(){
          return this['jl'];
        }
        ,'set':function(I){
          this['jl']=I;
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](f["prototype"],"topItem",{
        'get':function(){
          var FV=Fl;
          if(this['xl']&&this['xl']["length"]>0x0)return this['xl'][this['xl']["length"]-0x1];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](f["prototype"],"backItem",{
        'get':function(){
          var FX=Fl;
          if(this['xl']&&this['xl']["length"]>0x1)return this['xl'][this['xl']["length"]-0x2];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),f["prototype"]["onLoad"]=function(){
        var FA=Fl;
        var I=this["node"]["width"],R=this["node"]["height"];
        this["background"]["node"]["setContentSize"](I,R),this["shadow"]['y']=-R;
      }
      ,f["prototype"]["getBarHeight"]=function(I,R){
        var Fo=Fl;
        if("QNuQv"!=="QNuQv"){
          var C=p*M["SLOT_SIZE"]["row"],Y=(C+0x1)*w["SLOT_SIZE"]["row"]-0x1,p=[],N=!0x1;
          return Q?(S["forEach"](function(y){
            var FM=Fo;
            y<=Y&&(p["push"](y),y>=C&&(N=!0x0));
          }
          ),{
            'hasSelectedIndexInThisColumn':N,'selectedIndices':p}
          ):{
            'hasSelectedIndexInThisColumn':N,'selectedIndices':p}
          ;
        }
        else{
          var Z=this["node"]["width"],H=I["height"],G=R["top"],O=H+G;
          return this["animatedLayer"]["setContentSize"](Z,H),this["animatedLayer"]['y']=-G,this["node"]["height"]=O,this["shadow"]['y']=-H,this['Vl'](I["item_space_x"]),O;
        }
      }
      ,f["prototype"]["pushItem"]=function(I,R){
        var Fs=Fl;
        if(I){
          var Z=this['xl'][this['xl']["length"]-0x1],H=this["leftItemContainer"]["children"][0x0],G=this["middleItemContainer"]["children"][0x1],O=this["rightItemContainer"]["children"][0x0],C=Z?Z["title"]:'',Y=Z&&!Z["leftItem"],p=I["title"],N=void 0x0,y=void 0x0,x=I["rightItem"]instanceof cc["Node"]?I["rightItem"]:void 0x0,q=!0x0;
          if(this['xl']["push"](I),this['Wl']=R,I["middleItem"]instanceof cc["Node"]&&(y=I["middleItem"],I["title"]=''),I["leftItem"]instanceof cc["Node"])N=I["leftItem"],q=!0x1;
          else if(this['xl']["length"]>0x1){
            N=cc["instantiate"](this["defaultLeftItem"]),this['zl'](N);
            var W=N["children"]?N["getComponentInChildren"](cc["Label"]):void 0x0;
            W instanceof cc["Label"]&&C&&(W["string"]=C);
          }
          var F={
          }
          ;
          F["leftItem"]=H;
          F["middleItem"]=G;
          F["rightItem"]=O;
          F["title"]=C;
          F["useDefaultLeftItem"]=Y;
          var b={
          }
          ;
          b["leftItem"]=N;
          b["middleItem"]=y;
          b["rightItem"]=x;
          b["title"]=p;
          b["useDefaultLeftItem"]=q;
          R?this['ql'](F,b):(this['Kl'](H),this['Yl'](this["leftItemContainer"],N),this['Kl'](G),this['Yl'](this["middleItemContainer"],y),this['Kl'](O),this['Yl'](this["rightItemContainer"],x),this["titleLabel"]["string"]=p,this['Fl']=this["titleLabel"]["node"]["color"],"land"===shell["environment"]["getOrientationMode"]()&&(this["titleLabel"]["fontSize"]=0x2a,this["titleLabel"]["lineHeight"]=0x32));
        }
      }
      ,f["prototype"]["popItem"]=function(I){
        var Fw=Fl;
        if("DIWNH"!=="ltSep"){
          var R=this["topItem"];
          if(R){
            if("atrrC"!=="Ywbsk"){
              var Z=this["backItem"];
              if(this['xl']["pop"](),!Z)return this["titleLabel"]["string"]='',this["rightItemContainer"]["removeAllChildren"](!0x1),this["leftItemContainer"]["removeAllChildren"](!0x1),this["middleItemContainer"]["children"][0x1]&&this["middleItemContainer"]["children"][0x1]["removeFromParent"](!0x1),void(this['Fl']=this["titleLabel"]["node"]["color"]);
              var H=this['xl'][this['xl']["length"]-0x2],G='';
              H&&!H["middleItem"]&&(G=H["title"]);
              var O=this["leftItemContainer"]["children"][0x0],C=this["middleItemContainer"]["children"][0x1],Y=this["rightItemContainer"]["children"][0x0],p=C?'':R["title"],N=!R["leftItem"],y=Z["title"],x=void 0x0,q=void 0x0,W=Z["rightItem"]instanceof cc["Node"]?Z["rightItem"]:void 0x0,F=!0x0;
              if(Z["middleItem"]instanceof cc["Node"]&&(q=Z["middleItem"],Z["title"]=''),Z["leftItem"]instanceof cc["Node"])x=Z["leftItem"],F=!0x1;
              else if(this['xl']["length"]>0x1){
                if("CVKkG"!=="gBGyc"){
                  x=cc["instantiate"](this["defaultLeftItem"]),this['zl'](x);
                  var b=x["children"]?x["getComponentInChildren"](cc["Label"]):null;
                  b&&(b["string"]=G);
                }
                else{
                  M["uiStateStatus"]=Z["End"],w&&Q(),(null==S?void 0x0:q["after"])&&G["after"]();
                }
              }
              var J={
              }
              ;
              J["leftItem"]=O;
              J["middleItem"]=C;
              J["rightItem"]=Y;
              J["title"]=p;
              J["useDefaultLeftItem"]=N;
              var E={
              }
              ;
              E["leftItem"]=x;
              E["middleItem"]=q;
              E["rightItem"]=W;
              E["title"]=y;
              E["useDefaultLeftItem"]=F;
              I?this['Jl'](J,E):(this['Kl'](O),this['Yl'](this["leftItemContainer"],x),this['Kl'](C),this['Yl'](this["middleItemContainer"],q),this['Kl'](Y),this['Yl'](this["rightItemContainer"],W),this["titleLabel"]["string"]=y,this['Fl']=this["titleLabel"]["node"]["color"]);
            }
            else{
              this['P']=J["STOPPED"],this['Kr']();
            }
          }
        }
        else{
          X["playFinalMultiplierFlyToInfobar"](A["playInfobarEffect"]["bind"](O),!0x0,M);
        }
      }
      ,f["prototype"]["enableButtons"]=function(){
        var FQ=Fl;
        if("NnWwd"==="IWsDy"){
          this['zi']&&this['zi']["getScrollY"]()>0x0?this["dir"]=l["RIGHT"]:this['zi']&&this['zi']["getScrollY"]()<0x0&&(this["dir"]=V["LEFT"]);
        }
        else{
          var I=this["leftItemContainer"]["children"][0x0],R=this["rightItemContainer"]["children"][0x0];
          if(I){
            var Z=I["getComponent"](cc["Button"]);
            Z&&(Z["interactable"]=!0x0);
          }
          if(R){
            var H=R["getComponent"](cc["Button"]);
            H&&(H["interactable"]=!0x0);
          }
        }
      }
      ,f["prototype"]["disableButtons"]=function(){
        var FS=Fl;
        var I=this["leftItemContainer"]["children"][0x0],R=this["rightItemContainer"]["children"][0x0];
        if(I){
          var Z=I["getComponent"](cc["Button"]);
          Z&&(Z["interactable"]=!0x1);
        }
        if(R){
          var H=R["getComponent"](cc["Button"]);
          H&&(H["interactable"]=!0x1);
        }
      }
      ,f["prototype"]["setTitleColor"]=function(I){
        var Ff=Fl;
        this["titleLabel"]["node"]["color"]=I;
      }
      ,f["prototype"]["setTitleSize"]=function(I){
        var Fn=Fl;
        this["titleLabel"]["fontSize"]=I;
      }
      ,f["prototype"]["removeItemsAtIndex"]=function(I){
        var FI=Fl;
        this['xl']["length"]<=I||this['xl']["splice"](I,0x1);
      }
      ,f["prototype"]['Ql']=function(I){
        var FR=Fl;
        I["node"]["setContentSize"](this["titleLabel"]["node"]["width"],this["titleLabel"]["node"]["height"]),I["string"]=this["titleLabel"]["string"],I["fontSize"]=this["titleLabel"]["fontSize"],I["lineHeight"]=this["titleLabel"]["lineHeight"],I["verticalAlign"]=0x1,this["titleLabel"]["font"]&&(I["font"]=this["titleLabel"]["font"]);
      }
      ,f["prototype"]['zl']=function(I){
        var FZ=Fl;
        if("luYTw"==="luYTw"){
          var R=new cc["Component"]["EventHandler"]();
          R["target"]=this["node"],R["component"]="NavigationBar",R["handler"]="onLeftItemPressed",I["getComponent"](cc["Button"])["clickEvents"]["push"](R);
        }
        else{
          var Z=this;
          this['Vs'](),this['zs'](),this["mainAvatarSpine"]["setAnimation"](0x0,this["MAIN_SPINE_ANIM"]["WILD_COLLECT"],!0x1),this["mainAvatarSpine"]["setCompleteListener"](function(){
            var FH=FZ;
            Z["mainAvatarSpine"]["setCompleteListener"](Z["emptyFunc"]),Z['Ws'](),M&&V();
          }
          );
        }
      }
      ,f["prototype"]['Vl']=function(I){
        var FG=Fl;
        if("HvTkW"!=="TgWWF"){
          var R=this["node"]["width"],Z=this["leftItemContainer"],H=-R/0x2+I+Z["width"]/0x2,G=this["rightItemContainer"],O=R/0x2-I-G["width"]/0x2;
          Z['x']=H,G['x']=O;
        }
        else{
          var C=this;
          this['tv']["forEach"](function(Y){
            var FO=FG;
            Y["clear"](),C['bv'](Y["node"]);
          }
          );
        }
      }
      ,f["prototype"]["onLeftItemPressed"]=function(){
        var FC=Fl;
        var I=this["navigator"];
        if(this["navigator"]["topController"],I&&I["topController"]){
          var R=this['Wl'];
          this["navigator"]["popController"](R);
        }
      }
      ,f["prototype"]['ql']=function(I,R){
        var FY=Fl;
        var Z=I["leftItem"],H=I["middleItem"],G=I["rightItem"],O=I["title"],C=I["useDefaultLeftItem"],Y=R["leftItem"],p=R["middleItem"],N=R["rightItem"],y=R["title"],d=R["useDefaultLeftItem"],x=!H&&!p;
        this['Zl'](x,O,y,H,p),this['Xl'](d,C,x,Z,Y),this['$l'](G,N);
      }
      ,f["prototype"]['Jl']=function(I,R){
        var Fp=Fl;
        var Z=I["leftItem"],H=I["middleItem"],G=I["rightItem"],O=I["title"],C=I["useDefaultLeftItem"],Y=R["leftItem"],p=R["middleItem"],N=R["rightItem"],y=R["title"],d=R["useDefaultLeftItem"],x=!H&&!p;
        this['tf'](x,O,y,H,p),this['if'](d,C,x,Z,Y),this['$l'](G,N);
      }
      ,f["prototype"]['Zl']=function(I,R,Z,H,G,O){
        var FN=Fl;
        if(I){
          var C=this["middleItemContainer"],Y=this["leftItemContainer"],p=C['x']-C["width"]*C["anchorX"]-Y['x']-Y["width"]*(0x1-Y["anchorX"]);
          if(R){
            if("NwpzX"==="NwpzX"){
              var N=this["titleLabel"]["node"],y=N["parent"]["convertToWorldSpaceAR"](cc['v2'](N['x'],N['y'])),x=this["animatedLayer"]["convertToNodeSpaceAR"](y),q=new cc["Node"](),W=q["addComponent"](cc["Label"]);
              q["parent"]=this["animatedLayer"],q["position"]=x,W["node"]["color"]=this['Fl'],this['Ql'](W);
              var F=cc["spawn"](cc["moveBy"](0.2,cc['v2'](-p/0x2,0x0))["easing"](cc["easeIn"](0x3)),cc["fadeOut"](0.2)["easing"](cc["easeIn"](0x3)));
              q["runAction"](cc["sequence"](F,cc["callFunc"](function(){
                var Fy=FN;
                q["active"]=!0x1,q["removeFromParent"]();
              }
              )));
            }
            else{
              M["appStateStatus"]=Z["End"],w&&Q(),(null==S?void 0x0:q["after"])&&G["after"]();
            }
          }
          C['x']+=p,C["opacity"]=0x0,this["titleLabel"]["string"]=Z;
          var b=cc["spawn"](cc["moveBy"](0.3,cc['v2'](-p,0x0))["easing"](cc["easeOut"](0x3)),cc["fadeIn"](0.3)["easing"](cc["easeIn"](0x3)));
          C["runAction"](cc["sequence"](cc["delayTime"](0.1),b,cc["callFunc"](function(){
            var Fd=FN;
            if("DGWWL"!=="DGWWL"){
              this['bi'](),this["init"](this['Si']);
            }
            else{
              C["active"]=!0x0,C["opacity"]=0xff,O&&O();
            }
          }
          )));
        }
        else this['sf'](H,G,Z,O);
      }
      ,f["prototype"]['Xl']=function(R,Z,H,G,O,Y){
        var Ft=Fl;
        if("ryQet"!=="ryQet"){
          return J["isRTLLanguage"]&&V["isRTLLanguage"]();
        }
        else{
          var N=this;
          if(R&&Z&&H){
            var x=void 0x0,q=void 0x0,W=void 0x0,F=void 0x0;
            if(G&&G["children"]&&(x=G["getComponentInChildren"](cc["Label"]),q=G["getComponentInChildren"](cc["Sprite"])),O&&O["children"]&&(W=O["getComponentInChildren"](cc["Label"]),F=O["getComponentInChildren"](cc["Sprite"])),W){
              if("MFTms"==="MFTms"){
                if(x){
                  var J=x["node"],E=J['x'],U=J["width"],z=J["anchorX"],B=E-U*z-E-U*(0x1-z),j=cc["spawn"](cc["moveBy"](0.2,cc['v2'](0x2*-B,0x0))["easing"](cc["easeOut"](0x3)),cc["fadeOut"](0.2)["easing"](cc["easeIn"](0x3)));
                  J["runAction"](cc["sequence"](j,cc["callFunc"](function(){
                    var Fx=Ft;
                    if("BevHi"==="tTSgv"){
                      return this["holders"];
                    }
                    else{
                      J["active"]=!0x1;
                    }
                  }
                  )));
                }
                var k=this["middleItemContainer"],T=this["leftItemContainer"],P=k['x']-k["width"]*k["anchorX"]-T['x']-T["width"]*(0x1-T["anchorX"]),L=F["node"],v0=W["node"];
                O&&T["addChild"](O),L["active"]=!0x1,v0["opacity"]=0x0,v0['x']+=P/0x2;
                var v1=cc["spawn"](cc["moveBy"](0.2,cc['v2'](-P/0x2,0x0))["easing"](cc["easeOut"](0x3)),cc["fadeIn"](0.2)["easing"](cc["easeIn"](0x3)));
                v0["runAction"](cc["sequence"](cc["delayTime"](0.2),v1,cc["callFunc"](function(){
                  var Fq=Ft;
                  v0["opacity"]=0xff,L["active"]=!0x0,G&&G["removeFromParent"](!0x1),Y&&Y();
                }
                )));
              }
              else{
                var v4=this["dataSource"]["transactionModel"]["totalWinAmount"],v5=this["getWinThresholds"](),v6=v4;
                if(v5["bigWinThreshold"]&&v6>=v5["bigWinThreshold"])v5["emitSocialBigWinStart"](),this["runBigPrizeState"](v6,function(){
                  var FW=Ft;
                  Z["emitSocialBigWinEnd"](),H();
                }
                );
                else if(v5["mediumWinThreshold"]&&v6>=v5["mediumWinThreshold"])this["runMediumPrizeState"](v6,P);
                else if(v6>0x0)this["runSmallPrizeState"](v6,E);
                else{
                  var v7=this["dataSource"]["playerModel"]["balance"];
                  Z["settingMenuHelper"]["setBalance"](v7),H&&G();
                }
              }
            }
            else this['ef'](G,O,Y);
          }
          else if(R&&Z&&G){
            if(x=void 0x0,q=void 0x0,G&&G["children"]&&(x=G["getComponentInChildren"](cc["Label"]),q=G["getComponentInChildren"](cc["Sprite"])),!x||!q)return void this['ef'](G,O,Y);
            var v2=q["node"],v3=x["node"];
            B=v3['x']-v3["width"]*v3["anchorX"]-v2['x']-v2["width"]*(0x1-v2["anchorX"]),j=cc["spawn"](cc["moveBy"](0.2,cc['v2'](-B,0x0))["easing"](cc["easeOut"](0x3)),cc["fadeOut"](0.2)["easing"](cc["easeIn"](0x3))),v3["runAction"](cc["sequence"](j,cc["callFunc"](function(){
              var Fh=Ft;
              G&&G["removeFromParent"](!0x1),O&&N["leftItemContainer"]["addChild"](O),Y&&Y();
            }
            )));
          }
          else this['ef'](G,O,Y);
        }
      }
      ,f["prototype"]['if']=function(I,R,Z,H,G,O){
        var FF=Fl;
        if("rvHJE"!=="kCSRT"){
          if(I&&R&&Z){
            var C=void 0x0,Y=void 0x0,N=void 0x0,x=void 0x0;
            if(H&&H["children"]&&(C=H["getComponentInChildren"](cc["Label"]),Y=H["getComponentInChildren"](cc["Sprite"])),G&&G["children"]&&(N=G["getComponentInChildren"](cc["Label"]),x=G["getComponentInChildren"](cc["Sprite"])),!N||!C)return void this['ef'](H,G,O);
            var q=this["middleItemContainer"],W=this["leftItemContainer"],F=q['x']-q["width"]*q["anchorX"]-W['x']-W["width"]*(0x1-W["anchorX"]),J=C["node"],E=Y["node"],U=J['x']-J["width"]*J["anchorX"]-E['x']-E["width"]*(0x1-E["anchorX"]),z=cc["spawn"](cc["moveBy"](0.2,cc['v2'](F/0x2,0x0))["easing"](cc["easeOut"](0x3)),cc["fadeOut"](0.2)["easing"](cc["easeIn"](0x3)));
            if(G){
              J["runAction"](cc["sequence"](z,cc["callFunc"](function(){
                var Fb=FF;
                J["active"]=!0x1;
              }
              )));
              var B=N["node"],j=x["node"];
              j["active"]=!0x1,B["opacity"]=0x0,W["addChild"](G),B['x']-=0x2*U;
              var k=cc["spawn"](cc["moveBy"](0.2,cc['v2'](0x2*U,0x0))["easing"](cc["easeOut"](0x3)),cc["fadeIn"](0.2)["easing"](cc["easeIn"](0x3)));
              B["runAction"](cc["sequence"](cc["delayTime"](0.2),k,cc["callFunc"](function(){
                var FJ=FF;
                B["opacity"]=0xff,j["active"]=!0x0,H&&H["removeFromParent"](!0x1),O&&O();
              }
              )));
            }
            else J["runAction"](cc["sequence"](z,cc["callFunc"](function(){
              var Fc=FF;
              H&&H["removeFromParent"](!0x1),O&&O();
            }
            )));
          }
          else if(I&&R){
            if(N=void 0x0,x=void 0x0,G&&G["children"]&&(N=G["getComponentInChildren"](cc["Label"]),x=G["getComponentInChildren"](cc["Sprite"])),!N||!x)return void this['ef'](H,G,O);
            var T=N["node"],P=x["node"];
            U=T['x']-T["width"]*T["anchorX"]-P['x']-P["width"]*(0x1-P["anchorX"]),H&&H["removeFromParent"](!0x1),G&&this["leftItemContainer"]["addChild"](G),T["opacity"]=0x0,T['x']-=0x2*U,k=cc["spawn"](cc["moveBy"](0.2,cc['v2'](0x2*U,0x0))["easing"](cc["easeOut"](0x3)),cc["fadeIn"](0.2)["easing"](cc["easeIn"](0x3))),T["runAction"](cc["sequence"](cc["delayTime"](0.2),k,cc["callFunc"](function(){
              var Fe=FF;
              T["opacity"]=0xff,O&&O();
            }
            )));
          }
          else this['ef'](H,G,O);
        }
        else{
          this["midSlotNodeHover"]["opacity"]=0x33;
        }
      }
      ,f["prototype"]['tf']=function(I,R,Z,H,G,O){
        var FE=Fl;
        if("xmePX"!=="xmePX"){
          this['Ne'](),O["gameDataSource"]["transactionModel"]["stateTransitionTo"]===M["SpinType"]["NORMAL"]?Z["playNormalBgm"]():w["playBonusBgm"](),Q&&S();
        }
        else{
          if(I){
            var C=this["leftItemContainer"],Y=this["middleItemContainer"],p=Y['x']-Y["width"]*Y["anchorX"]-C['x']-C["width"]*(0x1-C["anchorX"]);
            if(R){
              var N=this["titleLabel"]["node"]["parent"]["convertToWorldSpaceAR"](cc['v2'](this["titleLabel"]["node"]['x'],this["titleLabel"]["node"]['y'])),y=this["animatedLayer"]["convertToNodeSpaceAR"](N),x=new cc["Node"]();
              x["addComponent"](cc["Label"]);
              var q=x["getComponent"](cc["Label"]);
              x["parent"]=this["animatedLayer"],q["node"]["color"]=this['Fl'],x["position"]=y,this['Ql'](q);
              var W=cc["spawn"](cc["moveBy"](0.2,cc['v2'](p/0x2,0x0))["easing"](cc["easeOut"](0x3)),cc["fadeOut"](0.2)["easing"](cc["easeOut"](0x3)));
              x["runAction"](cc["sequence"](W,cc["callFunc"](function(){
                var FU=FE;
                x["active"]=!0x1,x["removeFromParent"]();
              }
              )));
            }
            this["titleLabel"]["string"]=Z,Y['x']-=p/0x2,Y["opacity"]=0x0;
            var F=cc["spawn"](cc["moveBy"](0.3,cc['v2'](p/0x2,0x0))["easing"](cc["easeOut"](0x3)),cc["fadeIn"](0.3)["easing"](cc["easeIn"](0x3)));
            this["middleItemContainer"]["runAction"](cc["sequence"](cc["delayTime"](0.1),F,cc["callFunc"](function(){
              var Fz=FE;
              Y["active"]=!0x0,Y["opacity"]=0xff,O&&O();
            }
            )));
          }
          else this['sf'](H,G,Z,O);
        }
      }
      ,f["prototype"]['ef']=function(I,R,Z){
        var FB=Fl;
        if("hwkMG"!=="NwcIe"){
          var H=this["leftItemContainer"];
          I&&I["removeFromParent"](!0x1),R&&this["leftItemContainer"]["addChild"](R),H["opacity"]=0x0,H["runAction"](cc["sequence"](cc["fadeIn"](0.3)["easing"](cc["easeOut"](0x3)),cc["callFunc"](function(){
            Z&&Z();
          }
          )));
        }
        else{
          l&&V();
        }
      }
      ,f["prototype"]['sf']=function(I,R,Z,H){
        var Fj=Fl;
        var G=this["middleItemContainer"];
        I&&I["removeFromParent"](!0x1),R&&G["addChild"](R),this["titleLabel"]["string"]=Z,G["opacity"]=0x0,G["runAction"](cc["sequence"](cc["fadeIn"](0.3),cc["callFunc"](function(){
          H&&H();
        }
        )));
      }
      ,f["prototype"]['$l']=function(I,R,Z){
        var Fk=Fl;
        if("LTqjF"!=="LTqjF"){
          var G=this["contentNode"],O=this["navigationBar"]["node"]["active"]?this["navigationBar"]["node"]["height"]:this["statusBarPlaceholderNode"]["height"],C=this["node"]["height"]-O;
          G["setContentSize"](this["node"]["width"],C),G['y']=-O;
        }
        else{
          var H=this;
          I&&I["removeFromParent"](!0x1),R&&this["rightItemContainer"]["addChild"](R),this["rightItemContainer"]["opacity"]=0x0,this["rightItemContainer"]["runAction"](cc["sequence"](cc["fadeIn"](0.3)["easing"](cc["easeOut"](0x3)),cc["callFunc"](function(){
            var Fg=Fk;
            if("NeXPF"==="NeXPF"){
              H['Fl']=H["titleLabel"]["node"]["color"],Z&&Z();
            }
            else{
              K();
            }
          }
          )));
        }
      }
      ,f["prototype"]['Kl']=function(I){
        var FT=Fl;
        I&&I["parent"]&&I["removeFromParent"](!0x1);
      }
      ,f["prototype"]['Yl']=function(I,R){
        var Fu=Fl;
        I&&R&&I["addChild"](R);
      }
      ,__decorate([w(cc["Node"])],f["prototype"],"animatedLayer",void 0x0),__decorate([w(cc["Prefab"])],f["prototype"],"defaultLeftItem",void 0x0),__decorate([w(cc["Node"])],f["prototype"],"rightItemContainer",void 0x0),__decorate([w(cc["Node"])],f["prototype"],"leftItemContainer",void 0x0),__decorate([w(cc["Node"])],f["prototype"],"middleItemContainer",void 0x0),__decorate([w(cc["Label"])],f["prototype"],"titleLabel",void 0x0),__decorate([w(cc["Sprite"])],f["prototype"],"background",void 0x0),__decorate([w(cc["Node"])],f["prototype"],"shadow",void 0x0),__decorate([M],f);
    }
    (cc["Component"]);
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["NavigationBar"]=module.exports;
}).call(this);
