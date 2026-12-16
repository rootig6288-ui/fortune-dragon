// Restored from the original Cocos module factory: TabBarController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v5u=lf;
  if(!cc["_RF"]["push"](l,"b2f70mOAvdOxZtKjfDu/lHM","TabBarController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./TabBar"),M=require("./TabBarItem"),w=require("./TransitionContext"),Q=require("./ViewController"),S=cc["_decorator"],f=S["ccclass"],I=S["property"],R=function(Z){
      var v5r=v5u;
      if("wrjjA"!=="wrjjA"){
        this["node"]["active"]=!0x0,this['lt'](),this["showProgressBar"](function(){
          X&&A();
        }
        );
      }
      else{
        function H(){
          var v5a=v5r;
          var G=null!==Z&&Z["apply"](this,arguments)||this;
          return G["content"]=void 0x0,G["tabBar"]=void 0x0,G["bottomNode"]=void 0x0,G["tabBarItemPrefab"]=void 0x0,G['Zy']=[],G['cf']=[],G['Xy']=void 0x0,G['$y']=0x0,G['rf']=!0x1,G;
        }
        return __extends(H,Z),H["prototype"]["onLoad"]=function(){
          var v5P=v5r;
          this['tC'](),this['iC'](),this['sC'](),this["node"]['on']("size-changed",this['af'],this);
        }
        ,H["prototype"]["onEnable"]=function(){
          var v5i=v5r;
          if("nYgou"!=="nYgou"){
            var O=this["navigator"];
            if(this["navigator"]["topController"],O&&O["topController"]){
              var C=this['Wl'];
              this["navigator"]["popController"](C);
            }
          }
          else{
            var G=this['Xy'];
            G&&(G["enabled"]=!0x0);
          }
        }
        ,H["prototype"]["onDisable"]=function(){
          var v5L=v5r;
          if("VAfoy"==="TASqq"){
            var O=X["sub"](this["getContentPosition"]()),C=this['$i'](O);
            C["fuzzyEquals"](cc['v2'](0x0,0x0),0.0001)||(A=w["add"](C),M=!0x0);
          }
          else{
            var G=this['Xy'];
            G&&(G["enabled"]=!0x1);
          }
        }
        ,H["prototype"]["viewWillAppear"]=function(G){
          var v60=v5r;
          var O=this['Xy'];
          O&&O["viewWillAppear"](G);
        }
        ,H["prototype"]["viewDidAppear"]=function(G){
          var v61=v5r;
          if("IICbF"==="tyjhd"){
            return l["push"](V["visible"]);
          }
          else{
            var O=this['Xy'];
            O&&O["viewDidAppear"](G);
          }
        }
        ,H["prototype"]["viewWillDisappear"]=function(G){
          var v62=v5r;
          if("toLjI"!=="toLjI"){
            var C=V["get"]("bvframework")["RequestHandler"];
            for(var Y in C)X["exports"][Y]=C[Y];
            A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
          }
          else{
            var O=this['Xy'];
            O&&O["viewWillDisappear"](G);
          }
        }
        ,H["prototype"]["viewDidDisappear"]=function(G){
          var v63=v5r;
          var O=this['Xy'];
          O&&O["viewDidDisappear"](G);
        }
        ,H["prototype"]["viewDidLayoutSubviews"]=function(){
        }
        ,H["prototype"]["setControllers"]=function(G,O,C){
          var v64=v5r;
          if(void 0x0===O&&(O=0x0),void 0x0===C&&(C=!0x1),Array["isArray"](G)){
            this['$y']=O,this['cf']=G,this['eC'](),this['Zy']=[];
            for(var Y=this['Zy'],p=0x0;
            p<G["length"];
            p++){
              if("UKkVA"==="UKkVA"){
                var N=G[p];
                N["node"]["parent"]=this["content"],this['nC'](p);
                var y=N["tabBarItem"];
                if(!(y&&y instanceof M["default"])){
                  if("EmosX"==="LIYxM"){
                    M["doAPIRequestWithWalletCheck"]({
                      'name':"Get Game Info",'apiRequest':C["gameApiClient"]["getGameInfo"]["bind"](w["gameApiClient"]),'apiRequestParam':Q,'retryMessage':S["I18n"]['t']("General.LoadingInfoRetry"),'errorTitle':f["I18n"]['t']("General.ErrorLaunchFailed")}
                    ,this['cl'](M));
                  }
                  else{
                    var d=N["title"];
                    (y=cc["instantiate"](this["tabBarItemPrefab"])["getComponent"](M["default"]))["init"](d,void 0x0,void 0x0,p),N["tabBarItem"]=y;
                  }
                }
                y["selectAction"]=this['oC']["bind"](this,p,C),Y["push"](y),N["enabled"]=p===O;
              }
              else{
                var q,W=this["multiplierItemPool"];
                return(q=W["size"]()?W["get"]()["getComponent"](this["multiplierItemConstructor"]):this["createNewMultiplierItem"]())["setup"](K),q;
              }
            }
            this["tabBar"]["setItems"](Y,O);
            var x=G[O];
            this['Xy']=x,x["viewWillAppear"](!0x1),x["viewDidAppear"](!0x1),x["tabBarItem"]&&x["tabBarItem"]["animFinish"]&&x["tabBarItem"]["animFinish"](),this['cC'](O);
          }
        }
        ,H["prototype"]["getSelectedController"]=function(){
          var v65=v5r;
          if("TIHZX"==="TIHZX"){
            return this['Xy'];
          }
          else{
            return M<V?w:Q>S?f:M;
          }
        }
        ,H["prototype"]["getSelectedTabBarItem"]=function(){
          var v66=v5r;
          return this["tabBar"]["getSelectedItem"]();
        }
        ,H["prototype"]["hideTabBar"]=function(){
          var v67=v5r;
          (this["tabBar"]["node"]["active"]||this["bottomNode"]["active"])&&(this["tabBar"]["node"]["active"]=!0x1,this["bottomNode"]["active"]=!0x1,this['af']());
        }
        ,H["prototype"]["showTabBar"]=function(){
          var v68=v5r;
          this["tabBar"]["node"]["active"]&&this["bottomNode"]["active"]||(this["tabBar"]["node"]["active"]=!0x0,this["bottomNode"]["active"]=!0x0,this['af']());
        }
        ,H["prototype"]['nC']=function(G){
          var v69=v5r;
          var O=this['cf'][G],C=this["content"];
          if(O&&O["node"]["getContentSize"]()!==C["getContentSize"]()){
            var Y=O["node"],p=C["width"],N=C["height"],y=C["anchorX"],d=C["anchorY"],x=(Y["anchorX"]-y+G)*p,q=(Y["anchorY"]-d)*N;
            Y["setContentSize"](p,N),Y["setPosition"](x,q);
          }
        }
        ,H["prototype"]['rC']=function(){
          var v6v=v5r;
          return!0x0===this["tabBar"]["node"]["active"]?this["safeAreaInsets"]["bottom"]:0x0;
        }
        ,H["prototype"]['tC']=function(){
          var v6K=v5r;
          var G=this['rC'](),O=this["node"],C=O["width"],Y=O["height"];
          this["content"]["setContentSize"](C,Y-G);
        }
        ,H["prototype"]['iC']=function(){
          var v6D=v5r;
          if("fQadJ"==="fQadJ"){
            var G=this['rC'](),O=this["node"]["height"];
            this["tabBar"]["node"]['y']=G+this["tabBar"]["node"]["height"]-O;
          }
          else{
            return this['zS'];
          }
        }
        ,H["prototype"]['sC']=function(){
          var v6m=v5r;
          if(this["tabBar"]["node"]["active"]){
            var G=this['rC'](),O=this["node"],C=O["width"],Y=O["height"],p=this["bottomNode"];
            p["setContentSize"](C,G),p['y']=G-Y;
          }
        }
        ,H["prototype"]['af']=function(){
          var G=this['$y'];
          this['tC'](),this['iC'](),this['sC'](),this['nC'](G);
        }
        ,H["prototype"]['cC']=function(G){
          var v6l=v5r;
          if("SIeKx"!=="mvXpM"){
            this["content"]['x']=-G*this["content"]["width"];
          }
          else{
            var O=this['ey'];
            O&&O(),this['ey']=void 0x0;
          }
        }
        ,H["prototype"]['oC']=function(G,O){
          var v6V=v5r;
          if(!this['rf']&&G!==this['$y']){
            var C=this['cf'];
            if(!(G>=C["length"])){
              var Y=this['Xy'],p=C[G];
              if(void 0x0!==Y&&void 0x0!==p)if(this['hC'](G),this['rf']=!0x0,this["tabBar"]["selectItemAtIndex"](G),this['$y']=G,this['Xy']=p,p["setSelect"]&&p["setSelect"](),p["enabled"]=!0x0,Y["viewWillDisappear"]&&Y["viewWillDisappear"](O),p["viewWillAppear"]&&p["viewWillAppear"](O),O)if(this["tabBarControllerDelegate"]&&(this["tabBarControllerDelegate"]["transitionAnimationForTabBarToRight"]||this["tabBarControllerDelegate"]["transitionAnimationForTabBarToLeft"])){
                var N;
                (N=G>this['$y']?this["tabBarControllerDelegate"]["transitionAnimationForTabBarToRight"]():this["tabBarControllerDelegate"]["transitionAnimationForTabBarToLeft"]())?this['aC'](N,Y,p,G):(this['cC'](G),this['uC'](Y,p,G));
              }
              else this['cC'](G),this['uC'](Y,p,G);
              else this['cC'](G),this['lC'](Y,p,G,!0x1);
            }
          }
        }
        ,H["prototype"]['aC']=function(G,O,C,Y){
          var v6X=v5r;
          if("kUPyg"!=="WLtcB"){
            var p=this,N=new w["TransitionContext"](O,C,O["view"],C["view"],this["content"]);
            G["animateTransition"](N,function(){
              p['lC'](O,C,Y,!0x0);
            }
            );
          }
          else{
            K["prototype"]["clear"]["call"](this),this['ua']=[];
          }
        }
        ,H["prototype"]['uC']=function(G,O,C){
          var v6A=v5r;
          var Y=this,p=O["navigator"]?O["navigator"]:O;
          p["node"]["opacity"]=0x0;
          var N=cc["sequence"](cc["fadeTo"](0x1,0xff)["easing"](cc["easeSineIn"]()),cc["callFunc"](function(){
            var v6o=v6A;
            p["node"]["opacity"]=0xff,Y['lC'](G,O,C,!0x0);
          }
          ));
          p["node"]["runAction"](N);
        }
        ,H["prototype"]['lC']=function(G,O,C,Y){
          var v6M=v5r;
          O["tabBarItem"]&&O["tabBarItem"]["animFinish"]&&O["tabBarItem"]["animFinish"](),O&&O["viewDidAppear"](Y),G&&G["viewDidDisappear"](Y),G&&(G["enabled"]=!0x1),this['rf']=!0x1,this['eC']();
        }
        ,H["prototype"]['hC']=function(G){
          var v6s=v5r;
          if("AgjUs"!=="iYjCp"){
            var O,C,Y=this['$y'],p=this['cf'];
            Y>G?(O=G,C=Y):(O=Y,C=G);
            for(var N=O;
            N<=C;
            N++)p[N]["node"]["opacity"]=0xff;
          }
          else{
            this["balanceNode"]["active"]=K;
          }
        }
        ,H["prototype"]['eC']=function(){
          var v6w=v5r;
          for(var G=this['$y'],O=this['cf'],C=0x0;
          C<O["length"];
          C++)C!==G&&(O[C]["node"]["opacity"]=0x0);
        }
        ,__decorate([I(cc["Node"])],H["prototype"],"content",void 0x0),__decorate([I(A["default"])],H["prototype"],"tabBar",void 0x0),__decorate([I(cc["Node"])],H["prototype"],"bottomNode",void 0x0),__decorate([I(cc["Prefab"])],H["prototype"],"tabBarItemPrefab",void 0x0),__decorate([f],H);
      }
    }
    (Q["default"]);
    V["default"]=R,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["TabBarController"]=module.exports;
}).call(this);
