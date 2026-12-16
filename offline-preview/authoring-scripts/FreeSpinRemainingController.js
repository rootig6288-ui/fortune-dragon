// Restored from the original Cocos module factory: FreeSpinRemainingController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var nZ=lf;
  if(!cc["_RF"]["push"](l,"017cfUEkehJTYtTbfMHQuYv","FreeSpinRemainingController")){
    if("fsApW"!=="qpzZs"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./GConstants"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(f){
        var nG=nZ;
        function I(){
          var nH=m;
          if("JDvKE"==="JDvKE"){
            var R=null!==f&&f["apply"](this,arguments)||this;
            return R["numberDisplayNode"]=void 0x0,R["numberDisplayHolderNode"]=void 0x0,R["numberDisplayLayoutNode"]=void 0x0,R["remainingNode"]=void 0x0,R["lastNode"]=void 0x0,R["remainingTextSprite"]=void 0x0,R["lastTextSprite"]=void 0x0,R["remainLayout"]=void 0x0,R['Qs']=void 0x0,R['Zs']=0x1,R['Xs']=0x0,R;
          }
          else{
            var Z=this,H=this['QM'],G=this['HC'],O=this['jd'];
            if(O<=H)return this["stop"](!0x1),void this["displayController"]["displayNumber"](O,!0x0,function(){
              Z['XM'](O),Z['GC']=null;
            }
            );
            if(void 0x0!==G&&G["length"]&&G[0x0]<=H){
              var C=G["shift"]();
              this["displayController"]["displayNumber"](H,!0x1,function(){
                Z['XM'](C);
              }
              );
            }
            else this["displayController"]["displayNumber"](H,!0x1);
          }
        }
        return __extends(I,f),I["prototype"]["init"]=function(){
          var nO=nG;
          this['Qs']=this["numberDisplayNode"]["getComponent"]("NumberDisplayController"),this['Zs']=this["numberDisplayHolderNode"]["scale"],this['$s']();
        }
        ,I["prototype"]['te']=function(){
          var nC=nG;
          this["remainLayout"]["horizontalDirection"]=A["HORIZONTAL_DIRECTION"];
        }
        ,I["prototype"]["getNumberHolder"]=function(){
          var nY=nG;
          return this["numberDisplayHolderNode"];
        }
        ,I["prototype"]["setLocalizedSprites"]=function(R){
          var np=nG;
          if("KgcML"==="KgcML"){
            this["remainingTextSprite"]["spriteFrame"]=R["getSpriteFrame"]("rfs"),this["lastTextSprite"]["spriteFrame"]=R["getSpriteFrame"]("lfs"),this['te']();
          }
          else{
            var Z=this;
            if(K)this["multiplierMask"]["type"]=cc["Mask"]["Type"]["RECT"],this["multiplierMask"]["node"]["width"]=0x26c,this["discoBallMaskHolder"]["opacity"]=0x0;
            else{
              this["multiplierMask"]["type"]=cc["Mask"]["Type"]["IMAGE_STENCIL"];
              var H=this["discoBallMaskSprite"]["getOriginalSize"]();
              this["multiplierMask"]["node"]["width"]=1.287*H["width"],this["multiplierMask"]["node"]["height"]=1.287*H["height"],this["multiplierMask"]["alphaThreshold"]=0.1,this["multiplierMask"]["spriteFrame"]=this["discoBallMaskSprite"],this["discoBallMaskHolder"]["opacity"]=0xff,this["discoBallMaskAnim"]["node"]["opacity"]=0xff,this["discoBallMaskAnim"]["play"]();
            }
            this["multiplierMask"]["node"]['on'](cc["Node"]["EventType"]["POSITION_CHANGED"],function(){
              var nN=np;
              Z["discoBallMaskHolder"]["position"]=Z["multiplierMask"]["node"]["position"];
            }
            );
          }
        }
        ,I["prototype"]["show"]=function(R){
          var ny=nG;
          this["node"]["active"]=!0x0,this['Qs']["displayNumber"](R),this['Xs']=R,R<0x1?this["showLastFreeSpin"]():this["showRemainingFreeSpin"]();
        }
        ,Object["defineProperty"](I["prototype"],"position",{
          'get':function(){
            var nd=nG;
            return cc['v2'](this["numberDisplayLayoutNode"]['x'],this["node"]["parent"]['y']);
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),I["prototype"]["hide"]=function(){
          var nt=nG;
          this["node"]["active"]=!0x1;
        }
        ,I["prototype"]["showLastFreeSpin"]=function(){
          var nx=nG;
          this["remainingNode"]["active"]=!0x1,this["lastNode"]["active"]=!0x0;
        }
        ,I["prototype"]["showRemainingFreeSpin"]=function(){
          var nq=nG;
          this["remainingNode"]["active"]=!0x0,this["lastNode"]["active"]=!0x1;
        }
        ,I["prototype"]["decrementFreeSpinAmount"]=function(R){
          var nW=nG;
          if("VZyqJ"==="VZyqJ"){
            this['Xs']=R,R>0x0?this['Qs']["displayNumber"](R):this["showLastFreeSpin"]();
          }
          else{
            this["multiplierMask"]["node"]["opacity"]=0xff,l&&V();
          }
        }
        ,I["prototype"]["cleanup"]=function(){
          var nh=nG;
          this["numberDisplayHolderNode"]["stopAllActions"](),this["numberDisplayHolderNode"]["scale"]=this['Zs'],this['$s']();
        }
        ,I["prototype"]["destroy"]=function(){
          var nF=nG;
          return this["cleanup"](),this["remainingTextSprite"]["spriteFrame"]=this["lastTextSprite"]["spriteFrame"]=void 0x0,this["node"]["destroy"](),f.prototype.destroy.call(this);
        }
        ,I["prototype"]['$s']=function(){
        }
        ,__decorate([Q(cc["Node"])],I["prototype"],"numberDisplayNode",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"numberDisplayHolderNode",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"numberDisplayLayoutNode",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"remainingNode",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"lastNode",void 0x0),__decorate([Q(cc["Sprite"])],I["prototype"],"remainingTextSprite",void 0x0),__decorate([Q(cc["Sprite"])],I["prototype"],"lastTextSprite",void 0x0),__decorate([Q(cc["Layout"])],I["prototype"],"remainLayout",void 0x0),__decorate([w],I);
      }
      (cc["Component"]);
      V["default"]=S,cc["_RF"]["pop"]();
    }
    else{
      if(l)throw V["error"];
    }
  }

window.__FD_MODULES["FreeSpinRemainingController"]=module.exports;
}).call(this);
