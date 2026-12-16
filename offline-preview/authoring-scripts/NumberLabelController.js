// Restored from the original Cocos module factory: NumberLabelController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var cr=lf;
  if(!cc["_RF"]["push"](l,"b6e176hgIFCvo12TMjQIRc7","NumberLabelController")){
    if("QUzJK"==="hLFsU"){
      return!(!this['Uf']["includes"](K+0x1)||this['gl']);
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./NumberDisplayInterface"),M=require("./Utils"),w=cc["_decorator"]["ccclass"],Q=function(S){
        var cP=cr;
        function f(){
          var ca=m;
          var I=null!==S&&S["apply"](this,arguments)||this;
          return I['bd']=!0x1,I['yd']=0x0,I['Cd']=0x0,I['Jr']=void 0x0,I;
        }
        return __extends(f,S),f["prototype"]["onLoad"]=function(){
          var ci=cP;
          this['yd']=this["numberContainer"]["scaleX"],this['Cd']=this["numberContainer"]["scaleY"],this['Id'](),this["numberContainer"]['on'](cc["Node"]["EventType"]["SIZE_CHANGED"],this["resizeNumberIfNeeded"],this);
        }
        ,f["prototype"]["setPrefix"]=function(I){
          this['Ud']=I;
        }
        ,f["prototype"]["displayNumber"]=function(I,R,Z){
          var cL=cP;
          void 0x0===R&&(R=!0x0),this['kd']=Z;
          var H=this["getNumberList"](I,R);
          if(this['Jr']["string"]=this['Ud']?this['Ud']+H:H,R){
            if("GKrbe"!=="GKrbe"){
              this['In']=K;
            }
            else{
              var G=this['kd'];
              this['kd']=null,G&&G();
            }
          }
        }
        ,f["prototype"]["getNumberList"]=function(I,R){
          var e0=cP;
          var Z=/(?:\d+)(?:\.\d+)?/gm["exec"](I["toString"]());
          if(Z){
            if("CuAfe"==="CuAfe"){
              var H=parseFloat(Z[0x0]),G=this['Md'](H,R);
              return "number"==typeof I?G:I["replace"](Z[0x0],G);
            }
            else{
              return this['v_'];
            }
          }
          return I["toString"]();
        }
        ,f["prototype"]['Md']=function(I,R){
          var e1=cP;
          if("TLWzw"==="TLWzw"){
            var Z=I,H='',G=0x1;
            this["enableShortenNumber"]&&I>0x3e7&&(G=0x3e8,H='k');
            var O=!M["getDefaultCurrencyFormat"]()["hideDecimal"]&&this["enableDecimal"];
            return Z=O?Math["floor"](Z/G):Math["round"](Z/G),this["enableComma"]&&(Z=this["numberWithComma"](Z)),O&&(Z+=this['Bd'](I,R)),Z+H;
          }
          else{
            var C=this['hh'];
            this['lh']&&(C["visibility"]=this['uh']+=l/this['lh']),this['fh']&&(C["time"]=(this['ah']+=V/this['fh'])%0x1);
          }
        }
        ,f["prototype"]['Bd']=function(I,R){
          var e2=cP;
          var Z,H,G,O=M["getDefaultCurrencyFormat"]()["decimalSeparator"];
          this["enableShortenNumber"]&&I>0x3e7?(Z=Math["round"](I/0x64)/0xa,H=0x2,G=R?'':O+'0'):(Z=I,H=0x3,G=O+'00');
          var C=Z["toString"]();
          if(-0x1!==C["indexOf"](O))for(G=C["substring"](C["indexOf"](O),C["indexOf"](O)+H);
          G["length"]!==H;
          )G+='0';
          return G;
        }
        ,f["prototype"]["clear"]=function(){
          var e3=cP;
          if("NTmLc"!=="wVcBQ"){
            this['Jr']["string"]='',this['wd']();
          }
          else{
            var I=null!==l&&V["apply"](this,arguments)||this;
            return I["labelHolder"]=void 0x0,I["sprite"]=void 0x0,I["layout"]=void 0x0,I["background"]=void 0x0,I["payoutNumber"]=[],I["payoutValue"]=[],I["numberHolder"]=void 0x0,I["label"]=void 0x0,I["symbolSpine"]=void 0x0,I["popOutLayout"]=void 0x0,I;
          }
        }
        ,f["prototype"]["resizeNumberIfNeeded"]=function(){
          var e4=cP;
          if("QZYbL"==="zakok"){
            G&&!M["done"]&&(Z=w["return"])&&Q["call"](S);
          }
          else{
            var I=this;
            if(!this['bd']){
              if("lrCdj"!=="uNyJt"){
                var R=this["numberContainer"]["width"],Z=this["maxContainerSize"]/R,H=R*this["numberContainer"]["scaleX"],G=this['kd'];
                if(this['kd']=null,isFinite(Z)&&!this['bd']&&Math["round"](H)>this["maxContainerSize"]){
                  this['bd']=!0x0;
                  var O=Z-0.06,C=function(){
                    I['bd']=!0x1,G&&G();
                  }
                  ;
                  this['Gd']?this['Gd'](this["numberContainer"],O,Z,C):this['Hd'](O,Z,C);
                }
                else M["delayCallback"](0x0)(function(){
                  G&&G();
                }
                );
              }
              else{
                this['cp']||(this['lp']=!0x1,this['vp']=!0x1,this["subControllerHolder"]["height"]=X,this["subControllerHolder"]['y']=-A,this['_p']=G,this["subControllerBG"]["height"]=this['yp']()+M);
              }
            }
          }
        }
        ,f["prototype"]['wd']=function(){
          var e5=cP;
          this['yd']&&this['Cd']&&(this["numberContainer"]["scaleX"]=this['yd'],this["numberContainer"]["scaleY"]=this['Cd']);
        }
        ,f["prototype"]['Hd']=function(I,R,Z){
          var e6=cP;
          this["numberContainer"]["runAction"](cc["sequence"](cc["scaleTo"](0.08,I),cc["scaleTo"](0.05,R),cc["callFunc"](Z,this)));
        }
        ,f["prototype"]['Id']=function(){
          var e7=cP;
          if("Uhgyt"!=="Uhgyt"){
            V["node"]["setPosition"](X,A);
          }
          else{
            this['Jr']=this["numberContainer"]["getComponent"](cc["Label"]),this['Jr']||(this['Jr']=this["numberContainer"]["addComponent"](cc["Label"]),this['Jr']["fontSize"]=0x2d,this['Jr']["lineHeight"]=0x3c,this['Jr']["string"]='');
          }
        }
        ,f["prototype"]["onDestroy"]=function(){
          var e8=cP;
          if("uIREj"!=="XlBPI"){
            this['kd']=null,this['Gd']=null;
          }
          else{
            this['Pv']=!0x1,this["node"]["stopAllActions"](),this["node"]["runAction"](cc["sequence"](cc["fadeTo"](this['Ev'],this['Lv']),cc["callFunc"](function(){
              X&&A();
            }
            )));
          }
        }
        ,__decorate([w],f);
      }
      (A["default"]);
      V["default"]=Q,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["NumberLabelController"]=module.exports;
}).call(this);
