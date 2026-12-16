// Restored from the original Cocos module factory: WinRollBaseController
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var vvT=lf;
  if(!cc["_RF"]["push"](V,"adab7txcZBOsJ6NClaGwrmO","WinRollBaseController")){
    if("AyScr"==="IEGuc"){
      return this['rp'];
    }
    else{
      var A={
      }
      ;
      A["value"]=!0x0;
      Object["defineProperty"](X,"__esModule",A);
      var M={
      }
      ;
      M["playing"]=-0x1;
      M["stop"]=-0x1;
      var w=require("./NumberDisplayInterface"),Q=cc["Enum"](M),S=cc["_decorator"],f=S["ccclass"],I=S["property"],R=function(Z){
        var vvu=vvT;
        if("GttNC"==="GttNC"){
          function H(){
            var vvr=vvu;
            var G=null!==Z&&Z["apply"](this,arguments)||this;
            return G['UM']=0x2,G['kM']=0x2,G['jM']=0x2,G['xM']=!0x1,G['WM']=!0x1,G['AC']=0x0,G['FM']=0x0,G['jd']=0x0,G['VM']=0x0,G['Ds']=Q["stop"],G['HC']=[],G['GC']=void 0x0,G['zM']=void 0x0,G["defaultVelocityStallDuration"]=0x8,G["displayController"]=void 0x0,G;
          }
          return __extends(H,Z),H["prototype"]["setNumbersCallback"]=function(G){
            this['HC']=G;
          }
          ,H["prototype"]["setWinThresholds"]=function(G,O,C){
            this['qM']=G,this['KM']=O,this['YM']=C,this['xM']=!0x0;
          }
          ,H["prototype"]['JM']=function(G,O,C){
            var vva=vvu;
            return C<this["defaultVelocityStallDuration"]?O:G+Math["pow"](0x2,C-this["defaultVelocityStallDuration"]);
          }
          ,H["prototype"]["setWinDurations"]=function(G,O){
            this['UM']=G,this['kM']=O,this['WM']=!0x0;
          }
          ,H["prototype"]["setVelocityCalculation"]=function(G){
            this['zM']=G;
          }
          ,H["prototype"]["play"]=function(G,O){
            var vvP=vvu;
            if(this['FC']()){
              this['Ds']=Q["playing"],this['GC']=O,this["displayController"]["clear"](),this['AC']=0x0,this['QM']=0x0,this['FM']=0x0,this['jd']=G;
              var C=this['KM'];
              this['ZM']=this['VM']=C/this['UM'];
            }
          }
          ,H["prototype"]["skip"]=function(){
            var vvi=vvu;
            var G=this;
            this['Ds']===Q["playing"]&&(this["stop"](!0x1),this["displayController"]["displayNumber"](this['jd'],!0x0,function(){
              G['XM'](G['jd']),G['GC']=null;
            }
            ));
          }
          ,H["prototype"]['FC']=function(){
            var vvL=vvu;
            return this['WM'],!this['HC']||this['HC']["length"],this['zM']||(this['zM']=this['JM']),!!this['xM'];
          }
          ,H["prototype"]["stop"]=function(G){
            var vK0=vvu;
            void 0x0===G&&(G=!0x0),G&&(this["displayController"]["clear"](),this['GC']=null),this['AC']=0x0,this['Ds']=Q["stop"];
          }
          ,H["prototype"]["update"]=function(G){
            var vK1=vvu;
            this['Ds']===Q["playing"]&&(this['QM']>=this['YM']?(this['AC']+=G,this['VM']=this['zM'](this['ZM'],this['VM'],this['AC'],G),this['QM']=this['QM']+this['VM']*G*(0.9+0.2*Math["random"]())):this['QM']=this['QM']+this['VM']*G*(0.9+0.2*Math["random"]()),this['qC']());
          }
          ,H["prototype"]['XM']=function(G){
            var vK2=vvu;
            if("sZlTL"==="nHEsb"){
              if(this['If'](void 0x0),A>=this['Sf']&&!this['W'])return this['Of'](void 0x0),this['gf']=0x0,this['yf']=0x0,this['Mf'](),void this["emit"](S["WebAudioEvent"]["ENDED"]);
              this["paused"]&&this["resume"](),this['gf']=M["now"]()-0x3e8*C,this['W']||this['Af'](),this["emit"](w["WebAudioEvent"]["SEEK"]);
            }
            else{
              var O=this['kM'],C=this['YM'],Y=this['KM'];
              if(G===Y){
                var p=C-Y;
                this['ZM']=this['VM']=p/O;
              }
              G===C&&(this['ZM']=this['VM']=(C-Y)/O),this['GC']&&this['GC'](G);
            }
          }
          ,H["prototype"]['qC']=function(){
            var vK3=vvu;
            var G=this,O=this['QM'],C=this['HC'],Y=this['jd'];
            if(Y<=O)return this["stop"](!0x1),void this["displayController"]["displayNumber"](Y,!0x0,function(){
              var vK4=vK3;
              if("WCWpW"!=="WCWpW"){
                var N=this,y=this["previousPrizeState"],d=this["currentPrizeState"];
                this["currentTransitionState"]&&d===this["currentTransitionState"]?this["skipToSameStateWhenTransitioning"](d):(this["currentTransitionState"]=this["previousPrizeState"]=d,this["playTransitionEffect"](y,d,!this["isCounting"],this["lastValue"]===this["winAmount"],function(){
                  var vK5=vK4;
                  N["changeTitleSpriteFrame"](d);
                }
                ,function(){
                  var vK6=vK4;
                  N["currentTransitionState"]=void 0x0;
                  var x=N["onTransitionComplete"];
                  N["onTransitionComplete"]=void 0x0,x&&x();
                }
                ));
              }
              else{
                G['XM'](Y),G['GC']=null;
              }
            }
            );
            if(void 0x0!==C&&C["length"]&&C[0x0]<=O){
              if("QCkQU"==="lvvJV"){
                var N=V["get"]("bvframework")["SystemModel"];
                X["exports"]["default"]=N,A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
              }
              else{
                var p=C["shift"]();
                this["displayController"]["displayNumber"](O,!0x1,function(){
                  var vK7=vK3;
                  if("mKNop"!=="mKNop"){
                    var N=this['cf'][l],y=this["content"];
                    if(N&&N["node"]["getContentSize"]()!==y["getContentSize"]()){
                      var d=N["node"],x=y["width"],q=y["height"],W=y["anchorX"],F=y["anchorY"],b=(d["anchorX"]-W+X)*x,J=(d["anchorY"]-F)*q;
                      d["setContentSize"](x,q),d["setPosition"](b,J);
                    }
                  }
                  else{
                    G['XM'](p);
                  }
                }
                );
              }
            }
            else this["displayController"]["displayNumber"](O,!0x1);
          }
          ,__decorate([I(cc["Float"])],H["prototype"],"defaultVelocityStallDuration",void 0x0),__decorate([I({
            'type':w["default"],'override':!0x0}
          )],H["prototype"],"displayController",void 0x0),__decorate([f],H);
        }
        else{
          this['sg']=!0x0,this['P']===l["STOPPING"]&&this['$S']===V["NORMAL"]&&this['hg']();
        }
      }
      (cc["Component"]);
      X["default"]=R,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["WinRollBaseController"]=module.exports;
}).call(this);
