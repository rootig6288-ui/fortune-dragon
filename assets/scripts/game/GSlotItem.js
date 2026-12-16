// Restored from the original Cocos module factory: GSlotItem
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Zd=lf;
  if(!cc["_RF"]["push"](l,"0f9e7BllUhKK5f8mVmAYQtK","GSlotItem")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./SlotItem"),M=require("./SlotProperties"),w=cc["_decorator"],Q=w["ccclass"],S=w["property"],f=cc['js']["array"]["fastRemoveAt"],I=function(R){
      var Zt=Zd;
      if("CBpMy"!=="vivtS"){
        function Z(){
          var Zx=Zt;
          var H=null!==R&&R["apply"](this,arguments)||this;
          return H["attachmentHolder"]=void 0x0,H["symbolImage"]=void 0x0,H["symbolContentNode"]=void 0x0,H["shadowSpine"]=void 0x0,H["symbolSpine"]=void 0x0,H['Qe']=[],H['Ze']=void 0x0,H['Xe']=void 0x0,H;
        }
        return __extends(Z,R),Z["prototype"]["displaySlotItem"]=function(){
          var Zq=Zt;
          if("fwUQP"!=="fwUQP"){
            var H={
            }
            ;
            H["scale"]=0x2;
            var G={
            }
            ;
            G["scale"]=0x2;
            M&&V(),cc["tween"](w["twBgGlowA"])['to'](0.3,H)["start"](),cc["tween"](Q["twBgGlowB"])['to'](0.3,G)["start"](),S["twBgRaysAnim"]["play"](),f["twBgRaysAnim"]["node"]["children"]["forEach"](function(O){
              var ZW=Zq;
              var C={
              }
              ;
              C["color"]=I["WHITE"];
              O["stopAllActions"](),cc["tween"](O)['to'](0.3,C)["start"]();
            }
            );
          }
          else{
            this["symbolContentNode"]["active"]=!0x0;
          }
        }
        ,Z["prototype"]["onPositionChangedEvent"]=function(H){
          var Zh=Zt;
          if("Znmvz"==="Znmvz"){
            this["node"]['on'](cc["Node"]["EventType"]["POSITION_CHANGED"],H);
          }
          else{
            if(this["isDynamicSize"]){
              var G=this['pi']["getCellSize"](Km);
              Kl=G["width"]+KV,KX=G["height"];
            }
            else vA=this["constCellSize"]["width"]+vo,vM=this["constCellSize"]["height"];
            if(!(vs>0x0))return;
            if(this["outerCellsMatrix"][vw]||(this["outerCellsMatrix"][vQ]={
            }
            ,this["outerCellsMatrix"][vS][vf]=null,this["outerCellsMatrix"][vn]["itemCount"]=0x0,this["outerCellsMatrix"][vI]["height"]=0x0,this["outerCellsMatrix"][vR]["freeWidth"]=this["viewSize"]["width"]-vZ),this["outerCellsMatrix"][vH]["freeWidth"]-vG>=0x0){
              this["outerCellsMatrix"][KA]["height"]=Ko["max"](KM,this["outerCellsMatrix"][Ks]["height"]);
              var O=this['pi']["getItem"](this,Kw,this['Si']);
              this['ic'](O,KQ,KS,Kf),this["outerCellsMatrix"][Kn]["freeWidth"]-=KI,KR+=0x1,this["outerCellsMatrix"][KZ]["itemCount"]=KH,KG++;
            }
            else if(this["outerCellsMatrix"][vJ]["freeWidth"]+vc-ve>=0x0)this["outerCellsMatrix"][vE]["height"]=vU["max"](vz,this["outerCellsMatrix"][vB]["height"]),O=this['pi']["getItem"](this,vj,this['Si']),this['ic'](O,vk,vg,vT),this["outerCellsMatrix"][vu]["freeWidth"]-=vr,va+=0x1,this["outerCellsMatrix"][vP]["itemCount"]=vi,vL++;
            else{
              var C=(KO-=KC)-(this["outerCellsMatrix"][KY]["height"]+Kp);
              C>0x0?KN=C:C+Ky>0x0?(Kd=C+Kt,Kx=Kq):KW=C,Kh+=0x1,KF=0x0;
            }
          }
        }
        ,Z["prototype"]["offPositionChangedEvent"]=function(){
          var ZF=Zt;
          if("VRtXC"!=="VRtXC"){
            this["elasticLeft"]=K;
          }
          else{
            this["node"]["off"](cc["Node"]["EventType"]["POSITION_CHANGED"]);
          }
        }
        ,Object["defineProperty"](Z["prototype"],"setEnqueuePaySelectCallback",{
          'set':function(H){
            this['Ze']=H;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Z["prototype"]["callEnqueuePaySelectCallback"]=function(){
          this['Ze']&&this['Ze'](),this['Ze']=void 0x0;
        }
        ,Object["defineProperty"](Z["prototype"],"setEnqueueWildItemCallback",{
          'set':function(H){
            var Zb=Zt;
            if("dcBcM"!=="aJAYQ"){
              this['Xe']=H;
            }
            else{
              this["cleanup"](),this["fullScreenTint"]['y']=M["OFFSET_Y_POS"],this["fullScreenTint"]["width"]=V["SLOT_ITEM_SIZE"]["width"]*w["SLOT_SIZE"]["column"]+Q["OFFSET_X"],this["fullScreenTint"]["height"]=S["SLOT_ITEM_SIZE"]["height"]*f["SLOT_SIZE"]["row"]+M["EXTENDED_HEIGHT"];
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Z["prototype"]["callEnqueueWildItemCallback"]=function(){
          this['Xe']&&this['Xe'](),this['Xe']=void 0x0;
        }
        ,Z["prototype"]["setupSpine"]=function(H,G){
          var ZJ=Zt;
          this["symbolSpine"]["skeletonData"]=H,G&&(this["shadowSpine"]["skeletonData"]=G);
        }
        ,Z["prototype"]["playSpineLanded"]=function(){
          var Zc=Zt;
          var H=this;
          this["symbolSpine"]["skeletonData"]&&(this["symbolSpine"]["node"]["active"]=!0x0,this["symbolImage"]["node"]["opacity"]=0x0,this["symbolSpine"]["setAnimation"](0x0,"spawn",!0x1),this["shadowSpine"]["skeletonData"]&&(this["shadowSpine"]["node"]["active"]=!0x0,this["shadowSpine"]["setAnimation"](0x0,"spawn",!0x1)),this["symbolSpine"]["setCompleteListener"](function(){
            var Ze=Zc;
            H["symbolIndex"]===M["SLOT_INDEX"]["WILD"]?(H["symbolSpine"]["clearTracks"](),H["symbolSpine"]["setToSetupPose"](),H["symbolSpine"]["setAnimation"](0x0,"idle",!0x0)):(H["symbolSpine"]["node"]["active"]=!0x1,H["symbolImage"]["node"]["opacity"]=0xff,!0x0===H["shadowSpine"]["node"]["active"]&&(H["shadowSpine"]["node"]["active"]=!0x1));
          }
          ));
        }
        ,Z["prototype"]["playWildSpineExit"]=function(){
          var ZE=Zt;
          if("jCCQp"==="ocOdN"){
            void 0x0===X&&(A=!0x1),this["activeNumberDisplayNode"]["active"]=!0x1,this["inactiveNumberDisplayNode"]["active"]=!w,this["inactiveFSNumberDisplayNode"]["active"]=!!M;
          }
          else{
            this["symbolIndex"]===M["SLOT_INDEX"]["WILD"]&&(this["symbolSpine"]["clearTracks"](),this["symbolSpine"]["setToSetupPose"](),this["symbolSpine"]["setAnimation"](0x0,"exit",!0x1));
          }
        }
        ,Z["prototype"]["unuse"]=function(){
          var ZU=Zt;
          if("lpzjO"!=="sspgo"){
            this["removeExternalContents"](),this["symbolImage"]["spriteFrame"]=void 0x0,this["symbolImage"]["node"]["opacity"]=0xff,this["visible"]=!0x0,this['Ze']=void 0x0,this["offPositionChangedEvent"](),this["symbolSpine"]["clearTracks"](),this["symbolSpine"]["skeletonData"]=void 0x0,this["symbolSpine"]["node"]["opacity"]=0xff,this["symbolSpine"]["node"]["active"]=!0x1,this["shadowSpine"]["clearTracks"](),this["shadowSpine"]["skeletonData"]=void 0x0,this["shadowSpine"]["node"]["opacity"]=0xff,this["shadowSpine"]["node"]["active"]=!0x1,this["node"]["scale"]=0x1,this["symbolContentNode"]["opacity"]=0xff,R["prototype"]["unuse"]["call"](this);
          }
          else{
            var H=this;
            this['wv']&&this['wv'](function(){
              var Zz=ZU;
              H['oh']["off"](cc["Node"]["EventType"]["TOUCH_END"],H['Hv'],H),H['oh']["active"]=!0x1;
            }
            );
          }
        }
        ,Z["prototype"]["reuse"]=function(){
          var ZB=Zt;
          this["removeExternalContents"](),this["symbolImage"]["spriteFrame"]=void 0x0,this["symbolImage"]["node"]["opacity"]=0xff,this["visible"]=!0x0,this["node"]["scale"]=0x1,this["symbolContentNode"]["opacity"]=0xff,R["prototype"]["reuse"]["call"](this);
        }
        ,Z["prototype"]["setHorizontal"]=function(H){
          var Zj=Zt;
          if("gVnNf"!=="zxxxb"){
            void 0x0===H&&(H=!0x1),this["node"]["angle"]=H?-0x10e:0x0;
          }
          else{
            var G;
            this['ro']&&0x1===this["pullDir"]&&this['ro'](0x0),this['ao']&&l["round"](this['Po']())>=V["round"](this['Ro'])&&(this["content"]["children"]["length"]&&this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]!==this['vo']-0x1||(this["pauseUpdate"]||(this["beginPullPos"]=cc['v2'](0x0,this['zi']["getScrollY"]())),(G=this["beginPullPos"]['y']-this['zi']["getScrollY"]())<0x0&&(G=0x0),this['ao'](G),this["pauseUpdate"]=!0x0,this["pullDir"]=0x2)),this["content"]["children"][this["content"]["children"]["length"]-0x1]["zIndex"]<this['vo']-0x1&&(this["elastic"]=!0x0);
          }
        }
        ,Z["prototype"]["addExternalContent"]=function(H,G){
          var Zk=Zt;
          this['Qe']["push"](H);
          var O=H["item"];
          G?O["parent"]=this["attachmentHolder"]:this["attachmentHolder"]["addChild"](O);
        }
        ,Z["prototype"]["removeExternalContents"]=function(){
          var Zg=Zt;
          this['Qe']["forEach"](function(H){
            var ZT=Zg;
            if("PoUgp"!=="PoUgp"){
              var O=this['N'][w];
              O&&(O["off"](Q["WebAudioEvent"]["FADED"]),O["once"](S["WebAudioEvent"]["FADED"],function(){
                var Zu=ZT;
                O['q'](O["AUDIO_ADAPTER_EVENT"]["FADED"],C);
              }
              ),O["fade"](R,Z,H));
            }
            else{
              H["pool"]?H["pool"]["put"](H["item"]):H["item"]["destroy"]();
            }
          }
          ),this['Qe']=[];
        }
        ,Z["prototype"]["setZIndex"]=function(H){
          var Zr=Zt;
          if("DUuhb"==="DUuhb"){
            void 0x0===H&&(H=0x0),this["node"]["zIndex"]=H+0x64*this["zOrder"];
          }
          else{
            var G=w*G;
            V["push"](w[G]),Q["push"](S[G+0x1]);
          }
        }
        ,Z["prototype"]["showSymbol"]=function(){
          var Za=Zt;
          this["symbolContentNode"]["opacity"]=0xff;
        }
        ,Z["prototype"]["hideSymbol"]=function(){
          var ZP=Zt;
          this["symbolContentNode"]["opacity"]=0x0;
        }
        ,Object["defineProperty"](Z["prototype"],"worldPosition",{
          'get':function(){
            var Zi=Zt;
            var H=cc['v2']();
            return this["node"]["convertToWorldSpaceAR"](H);
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](Z["prototype"],"spriteImage",{
          'get':function(){
            var ZL=Zt;
            if("gaCAn"==="sXYeh"){
              this['Yr']();
            }
            else{
              return this["sprite"]["spriteFrame"];
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](Z["prototype"],"symbolZOrder",{
          'get':function(){
            var H0=Zt;
            return this["zOrder"];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Z["prototype"]["setBlur"]=function(H){
          var H1=Zt;
          var G=this["sprite"];
          G&&(G["spriteFrame"]=H?this["blurSpriteFrame"]:this["normalSpriteFrame"],G["node"]["scaleX"]=H?this["blurScale"]['x']:this["normalScale"]['x'],G["node"]["scaleY"]=H?this["blurScale"]['y']:this["normalScale"]['y']);
        }
        ,Z["prototype"]["simpleRemoveExternalContent"]=function(H){
          var H2=Zt;
          if("bUggV"==="LRxAL"){
            var O=X["getSlotItem"](A);
            w["spawnWildItem"](M,O);
          }
          else{
            if(void 0x0===H&&(H=void 0x0),H)for(var G=0x0;
            G<this['Qe']["length"];
            G++)this['Qe'][G]["item"]===H&&(f(this['Qe'],G),G--);
            else this['Qe']=[];
          }
        }
        ,__decorate([S(cc["Node"])],Z["prototype"],"attachmentHolder",void 0x0),__decorate([S(cc["Sprite"])],Z["prototype"],"symbolImage",void 0x0),__decorate([S(cc["Node"])],Z["prototype"],"symbolContentNode",void 0x0),__decorate([S(sp["Skeleton"])],Z["prototype"],"shadowSpine",void 0x0),__decorate([S(sp["Skeleton"])],Z["prototype"],"symbolSpine",void 0x0),__decorate([Q],Z);
      }
      else{
        this['bf']=K;
      }
    }
    (A["default"]);
    V["default"]=I,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GSlotItem"]=module.exports;
}).call(this);
