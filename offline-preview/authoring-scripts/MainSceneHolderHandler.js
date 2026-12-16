// Restored from the original Cocos module factory: MainSceneHolderHandler
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var qw=lf;
  if(!cc["_RF"]["push"](l,"8d234FCv/tOrpPB8eRzqMcY","MainSceneHolderHandler")){
    if("Jkzyo"!=="Jkzyo"){
      this['Wb']=K;
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X),V["mainSceneHolderHandler"]=V["ZOOM_IN_DURATION"]=V["ZOOM_OUT_DURATION"]=V["ZOOM_OUT_VALUE"]=void 0x0;
      var A=require("./Easing"),M=require("./GUtils"),w=cc["_decorator"]["ccclass"];
      V["ZOOM_OUT_VALUE"]=0.9,V["ZOOM_OUT_DURATION"]=0x2,V["ZOOM_IN_DURATION"]=0.75;
      var Q=new(function(S){
        var qS=qw;
        function f(){
          var qQ=m;
          var I=null!==S&&S["apply"](this,arguments)||this;
          return I['Eu']=[],I['Lu']=void 0x0,I['Pu']=[],I['Ru']=void 0x0,I['Du']=void 0x0,I;
        }
        return __extends(f,S),f["prototype"]["setScaleHolder"]=function(I){
          this['Eu']=I;
        }
        ,f["prototype"]["setSettingMenuHolder"]=function(I){
          var qf=qS;
          if("NjAWb"==="NjAWb"){
            this['Lu']=I;
          }
          else{
            var R=null!==l&&V["apply"](this,arguments)||this;
            return R["displayController"]=void 0x0,R;
          }
        }
        ,f["prototype"]["setSlotHolder"]=function(I){
          var qn=qS;
          if("KReOk"==="zTlfn"){
            w<0x0&&(Q=this['Ci']-0x1),this['Oi'](this["content"]["children"][S]["children"][0x0]);
            var R=this['pi']["getItem"](this,f,this['Si']);
            this["constChildList"][this["content"]["children"][M]["slotID"]]=R,this["constChildList"][this["content"]["children"][I]["slotID"]]["cellIndex"]=R,this["content"]["children"][Z]["zIndex"]=0x0,R["parent"]=this["content"]["children"][H];
          }
          else{
            this['Pu']=I;
          }
        }
        ,f["prototype"]["setPayLineHolder"]=function(I){
          var qI=qS;
          if("lvDbO"==="ChadD"){
            this['ns']=void 0x0,this['Av']=void 0x0,this['wv']=void 0x0,this['oh']=void 0x0,this['Bv']=void 0x0;
          }
          else{
            this['Ru']=I;
          }
        }
        ,f["prototype"]["setDragonAvatarHolder"]=function(I){
          this['Du']=I;
        }
        ,f["prototype"]["setHolderPosition"]=function(I){
          var qR=qS;
          for(var R=I?0x2d:0x1bd,Z=0x0;
          Z<this['Pu']["length"];
          Z++)this['Pu'][Z]['y']=R;
          this['Ru']['y']=R-0x195;
        }
        ,f["prototype"]["moveDownSlotHolder"]=function(I){
          var qZ=qS;
          for(var R=M["asyncSpawnCallback"](this['Pu']["length"]+0x1,function(){
            var qH=qZ;
            if("HEJix"==="CwvkD"){
              this['Jr']=this["numberContainer"]["getComponent"](cc["Label"]),this['Jr']||(this['Jr']=this["numberContainer"]["addComponent"](cc["Label"]),this['Jr']["fontSize"]=0x2d,this['Jr']["lineHeight"]=0x3c,this['Jr']["string"]='');
            }
            else{
              I&&I();
            }
          }
          ),Z=A["TweenEasingTypes"]["cubicOut"],H=0x0;
          H<this['Pu']["length"];
          H++)cc["tween"](this['Pu'][H])['to'](0.4,{
            'y':this['Pu'][H]['y']+-0x190}
          ,{
            'easing':Z}
          )["call"](R)["start"]();
          var G={
          }
          ;
          G["easing"]=Z;
          cc["tween"](this['Ru'])['to'](0.4,{
            'y':this['Ru']['y']+-0x190}
          ,G)["call"](R)["start"]();
        }
        ,f["prototype"]["zoomOutEffect"]=function(){
          var qG=qS;
          if("wmvIs"!=="XnmEZ"){
            var I={
            }
            ;
            I["easing"]=A["TweenEasingTypes"]["cubicOut"];
            for(var R=0x0;
            R<this['Eu']["length"];
            R++)this['Eu'][R]["stopAllActions"](),cc["tween"](this['Eu'][R])['to'](V["ZOOM_OUT_DURATION"],{
              'scale':V["ZOOM_OUT_VALUE"]}
            ,I)["start"]();
          }
          else{
            var Z=X[A];
            Z['x']=0x0,Z['y']=w+Z["height"]*Z["anchorY"],M+=Z["height"];
          }
        }
        ,f["prototype"]["zoomInEffect"]=function(I){
          var qO=qS;
          if("ADomA"==="ADomA"){
            var R={
            }
            ;
            R["scale"]=0x1;
            var Z={
            }
            ;
            Z["easing"]=A["TweenEasingTypes"]["cubicOut"];
            for(var H=function(){
              I&&I();
            }
            ,G=0x0;
            G<this['Eu']["length"];
            G++)this['Eu'][G]["stopAllActions"](),cc["tween"](this['Eu'][G])['to'](V["ZOOM_IN_DURATION"],R,Z)["call"](H)["start"]();
          }
          else{
            var O=this['tr'];
            this['tr']=void 0x0,O&&O();
          }
        }
        ,f["prototype"]["fadeOffSettingMenu"]=function(I){
          var qC=qS;
          var R={
          }
          ;
          R["opacity"]=0x0;
          void 0x0===I&&(I=0.3),cc["tween"](this['Lu'])['to'](I,R)["start"]();
        }
        ,f["prototype"]["instantSetScaleHolder"]=function(){
          var qY=qS;
          for(var I=0x0;
          I<this['Eu']["length"];
          I++)this['Eu'][I]["stopAllActions"](),this['Eu'][I]["scale"]=0.9;
        }
        ,f["prototype"]["clearEffect"]=function(){
          var qp=qS;
          for(var I=0x0;
          I<this['Eu']["length"];
          I++)this['Eu'][I]["stopAllActions"](),this['Eu'][I]["scale"]=0x1;
          this['Lu']["stopAllActions"](),this['Lu']["opacity"]=0xff;
        }
        ,__decorate([w],f);
      }
      (cc["Component"]))();
      V["mainSceneHolderHandler"]=Q,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["MainSceneHolderHandler"]=module.exports;
}).call(this);
