// Restored from the original Cocos module factory: PageControlButton
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var eR=lf;
  if(!cc["_RF"]["push"](l,"49dd983G1VDGoSnw7stgTlI","PageControlButton")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./Button"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(f){
      var eH=eR;
      function I(){
        var eZ=m;
        var R=null!==f&&f["apply"](this,arguments)||this;
        return R["sprite"]=void 0x0,R["selectImg"]=void 0x0,R["normalImg"]=void 0x0,R["selectTintColor"]=void 0x0,R["normalTintColor"]=void 0x0,R["index"]=0x0,R['Wd']=!0x1,R;
      }
      return __extends(I,f),I["prototype"]["init"]=function(){
        var eG=eH;
        this["selectImg"]&&(this["sprite"]["SpriteFrame"]=this["normalImg"]),this["normalColor"]=this["normalTintColor"],this['Wd']=!0x1;
      }
      ,I["prototype"]["setSelect"]=function(){
        var eO=eH;
        if("tQfSz"!=="tQfSz"){
          var R=V["gameDataSource"]["transactionModel"]["deserializerTransactionInfo"](X);
          R["swf"]&&(A=R["tbb"]);
        }
        else{
          this['Wd']||(this["selectImg"]&&(this["sprite"]["spriteFrame"]=this["selectImg"]),this["normalColor"]=this["selectTintColor"],this['Wd']=!0x0);
        }
      }
      ,I["prototype"]["setUnselect"]=function(){
        var eC=eH;
        this['Wd']&&(this["selectImg"]&&(this["sprite"]["spriteFrame"]=this["normalImg"]),this["normalColor"]=this["normalTintColor"],this['Wd']=!0x1);
      }
      ,I["prototype"]["selectDot"]=function(){
        var eY=eH;
        if("gMuKY"==="gMuKY"){
          this["delegate"]&&this["delegate"]["canChangePage"]&&!this["delegate"]["canChangePage"]()||this['Wd']||(this["selectImg"]&&(this["sprite"]["spriteFrame"]=this["selectImg"]),this["normalColor"]=this["selectTintColor"],this['Wd']=!0x0,this["delegate"]&&this["delegate"]["didSelectDotAtIndex"]&&this["delegate"]["didSelectDotAtIndex"](this["index"]));
        }
        else{
          var R={
          }
          ;
          R["generalControllers"]=this["generalControllers"];
          R["uiHelper"]=this["normalUiHelper"];
          var Z=R;
          return new R["default"](this["dataSource"],Z);
        }
      }
      ,__decorate([Q(cc["Sprite"])],I["prototype"],"sprite",void 0x0),__decorate([Q(cc["SpriteFrame"])],I["prototype"],"selectImg",void 0x0),__decorate([Q(cc["SpriteFrame"])],I["prototype"],"normalImg",void 0x0),__decorate([Q(cc["Color"])],I["prototype"],"selectTintColor",void 0x0),__decorate([Q(cc["Color"])],I["prototype"],"normalTintColor",void 0x0),__decorate([Q(cc["Integer"])],I["prototype"],"index",void 0x0),__decorate([w],I);
    }
    (A["default"]);
    V["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["PageControlButton"]=module.exports;
}).call(this);
