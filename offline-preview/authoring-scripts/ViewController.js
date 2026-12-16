// Restored from the original Cocos module factory: ViewController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v9n=lf;
  if(!cc["_RF"]["push"](l,"ef8ab8zk59N1LEX0M2uhmRU","ViewController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./UIKitUtils"),M=require("./UIKit"),w=cc["_decorator"],Q=w["ccclass"],S=w["property"],f=function(I){
      var v9I=v9n;
      if("xqgGE"==="KztgD"){
        return this['fa'];
      }
      else{
        function R(){
          var v9R=v9I;
          if("TTIIi"!=="TTIIi"){
            w["playFadeOffBonusFeature"](),M["playFadeOffGlow"](),V["delayCallback"](0.35)(function(){
              var v9Z=v9R;
              f["playArcAnim"]();
            }
            ),Q["extendMultiplierEffect"](S);
          }
          else{
            var Z=null!==I&&I["apply"](this,arguments)||this;
            return Z["title"]='',Z["leftItem"]=void 0x0,Z["middleItem"]=void 0x0,Z["rightItem"]=void 0x0,Z['jl']=void 0x0,Z['yM']=void 0x0,Z;
          }
        }
        return __extends(R,I),Object["defineProperty"](R["prototype"],"navigator",{
          'get':function(){
            var v9H=v9I;
            if("NWeZF"==="NWeZF"){
              return this['jl'];
            }
            else{
              var Z=X(A),H=w(M);
              return Z<H?-0x1:Z>H?0x1:0x0;
            }
          }
          ,'set':function(Z){
            var v9G=v9I;
            if("aDuqu"!=="dFOKv"){
              this['jl']=Z;
            }
            else{
              var H=this;
              void 0x0===Q&&(S=0x0),void 0x0===f&&(M=!0x1),this["infoboardMessageController"]["unscheduleRandomSpriteTips"]();
              var G=function(){
                var v9O=v9G;
                var y=H?H['sr']:H['ir'];
                H["infoboardMessageController"]["setSprites"](y),G&&(H["infoboardMessageController"]["sprite"]["spriteFrame"]=void 0x0),H["infoboardMessageController"]["playScheduleRandomSpriteTips"](),H["infoboardMessageController"]["showInfoboardMessage"](),H['Ds']=O["SHOWING_MESSAGE"];
              }
              ,O=this['or'];
              this['or']=void 0x0,O&&O(),H>0x0?this['or']=G["delayCallback"](O)(G):G();
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](R["prototype"],"view",{
          'get':function(){
            var v9C=v9I;
            return this["node"];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](R["prototype"],"safeAreaInsets",{
          'get':function(){
            var v9Y=v9I;
            var Z,H,G,O;
            return this['yM']||(this['yM']=(Z=A["deviceHasNotch"](),H=A["isIphone"](),G=A["isNotBrowserMode"](),O=shell["is1959Supported"],Z&&G&&O?M["safeArea"]["iphone_x"]:Z&&O?{
              'top':M["safeArea"]["normal"]["top"],'left':M["safeArea"]["iphone_x"]["left"],'bottom':M["safeArea"]["iphone_x"]["bottom"],'right':M["safeArea"]["iphone_x"]["right"]}
            :H&&G?M["safeArea"]["iphone"]:M["safeArea"]["normal"])),this['yM'];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),R["prototype"]["onEnable"]=function(){
        }
        ,R["prototype"]["onDisable"]=function(){
        }
        ,R["prototype"]["viewWillAppear"]=function(){
        }
        ,R["prototype"]["viewDidAppear"]=function(){
        }
        ,R["prototype"]["viewWillDisappear"]=function(){
        }
        ,R["prototype"]["viewDidDisappear"]=function(){
        }
        ,R["prototype"]["viewWillLayoutSubviews"]=function(){
        }
        ,R["prototype"]["viewDidLayoutSubviews"]=function(){
        }
        ,__decorate([S(cc["String"])],R["prototype"],"title",void 0x0),__decorate([Q],R);
      }
    }
    (cc["Component"]);
    V["default"]=f,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["ViewController"]=module.exports;
}).call(this);
