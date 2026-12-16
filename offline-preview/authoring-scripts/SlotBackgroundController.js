// Restored from the original Cocos module factory: SlotBackgroundController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var ak=lf;
  if(!cc["_RF"]["push"](l,"5fef9AoGuRBwp+yXStjt/r5","SlotBackgroundController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./GUtils"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(f){
      var aT=ak;
      function I(){
        var ag=m;
        if("ZyQml"!=="ZyQml"){
          var Z=function(){
            Z&&S();
          }
          ;
          M["gameDataSource"]["transactionModel"]["accumulatedWinAmount"]>0x0?Z():((0x0,V["showFullLoadingPage"])(),w["delayCallback"](0.3)(Z));
        }
        else{
          var R=null!==f&&f["apply"](this,arguments)||this;
          return R["mainUIHolder"]=void 0x0,R["bonusUIHolder"]=void 0x0,R["doorFlashAnim"]=void 0x0,R["mainUIFrameAnimArr"]=[],R["bonusUIFrameAnimArr"]=[],R["ambientFrameFlash"]=[],R['nS']=void 0x0,R;
        }
      }
      return __extends(I,f),I["prototype"]["init"]=function(){
        var au=aT;
        this["cleanup"](),this['nt']();
      }
      ,I["prototype"]["destroy"]=function(){
        var ar=aT;
        if("YbtOs"==="Ppqom"){
          V['bd']=!0x1,X&&A();
        }
        else{
          return this["node"]["destroy"](),f.prototype.destroy.call(this);
        }
      }
      ,I["prototype"]["setBackgroundUI"]=function(R){
        var aa=aT;
        this["mainUIHolder"]["active"]=!R,this["bonusUIHolder"]["active"]=R,this['oS'](R);
      }
      ,I["prototype"]["playMainFrameAnim"]=function(R){
        var aP=aT;
        var Z=this;
        this["cleanup"]();
        var H=function(){
          var ai=aP;
          R&&R(),Z["cleanup"]();
        }
        ;
        if(this["mainUIFrameAnimArr"]["length"]>0x0)for(var G=A["asyncSpawnCallback"](this["mainUIFrameAnimArr"]["length"],H),O=function(p){
          var aL=aP;
          cc["tween"](C["mainUIFrameAnimArr"][p]["node"])["delay"](0.1*p)["call"](function(){
            var P0=aL;
            Z["mainUIFrameAnimArr"][p]["play"]();
          }
          )["delay"](C["mainUIFrameAnimArr"][p]["defaultClip"]["duration"])["call"](G)["start"]();
        }
        ,C=this,Y=0x0;
        Y<this["mainUIFrameAnimArr"]["length"];
        Y++)O(Y);
        else H();
      }
      ,I["prototype"]["playBonusFrameAnim"]=function(R){
        var P1=aT;
        var Z=this;
        this["cleanup"]();
        var H=function(){
          var P2=P1;
          R&&R(),Z["cleanup"]();
        }
        ;
        if(this["bonusUIFrameAnimArr"]["length"]>0x0)for(var G=A["asyncSpawnCallback"](this["bonusUIFrameAnimArr"]["length"],H),O=function(p){
          var P3=P1;
          if("cnurH"==="xTPoJ"){
            this['xc']=!0x0,this["instantStopScroll"]();
          }
          else{
            cc["tween"](C["bonusUIFrameAnimArr"][p]["node"])["delay"](0.1*p)["call"](function(){
              var P4=P3;
              Z["bonusUIFrameAnimArr"][p]["play"]();
            }
            )["delay"](C["bonusUIFrameAnimArr"][p]["defaultClip"]["duration"])["call"](G)["start"]();
          }
        }
        ,C=this,Y=0x0;
        Y<this["bonusUIFrameAnimArr"]["length"];
        Y++)O(Y);
        else H();
      }
      ,I["prototype"]["playDoorFlashAnim"]=function(){
        var P5=aT;
        this["doorFlashAnim"]&&(this["doorFlashAnim"]["node"]["opacity"]=0xff,this["doorFlashAnim"]["play"]());
      }
      ,I["prototype"]["cleanup"]=function(){
        var P6=aT;
        if("xunxz"==="ejsvj"){
          var d=this["generalControllers"],x=d["backgroundController"],q=d["slotBackgroundController"],W=d["footerController"],h=d["multiplierController"],F=d["discoBallController"],b=d["spinButtonController"],J=d["totalWinController"],E=d["freeSpinRemainingController"],U=d["dragonAvatarController"],z=d["infoboardController"];
          U["instantSetMainGameAvatar"](),M["mainSceneHolderHandler"]["clearEffect"](),V["mainSceneHolderHandler"]["setHolderPosition"](!0x1),h["setMaskWidth"](!0x1),h["resetUpdateMaskCount"](),x["clearScaleEffect"](),x["setBackgroundUI"](!0x1),F["reset"](),F["resetDiscoBallMove"](),q["setBackgroundUI"](!0x1),W["setBackgroundUI"](!0x1),w["settingMenuHelper"]["setHidden"](!0x1),Q["setSettingMenuButtonsInteractable"](S["settingMenuHelper"],F["gameDataSource"],!0x1),b["show"](),b["setSpinButtonVisible"](),b["disableButton"](),z["resetInfoboard"](!0x1),E["hide"](),J["hide"](d);
        }
        else{
          if(this["doorFlashAnim"]&&(this["doorFlashAnim"]["node"]["opacity"]=0x0,this["doorFlashAnim"]["setCurrentTime"](0x0),this["doorFlashAnim"]["stop"]()),this["mainUIFrameAnimArr"]["length"]>0x0)for(var R=0x0;
          R<this["mainUIFrameAnimArr"]["length"];
          R++)this["mainUIFrameAnimArr"][R]["setCurrentTime"](0x0),this["mainUIFrameAnimArr"][R]["stop"](),this["mainUIFrameAnimArr"][R]["node"]["stopAllActions"]();
          if(this["bonusUIFrameAnimArr"]["length"]>0x0)for(R=0x0;
          R<this["bonusUIFrameAnimArr"]["length"];
          R++)this["bonusUIFrameAnimArr"][R]["setCurrentTime"](0x0),this["bonusUIFrameAnimArr"][R]["stop"](),this["bonusUIFrameAnimArr"][R]["node"]["stopAllActions"]();
        }
      }
      ,I["prototype"]['oS']=function(R){
        var P7=aT;
        if("zqzjS"==="Wlaol"){
          V["stopAllActions"](),X["nodePool"]["put"](A);
        }
        else{
          var Z=this;
          if(this['nt'](),this["ambientFrameFlash"]["length"]>0x0){
            var H=R?this["ambientFrameFlash"][0x1]:this["ambientFrameFlash"][0x0],G=function(){
              var P8=P7;
              if("mbjKb"!=="mbjKb"){
                var O=this["dataSource"]["transactionModel"]["freeSpin"],C=function(){
                  Z&&H();
                }
                ;
                if(O&&O["accumulatedWin"]&&O["totalStep"]){
                  var Y=this["generalControllers"],E=Y["backgroundController"],U=Y["slotBackgroundController"],z=Y["footerController"],B=Y["multiplierController"],j=Y["discoBallController"],k=Y["spinButtonController"],g=Y["totalWinController"],T=Y["freeSpinRemainingController"],u=Y["dragonAvatarController"],a=Y["infoboardController"];
                  u["instantSetMainGameAvatar"](),Z["mainSceneHolderHandler"]["clearEffect"](),H["mainSceneHolderHandler"]["setHolderPosition"](!0x1),B["setMaskWidth"](!0x1),B["resetUpdateMaskCount"](),E["clearScaleEffect"](),E["setBackgroundUI"](!0x1),j["reset"](),j["resetDiscoBallMove"](),U["setBackgroundUI"](!0x1),z["setBackgroundUI"](!0x1),G["settingMenuHelper"]["setHidden"](!0x1),O["setSettingMenuButtonsInteractable"](C["settingMenuHelper"],Y["gameDataSource"],!0x1),k["show"](),k["setSpinButtonVisible"](),k["disableButton"](),a["resetInfoboard"](!0x1),T["hide"](),g["hide"](C);
                }
                else C();
              }
              else{
                H["node"]["opacity"]=0xff,H["play"](),H['on']("finished",function(){
                  var P9=P8;
                  H["off"]("finished"),H["setCurrentTime"](0x0),H["node"]["opacity"]=0x0,Z['nS']=Z["scheduleOnce"](G,2.59);
                }
                );
              }
            }
            ;
            G();
          }
        }
      }
      ,I["prototype"]['nt']=function(){
        var Pv=aT;
        this['nS']&&this['nS'](),this["ambientFrameFlash"]["length"]>0x0&&this["ambientFrameFlash"]["forEach"](function(R){
          var PK=Pv;
          R["stop"](),R["setCurrentTime"](0x0),R["node"]["opacity"]=0x0;
        }
        );
      }
      ,__decorate([Q(cc["Node"])],I["prototype"],"mainUIHolder",void 0x0),__decorate([Q(cc["Node"])],I["prototype"],"bonusUIHolder",void 0x0),__decorate([Q(cc["Animation"])],I["prototype"],"doorFlashAnim",void 0x0),__decorate([Q([cc["Animation"]])],I["prototype"],"mainUIFrameAnimArr",void 0x0),__decorate([Q([cc["Animation"]])],I["prototype"],"bonusUIFrameAnimArr",void 0x0),__decorate([Q([cc["Animation"]])],I["prototype"],"ambientFrameFlash",void 0x0),__decorate([w],I);
    }
    (cc["Component"]);
    V["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SlotBackgroundController"]=module.exports;
}).call(this);
