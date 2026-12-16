// Restored from the original Cocos module factory: LabelTheme
(function(){
var w=require;
var Q=module;
var S=exports;

  'use strict';
  var yJ=lf;
  if(!cc["_RF"]["push"](Q,"05b6c8yPn1LZIH3AnSTBq8U","LabelTheme")){
    S["__esModule"]=!0x0,S["default"]=void 0x0;
    var f={
    }
    ;
    f['Qr']="_updateRichText";
    f['Zr']="_isBold";
    f['Xr']="_isItalic";
    var I,R=function(W){
      var yc=yJ;
      if(W&&W["__esModule"])return W;
      if(null===W||"object"!=typeof W&&"function"!=typeof W)return{
        'default':W}
      ;
      var F=q(void 0x0);
      if(F&&F["has"](W))return F["get"](W);
      var b={
      }
      ,J=Object["defineProperty"]&&Object["getOwnPropertyDescriptor"];
      for(var E in W)if("default"!==E&&Object["prototype"]["hasOwnProperty"]["call"](W,E)){
        if("LwRus"!=="LwRus"){
          this['HM'](Y);
        }
        else{
          var U=J?Object["getOwnPropertyDescriptor"](W,E):null;
          U&&(U["get"]||U["set"])?Object["defineProperty"](b,E,U):b[E]=W[E];
        }
      }
      return b["default"]=W,F&&F["set"](W,b),b;
    }
    (require("./ResRC")),Z=require("./ResourceQualifierHelper"),H=require("./Utils"),G=require("./UIAppearanceHelper"),O=cc["Enum"](f),C=(0x0,H["getCocosMajor"])();
    I="number"==typeof C&&C>=0x4?function(W){
      var ye=yJ;
      return W["markForRender"](!0x0);
    }
    :function(W){
      var yE=yJ;
      return W["markForUpdateRenderData"](!0x0);
    }
    ;
    var Y={
    }
    ;
    Y["tooltip"]='';
    Y["default"]='';
    var p={
    }
    ;
    p["tooltip"]='';
    p["default"]="theme_font";
    var N={
    }
    ;
    N["tooltip"]='';
    N["default"]='';
    var y={
    }
    ;
    y["tooltip"]='';
    y["default"]='';
    var d={
    }
    ;
    d["tooltip"]='';
    d["default"]='';
    var x=cc["Class"]({
      'extends':cc["Component"],'ctor':function(){
      }
      ,'editor':!0x1,'properties':{
        'followThemeColor':!0x1,'followFont':!0x1,'domainKey':Y,'colorKey':{
          'tooltip':'','default':'','notify':function(){
            this['$r']();
          }
        }
        ,'fontFamilyKey':p,'fontKey':N,'fontWeightKey':y,'fontStyleKey':d}
      ,'onLoad':function(){
        var yU=yJ;
        if("rqmLT"==="rqmLT"){
          this['Jr']=this["node"]["getComponent"](cc["Label"]),this['Jr']||(this['Jr']=this["node"]["getComponent"](cc["RichText"])),this['$r'](),this['th']();
        }
        else{
          var W,F,b;
          if(U['dv'](!0x1,z['gl']),B===j["length"])k['iv']=g["getFilteredWinPositions"](T["rawData"]),W=!0x0,F=x,b=G,b=0x0;
          else{
            vS['iv']=vf["getWinLinesByPosition"](vn(vI[vR])),W=!0x0,F=vZ,vH["payoutNumberNodeHolder"]["active"]=!0x0;
            var J=vG["getWinValueByPosition"](vO(vC[vY]));
            vp["payoutNumberNodeHolder"]["setPosition"](vN['vv'](vy['iv'])),vd['Xd']["displayNumber"](J),vt["payoutNumberGlowVFX"]["setContentSize"](vx["payoutNumberNode"]["getContentSize"]()),b=[vq[vW]],vh++;
          }
          var E=[];
          b["forEach"](function(vU){
            var yz=yU;
            E["push"](W(vU,0xa));
          }
          ),vo["playSfx"](vM["GENERAL_AUDIO"]["payoutLine"]),vs['fv'](E,vw['iv'],W,!0x1,vQ['gl'],!0x0,F,void 0x0);
        }
      }
      ,'$r':function(){
        var yB=yJ;
        if("RoqqJ"!=="IFteV"){
          if(this["followThemeColor"]){
            var W=this["node"];
            if(this["domainKey"],this["colorKey"],W&&''!=this["colorKey"]){
              var F=G["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["colorKey"]);
              W["color"]=new cc["Color"](F['r'],F['g'],F['b']),W["opacity"]=F["getA"]();
            }
          }
        }
        else{
          var b=this["getFocusPoint"]();
          this["requestSnap"]=!0x1;
          var J=this['No']();
          this["currentTarget"]=J,this["currentIndex"]=this["outerCellsMatrix"][J][0x0]?this["outerCellsMatrix"][J][0x0]["zIndex"]:null,0x1===b["type"]?this["target"]=this['Ao'](J)-this["outerCellsMatrix"][J]["height"]-b["height"]+this["outerCellsMatrix"][J][0x0]["height"]/0x2:this["target"]=this['Ao'](J)-this["outerCellsMatrix"][J]["height"]-this["layoutSetting"]["spacingTop"];
          var E=this["content"]["height"]-this["viewSize"]["height"];
          E<0x0&&(E=0x0),this["target"]<=0x0?this["target"]=0x0:this["target"]>=E&&(this["target"]=E);
        }
      }
      ,'th':function(){
        var yj=yJ;
        var W=this;
        if(this["followFont"]){
          var F=this['Jr'];
          if(F){
            if("YqTcK"==="YqTcK"){
              if(F["offsetY"]=(0x0,G["getOffsetY"])(),this["fontFamilyKey"]&&this["domainKey"]){
                if("IwQLF"!=="XFTLt"){
                  var b=G["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["fontFamilyKey"]);
                  this['ih'](b);
                }
                else{
                  y["mainAvatarSpine"]["setCompleteListener"](Z["emptyFunc"]),d['Ws'](),b&&w();
                }
              }
              if(this["fontWeightKey"]){
                var J=this["fontWeightKey"];
                this['sh'](J);
              }
              if(this["fontStyleKey"]){
                var E=this["fontStyleKey"];
                this['eh'](E);
              }
              if(!this["fontFamilyKey"]&&this["fontKey"]&&this["domainKey"]){
                var U=G["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["fontKey"]);
                if("object"==typeof U)return void this['nh'](U);
                if(U){
                  if("QigHe"==="tSuFS"){
                    this['Qs']&&this['Qs']["displayNumber"](Y);
                  }
                  else{
                    var z=(0x0,Z["getResourceURL"])(U);
                    return void(z&&R["load"](z,cc["Font"],function(B,j){
                      B||W['nh'](j);
                    }
                    ));
                  }
                }
              }
            }
            else{
              void 0x0===w&&(Q=!0x0),this['gv']=S,this['Cv']=f,this['Mv']=R,this["symbolSpine"]["node"]["scale"]=0x1,I!==R["SLOT_INDEX"]["WILD"]&&(this["symbolSpine"]["skeletonData"]=Z["spineConfigHandler"]["getSymbolSpine"](H));
            }
          }
        }
      }
      ,'nh':function(W){
        var yk=yJ;
        if("EVkMm"==="bMsJo"){
          var b={
          }
          ;
          b["functionalRow"]=W;
          b["symbolSize"]=O;
          b["getItem"]=F["slotViewGetItem"];
          b["releaseItem"]=b["slotViewReleaseItem"];
          b["sortBottomItemToFront"]=J["sortBottomItemToFront"];
          var J={
          }
          ;
          J["scrollCallback"]=z;
          x[q]["init"](b),(H[I]=new E["startScroller"](U(J,B["startScrollerConfig"])))['on'](j["SCROLLER_EVENT"]["ACCELERATE"],k["onScrollerAccelerate"]);
          var E={
          }
          ;
          E["scrollCallback"]=C;
          E["getStopDistance"]=P;
          var U=g[T]=new x["stopScroller"](G(E,F["stopScrollerConfig"]));
          U['on'](L["SCROLLER_EVENT"]["DECELERATE"],v0["onScrollerDecelerate"]),U['on'](v1["SCROLLER_EVENT"]["END"],v2["onScrollerStop"]);
        }
        else{
          var F=this['Jr'];
          cc["isValid"](this["node"])&&(F["font"]=W,F instanceof cc["Label"]?I(F):F instanceof cc["RichText"]&&F[O['Qr']]());
        }
      }
      ,'ih':function(W){
        var yg=yJ;
        var F=this['Jr'];
        cc["isValid"](this["node"])&&(F["fontFamily"]=W,F instanceof cc["Label"]?I(F):F instanceof cc["RichText"]&&F[O['Qr']]());
      }
      ,'sh':function(W){
        var yT=yJ;
        var F=this['Jr'];
        cc["isValid"](this["node"])&&(F[O['Zr']]=W,F instanceof cc["Label"]?I(F):cc["RichText"]);
      }
      ,'eh':function(W){
        var yu=yJ;
        var F=this['Jr'];
        cc["isValid"](this["node"])&&(F[O['Xr']]=W,F instanceof cc["Label"]?I(F):cc["RichText"]);
      }
    }
    );
    S["default"]=x,Q["exports"]=S["default"],cc["_RF"]["pop"]();
  }
  function q(W){
    var yr=yJ;
    if("function"!=typeof WeakMap)return null;
    var F=new WeakMap(),b=new WeakMap();
    return(q=function(J){
      return J?b:F;
    }
    )(W);
  }

window.__FD_MODULES["LabelTheme"]=module.exports;
}).call(this);
