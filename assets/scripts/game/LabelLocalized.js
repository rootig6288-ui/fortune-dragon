// Restored from the original Cocos module factory: LabelLocalized
(function(){
var v=require;
var K=module;
var l=exports;

  'use strict';
  var yW=lf;
  if(!cc["_RF"]["push"](K,"f5f30hTmFFOcLgg2elp0I0D","LabelLocalized")){
    l["__esModule"]=!0x0,l["default"]=void 0x0;
    var V=cc["Class"]({
      'extends':cc["Component"],'editor':!0x1,'properties':{
        'key':{
          'tooltip':'','default':'','notify':function(){
            var yh=yW;
            if("fvMOy"!=="uNdta"){
              this['Yr']();
            }
            else{
              var X=Z["sub"](H);
              X["normalizeSelf"]();
              var A=X['x'],o=X['y'];
              G===O["BUTT"]?this['$h'](C,A,o,Y,0x0):p===N["SQUARE"]?this['$h'](y,A,o,d,x):o===W["ROUND"]&&this['ta'](h,A,o,F,b);
            }
          }
        }
      }
      ,'onLoad':function(){
        var yF=yW;
        this['Jr']=this["node"]["getComponent"](cc["Label"]),this['Jr']||(this['Jr']=this["node"]["getComponent"](cc["RichText"])),this['Yr']();
      }
      ,'Yr':function(){
        var yb=yW;
        var X=this['Jr'];
        X&&(X["string"]=shell["I18n"]['t'](this["key"]));
      }
    }
    );
    l["default"]=V,K["exports"]=l["default"],cc["_RF"]["pop"]();
  }

window.__FD_MODULES["LabelLocalized"]=module.exports;
}).call(this);
