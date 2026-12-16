// Restored from the original Cocos module factory: GPopOutItem
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var R2=lf;
  if(!cc["_RF"]["push"](V,"95f56IrxixBC6C3m9p78Odm","GPopOutItem")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M=require("./PopOutItem"),w=require("./SlotProperties"),Q=require("./AudioManager"),S=require("./GeneralAudio"),I=require("./SpineConfigHandler"),R=require("./GConstants"),Z=cc["_decorator"],H=Z["ccclass"],G=Z["property"],O=function(C){
      var R3=R2;
      if("vgaSS"!=="aEXPW"){
        function Y(){
          var R4=R3;
          if("NZMjW"==="uwdma"){
            var N=null!==G&&V["apply"](this,arguments)||this;
            return N['bd']=!0x1,N['yd']=0x0,N['Cd']=0x0,N['Jr']=void 0x0,N;
          }
          else{
            var p=null!==C&&C["apply"](this,arguments)||this;
            return p["labelHolder"]=void 0x0,p["sprite"]=void 0x0,p["layout"]=void 0x0,p["background"]=void 0x0,p["payoutNumber"]=[],p["payoutValue"]=[],p["numberHolder"]=void 0x0,p["label"]=void 0x0,p["symbolSpine"]=void 0x0,p["popOutLayout"]=void 0x0,p;
          }
        }
        return __extends(Y,C),Y["prototype"]["unuse"]=function(){
          var R5=R3;
          this["node"]["opacity"]=0x0;
        }
        ,Y["prototype"]["reuse"]=function(){
          var R6=R3;
          this["node"]["opacity"]=0x0;
        }
        ,Y["prototype"]["showItem"]=function(p,N,y,d,x,q){
          var R7=R3;
          if("GZonS"==="GZonS"){
            this["node"]["active"]=!0x0,this['we'](q,d),this["setPayoutValue"](d,N);
            var W=I["spineConfigHandler"]["getSymbolSpine"](d);
            this["symbolSpine"]["node"]["active"]=!0x0,this["symbolSpine"]["skeletonData"]=W,this["symbolSpine"]["setAnimation"](0x0,"win_idle",!0x0),this["node"]["setScale"](0x1),this["node"]["setPosition"](x['x'],x['y']),this["node"]["stopAllActions"](),this["node"]["opacity"]=0x0,this["node"]["runAction"](cc["sequence"](cc["fadeTo"](0.2,0xff),cc["callFunc"](function(){
              p&&p();
            }
            ))),Q["playSfx"](S["GENERAL_AUDIO"]["uiInfo"]);
          }
          else{
            G["setMute"](V);
          }
        }
        ,Y["prototype"]["hideItem"]=function(){
          var R8=R3;
          this["node"]["opacity"]=0x0,this["node"]["active"]=!0x1;
        }
        ,Y["prototype"]['we']=function(p,N){
          var R9=R3;
          this['te'](),this["background"]["node"]["width"]=N===w["SLOT_INDEX"]["WILD"]?0x1c2:0x190;
          var y=0x0;
          p?(this["background"]["node"]["anchorX"]=this["node"]["anchorX"]=0.275,y=N===w["SLOT_INDEX"]["WILD"]?0x12c:0xf0,this["background"]["node"]["setPosition"](-0x14,0x0),this["labelHolder"]["setPosition"](y,0x0),this["label"]["node"]["setPosition"](0x32,0x0)):(this["background"]["node"]["anchorX"]=this["node"]["anchorX"]=0.7,y=N===w["SLOT_INDEX"]["WILD"]?-0x168:-0x10e,this["background"]["node"]["setPosition"](0x8,0x0),this["labelHolder"]["setPosition"](y,0x0),this["label"]["node"]["setPosition"](-0x32,0x0)),this["node"]["setContentSize"](this["background"]["node"]["width"]*this["background"]["node"]["scaleX"],this["background"]["node"]["height"]*this["background"]["node"]["scaleY"]);
        }
        ,Y["prototype"]['te']=function(){
          var Rv=R3;
          this["popOutLayout"]["horizontalDirection"]=R["HORIZONTAL_DIRECTION"];
        }
        ,Y["prototype"]["setPayoutValue"]=function(p,N){
          var RK=R3;
          var y=this,d=N[p],x=Object["keys"](d);
          x["reverse"](),p!==w["SLOT_INDEX"]["SCATTER"]?(this["numberHolder"]["active"]=!0x0,this["label"]["node"]["active"]=!0x1,this["payoutNumber"]["forEach"](function(q,W){
            var RD=RK;
            var F=q["getComponent"]("NumberDisplayController");
            F["clear"](),F["displayNumber"](x[W]);
            var b=y["payoutValue"][0x0]["getComponent"]("NumberDisplayController");
            b["clear"](),b["displayNumber"](d[x[0x0]]);
          }
          )):(this["numberHolder"]["active"]=!0x1,this["label"]["node"]["active"]=!0x0,p===w["SLOT_INDEX"]["SCATTER"]?this["label"]["string"]=shell["I18n"]['t']("PopOutSymbolDesc.ScatterDesc"):this["label"]["string"]='');
        }
        ,__decorate([G(cc["Node"])],Y["prototype"],"labelHolder",void 0x0),__decorate([G(cc["Sprite"])],Y["prototype"],"sprite",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"layout",void 0x0),__decorate([G(cc["Sprite"])],Y["prototype"],"background",void 0x0),__decorate([G([cc["Node"]])],Y["prototype"],"payoutNumber",void 0x0),__decorate([G([cc["Node"]])],Y["prototype"],"payoutValue",void 0x0),__decorate([G(cc["Node"])],Y["prototype"],"numberHolder",void 0x0),__decorate([G(cc["Label"])],Y["prototype"],"label",void 0x0),__decorate([G(sp["Skeleton"])],Y["prototype"],"symbolSpine",void 0x0),__decorate([G(cc["Layout"])],Y["prototype"],"popOutLayout",void 0x0),__decorate([H],Y);
      }
      else{
        if(this['xn']&&!(this['Qm']["length"]<0x1)){
          this['xn']["showClickEffect"](G["getLocation"]());
          var p=this['Qm']["shift"]();
          p&&p();
        }
      }
    }
    (M["default"]);
    X["default"]=O,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GPopOutItem"]=module.exports;
}).call(this);
