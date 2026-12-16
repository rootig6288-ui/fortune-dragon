// Restored from the original Cocos module factory: NavigationController
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var Fr=lf;
  if(!cc["_RF"]["push"](V,"d742diXy4tHCIVIgSy1jEIb","NavigationController")){
    if("KWrUc"==="KWrUc"){
      var A={
      }
      ;
      A["value"]=!0x0;
      Object["defineProperty"](X,"__esModule",A);
      var M=require("./ViewController"),w=require("./NavigationBar"),Q=require("./TransitionEnum"),S=require("./NavigationDefaultTransition"),I=require("./TransitionContext"),R=require("./UIKit"),Z=require("./TabBarItem"),H=cc["_decorator"],G=H["ccclass"],O=H["property"],C=function(Y){
        var FP=Fr;
        function p(){
          var Fa=m;
          var N=null!==Y&&Y["apply"](this,arguments)||this;
          return N["defaultNavigationBar"]=void 0x0,N["statusBarPlaceholderNode"]=void 0x0,N["contentNode"]=void 0x0,N['nf']=void 0x0,N['cf']=[],N['rf']=!0x1,N['hf']=void 0x0,N;
        }
        return __extends(p,Y),Object["defineProperty"](p["prototype"],"controllers",{
          'get':function(){
            var Fi=FP;
            return this['cf']["slice"]();
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](p["prototype"],"tabBarItem",{
          'get':function(){
            return this['hf'];
          }
          ,'set':function(N){
            this['hf']=N;
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](p["prototype"],"topController",{
          'get':function(){
            var FL=FP;
            var N=this["controllers"];
            if(N&&N["length"]>0x0)return N[N["length"]-0x1];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](p["prototype"],"backController",{
          'get':function(){
            var b0=FP;
            var N=this["controllers"];
            if(N&&N["length"]>0x1)return N[N["length"]-0x2];
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),Object["defineProperty"](p["prototype"],"navigationBar",{
          'get':function(){
            var b1=FP;
            if("LRvOP"!=="vPpFc"){
              return this['nf']||(this['nf']=this["defaultNavigationBar"],this['nf']&&(this['nf']["navigator"]=this)),this['nf'];
            }
            else{
              this["nextAppearTarget"]=K;
            }
          }
          ,'set':function(N){
            var b2=FP;
            if(N!==this['nf']){
              var y=this['nf'];
              this['nf']=N,this['nf']&&(this['nf']["navigator"]=this),y&&(y["navigator"]=void 0x0);
            }
          }
          ,'enumerable':!0x1,'configurable':!0x0}
        ),p["prototype"]["onLoad"]=function(){
          var b3=FP;
          if("YRFTc"==="lDYPn"){
            M["appStateStatus"]=x["End"],w&&Q(),(null==S?void 0x0:O["after"])&&W["after"]();
          }
          else{
            var N=cc["Canvas"]["instance"]["designResolution"],y=N["height"],x=N["width"];
            this["node"]["setContentSize"](x,y),this["navigationBar"]["node"]["width"]=x;
            var q="land"===shell["environment"]["getOrientationMode"]()?R["NavigationConfigs"]["bar"]["landscape"]:R["NavigationConfigs"]["bar"]["portrait"],W=this["navigationBar"]["getBarHeight"](q,this["safeAreaInsets"]),F=y-W;
            this["contentNode"]["setContentSize"](x,F),this["contentNode"]['y']=-W,this["statusBarPlaceholderNode"]["height"]=this["safeAreaInsets"]["top"],this["node"]['on']("size-changed",this['af'],this);
          }
        }
        ,p["prototype"]["onEnable"]=function(){
          var b4=FP;
          var N=this["topController"];
          N&&(N["enabled"]=!0x0);
        }
        ,p["prototype"]["onDisable"]=function(){
          var b5=FP;
          if("luZSa"!=="luZSa"){
            this["notified"]||(this["notified"]=!0x0,this["emitEvent"](G["SCROLLER_EVENT"]["DECELERATE"],0x0));
            var y=this["endY"];
            0x0===y&&(y=this["runtimeConfig"]["getStopDistance"](this));
            var x=y-this["previousY"];
            x&&this["runtimeConfig"]["scrollCallback"](this,x),this["update"]=void 0x0,this["emitEvent"](V["SCROLLER_EVENT"]["END"]);
          }
          else{
            var N=this["topController"];
            N&&(N["enabled"]=!0x1);
          }
        }
        ,p["prototype"]["viewWillAppear"]=function(N){
          var b6=FP;
          var y=this["topController"];
          y&&y["viewWillAppear"](N);
        }
        ,p["prototype"]["viewDidAppear"]=function(N){
          var b7=FP;
          var y=this["topController"];
          y&&y["viewDidAppear"](N);
        }
        ,p["prototype"]["viewWillDisappear"]=function(N){
          var b8=FP;
          var y=this["topController"];
          y&&y["viewWillDisappear"](N);
        }
        ,p["prototype"]["viewDidDisappear"]=function(N){
          var b9=FP;
          var y=this["topController"];
          y&&y["viewDidDisappear"](N);
        }
        ,p["prototype"]["viewDidLayoutSubviews"]=function(){
        }
        ,p["prototype"]["pushController"]=function(N,y){
          var bv=FP;
          if(!this['rf']&&N){
            if("sVIRU"==="Rivts"){
              X[A["SPIN"]=0x2]="SPIN",Q[M["ROLL_OVER"]=0x3]="ROLL_OVER";
            }
            else{
              this['rf']=!0x0;
              var x=this["contentNode"],q=x["width"],W=x["height"];
              N["navigator"]=this,N["view"]["setContentSize"](q,W);
              var F=(N["node"]["anchorY"]-x["anchorY"])*W,b=(N["node"]["anchorX"]-x["anchorX"])*q;
              y&&(b=(N["node"]["anchorX"]-x["anchorX"]+0x1)*q),N["view"]["setPosition"](cc['v2'](b,F)),x["addChild"](N["view"]),N["enabled"]=!0x0,this['uf']()?N["viewWillAppear"](y):y=!0x1;
              var J=this["topController"];
              if(J&&J["viewWillDisappear"](y),this["navigationBar"]["pushItem"](N,y),y){
                var E=void 0x0,U=this["navigationDelegate"];
                E=U&&U["animationForOperation"]?U["animationForOperation"](Q["NavigationControllerOperation"]["Push"]):new S["DefaultNavigationPushTransition"]();
                var z=J?J["view"]:void 0x0,B=new I["TransitionContext"](J,N,z,N["view"],x),j=this['lf']["bind"](this,N,!0x0);
                E["animateTransition"](B,j);
              }
              else this['lf'](N,!0x1);
            }
          }
        }
        ,p["prototype"]["popController"]=function(N){
          var bK=FP;
          var y=this["topController"],x=this["backController"];
          if(!this['rf']&&y&&x)if(this['rf']=!0x0,x["enabled"]=!0x0,x["viewWillAppear"](N),y["viewWillDisappear"](N),this["navigationBar"]["popItem"](N),N){
            var q=void 0x0,W=this["navigationDelegate"];
            q=W&&W["animationForOperation"]?W["animationForOperation"](Q["NavigationControllerOperation"]["Pop"]):new S["DefaultNavigationPopTransition"]();
            var F=new I["TransitionContext"](y,x,y["view"],x["view"],this["contentNode"]),b=this['ff']["bind"](this,!0x0);
            q["animateTransition"](F,b);
          }
          else this['ff'](!0x1);
        }
        ,p["prototype"]["popToController"]=function(N,y){
          var bD=FP;
          if("wdaSd"==="wdaSd"){
            for(var x=this["controllers"]["length"]-y;
            x;
            ){
              if("AcuLp"!=="TjZtz"){
                var q=this["topController"];
                q&&(q["enabled"]=!0x1,this["navigationBar"]["popItem"](!0x1),this["contentNode"]["removeChild"](q["view"]),this['cf']["pop"](),q["node"]["destroy"]()),x-=0x1;
              }
              else{
                var W=M,F='',b=0x1;
                this["enableShortenNumber"]&&W>0x3e7&&(b=0x3e8,F='k');
                var J=!w["getDefaultCurrencyFormat"]()["hideDecimal"]&&this["enableDecimal"];
                return W=J?Q["floor"](W/b):S["round"](W/b),this["enableComma"]&&(W=this["numberWithComma"](W)),J&&(W+=this['Bd'](O,w)),W+F;
              }
            }
            this["popController"](N);
          }
          else{
            this['co']=K;
          }
        }
        ,p["prototype"]["popToRootController"]=function(N){
          var bm=FP;
          if("HiEAr"!=="tXbZz"){
            for(var y=this["controllers"]["length"]-0x2;
            y;
            ){
              if("JDEcv"==="dsTne"){
                var q=this['Jr'];
                cc["isValid"](this["node"])&&(q[V['Xr']]=X,q instanceof cc["Label"]?A(q):cc["RichText"]);
              }
              else{
                var x=this["topController"];
                x&&(x["enabled"]=!0x1,this["navigationBar"]["popItem"](!0x1),this["contentNode"]["removeChild"](x["view"]),this['cf']["pop"](),x["node"]["destroy"]()),y-=0x1;
              }
            }
            this["popController"](N);
          }
          else{
            'use strict';
            cc["_RF"]["push"](X,"4b797uz4IZDuaZzv+sCArWu","GTweaksData")||(A["__esModule"]=!0x0,Q["testSymbols"]=void 0x0,M["testSymbols"]=void 0x0,cc["_RF"]["pop"]());
          }
        }
        ,p["prototype"]["hideNavigationBarBackground"]=function(){
          var bl=FP;
          this["navigationBar"]["background"]["node"]["active"]=!0x1,this["navigationBar"]["shadow"]["active"]=!0x1;
        }
        ,p["prototype"]["showNavigationBarBackground"]=function(){
          var bV=FP;
          this["navigationBar"]["background"]["node"]["active"]=!0x0,this["navigationBar"]["shadow"]["active"]=!0x0;
        }
        ,p["prototype"]["hideNavigationBar"]=function(N){
          var bX=FP;
          if("DNwTS"!=="DNwTS"){
            return this['mS']["getRespinColumn"]();
          }
          else{
            void 0x0===N&&(N=!0x0),this["navigationBar"]["node"]["active"]=!0x1,N&&this['af']();
          }
        }
        ,p["prototype"]["showNavigationBar"]=function(N){
          var bA=FP;
          void 0x0===N&&(N=!0x0),this["navigationBar"]["node"]["active"]=!0x0,N&&this['af']();
        }
        ,p["prototype"]["enableItems"]=function(){
          var bo=FP;
          this["navigationBar"]["enableButtons"]();
        }
        ,p["prototype"]["disableItems"]=function(){
          var bM=FP;
          this["navigationBar"]["disableButtons"]();
        }
        ,p["prototype"]["setControllers"]=function(N){
          var bs=FP;
          if(N&&N["length"]&&!(N["length"]<0x1)){
            if("MqqwL"!=="BuuLx"){
              for(var y=this["controllers"],x=y["filter"](function(b){
                var bw=bs;
                if("YbXDJ"==="bDird"){
                  return!0x1;
                }
                else{
                  return N["indexOf"](b)<0x0;
                }
              }
              ),q=x["length"]-0x1;
              q>=0x0;
              q--){
                var W=x[q];
                W["enabled"]=!0x1,this["contentNode"]["removeChild"](W["view"]);
                var F=y["indexOf"](W);
                this["navigationBar"]["removeItemsAtIndex"](F),W["node"]["destroy"]();
              }
              this['cf']=N;
            }
            else{
              F[M["None"]=0x0]="None",x[w["Push"]=0x1]="Push",Q[S["Pop"]=0x2]="Pop";
            }
          }
        }
        ,p["prototype"]['af']=function(){
          var bQ=FP;
          if("mmcbm"==="mmcbm"){
            this['df'](),this['vf']();
          }
          else{
            this['bS']=K;
          }
        }
        ,p["prototype"]['df']=function(){
          var bS=FP;
          if("JIZqw"!=="JIZqw"){
            V["stopTotalWinBgm"](),X&&A();
          }
          else{
            var N=this["contentNode"],y=this["navigationBar"]["node"]["active"]?this["navigationBar"]["node"]["height"]:this["statusBarPlaceholderNode"]["height"],x=this["node"]["height"]-y;
            N["setContentSize"](this["node"]["width"],x),N['y']=-y;
          }
        }
        ,p["prototype"]['vf']=function(){
          var bf=FP;
          var N=this["contentNode"],y=N["width"],x=N["height"],q=N["anchorX"],W=N["anchorY"];
          this["controllers"]["forEach"](function(F){
            var bn=bf;
            if("maWhI"!=="dILtj"){
              var b=F["node"],J=(b["anchorX"]-q)*y,E=(b["anchorY"]-W)*x;
              F["viewWillLayoutSubviews"](),b["setContentSize"](y,x),b["setPosition"](cc['v2'](J,E)),F["viewDidLayoutSubviews"]();
            }
            else{
              for(;
              X['Ra']();
              )A['Da']();
              b['Ya'](),M['Ja']=!0x1;
            }
          }
          );
        }
        ,p["prototype"]['lf']=function(N,y){
          var bI=FP;
          if("wJzvF"==="pMRdQ"){
            this['fd']=K;
          }
          else{
            void 0x0===y&&(y=!0x1),this['uf']()&&N["viewDidAppear"](y);
            var x=this["topController"];
            this['cf']["push"](N),N["view"]["setContentSize"](this["contentNode"]["width"],this["contentNode"]["height"]),this['rf']=!0x1,x&&(x["viewDidDisappear"](y),x["enabled"]=!0x1);
          }
        }
        ,p["prototype"]['ff']=function(N){
          var bR=FP;
          void 0x0===N&&(N=!0x1);
          var y=this["backController"];
          y&&y["viewDidAppear"](N),this["scheduleOnce"](this['_f']["bind"](this,N));
        }
        ,p["prototype"]['_f']=function(N){
          var bZ=FP;
          if("kwvyG"!=="tvAmI"){
            var y=this["topController"];
            y&&(this["contentNode"]["removeChild"](y["view"]),this['cf']["pop"](),this['rf']=!0x1,y["viewDidDisappear"](N),y["enabled"]=!0x1,y["destroy"]&&y["destroy"](),y["node"]["destroy"]());
          }
          else{
            var x=(I-=R)-(this["outerCellsMatrix"][Z]["height"]+H);
            x>0x0?G=x:x+O>0x0?(C=x+Y,x=N):y=x,this['Zo'](),this['Oi'](C),x+=0x1,q=0x0;
          }
        }
        ,p["prototype"]['uf']=function(){
          var bH=FP;
          return!(this["tabBarItem"]instanceof Z["default"]&&!this["topController"]);
        }
        ,__decorate([O(w["default"])],p["prototype"],"defaultNavigationBar",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"statusBarPlaceholderNode",void 0x0),__decorate([O(cc["Node"])],p["prototype"],"contentNode",void 0x0),__decorate([G],p);
      }
      (M["default"]);
      X["default"]=C,cc["_RF"]["pop"]();
    }
    else{
      var Y=this['N'][K];
      return!!Y&&Y["loop"];
    }
  }

window.__FD_MODULES["NavigationController"]=module.exports;
}).call(this);
