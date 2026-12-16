// Restored from the original Cocos module factory: SlotItem
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v0y=lf;
  if(!cc["_RF"]["push"](l,"cba1dJ8KHJAlrAxCvyls0+u","SlotItem")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./SlotSymbol"),M=cc["_decorator"]["ccclass"],w=function(Q){
      var v0t=v0y;
      function S(){
        var v0d=m;
        if("cZlTg"==="DXfpw"){
          for(F=b+0x1,J=c-0x1,A=this["content"]["children"]["length"]-0x1;
          E>=0x0;
          U--)0x0===z?(this["content"]["children"][B]["zIndex"]=0x2,this['Oi'](this["content"]["children"][j]["children"][0x0]),k=this['pi']["getItem"](this,g,this['Si']),this["constChildList"][this["content"]["children"][T]["slotID"]]=u,this["constChildList"][this["content"]["children"][r]["slotID"]]["cellIndex"]=a,P["parent"]=this["content"]["children"][f]):0x1===L?(this["content"]["children"][v0]["zIndex"]=0x0,this['Oi'](this["content"]["children"][v1]["children"][0x0]),v2=this['pi']["getItem"](this,v3,this['Si']),this["constChildList"][this["content"]["children"][v4]["slotID"]]=v5,this["constChildList"][this["content"]["children"][v6]["slotID"]]["cellIndex"]=v7,v8["parent"]=this["content"]["children"][v9]):this["content"]["children"][vv]["zIndex"]=0x1;
          this["resetContentPos"]=!0x0;
        }
        else{
          var f=null!==Q&&Q["apply"](this,arguments)||this;
          return f["positionIndex"]=0x0,f["sprite"]=void 0x0,f["normalSpriteFrame"]=void 0x0,f["blurSpriteFrame"]=void 0x0,f["normalScale"]=void 0x0,f["blurScale"]=void 0x0,f["getSymbolZOrder"]=void 0x0,f;
        }
      }
      return __extends(S,Q),Object["defineProperty"](S["prototype"],"visible",{
        'get':function(){
          var v0x=v0t;
          return this["sprite"]&&this["sprite"]["node"]["active"];
        }
        ,'set':function(f){
          var v0q=v0t;
          this["sprite"]&&(this["sprite"]["node"]["active"]=f);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),S["prototype"]["init"]=function(f){
        var v0W=v0t;
        this["sprite"]=f["sprite"];
        var I=this["normalScale"]=void 0x0===f["normalScale"]?0x1:f["normalScale"];
        this["blurScale"]=void 0x0===f["blurScale"]?I:f["blurScale"],this["getSymbolZOrder"]=f["getSymbolZOrder"];
      }
      ,S["prototype"]["setup"]=function(f,I,R,Z){
        var v0h=v0t;
        if("YjEaO"!=="MDwuI"){
          void 0x0===Z&&(Z=!0x1),this["symbolIndex"]=f,this["normalSpriteFrame"]=I,this["blurSpriteFrame"]=R,this["zOrder"]=this["getSymbolZOrder"]?this["getSymbolZOrder"](f):0x0,this["setZIndex"](),this["setBlur"](Z);
        }
        else{
          var H=V["response"]["operatorJurisdictionConfig"]["sureWinFeature"];
          X=0x0===H||!A;
        }
      }
      ,S["prototype"]["setZIndex"]=function(f){
        var v0F=v0t;
        void 0x0===f&&(f=0x0),this["node"]["zIndex"]=f+0x64*this["zOrder"];
      }
      ,S["prototype"]["unuse"]=function(){
        var v0b=v0t;
        this["normalSpriteFrame"]=void 0x0,this["blurSpriteFrame"]=void 0x0,this["visible"]=!0x0,Q["prototype"]["unuse"]["call"](this);
      }
      ,S["prototype"]["setBlur"]=function(f){
        var v0J=v0t;
        if("otYEa"==="VOBbF"){
          return this["node"]["parent"]["convertToWorldSpaceAR"](cc['v2'](this["node"]['x'],this["node"]['y']))['y'];
        }
        else{
          var I=this["sprite"];
          I&&(I["spriteFrame"]=f?this["blurSpriteFrame"]:this["normalSpriteFrame"],I["node"]["scale"]=f?this["blurScale"]:this["normalScale"]);
        }
      }
      ,__decorate([M],S);
    }
    (A["default"]);
    V["default"]=w,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotItem"]=module.exports;
}).call(this);
