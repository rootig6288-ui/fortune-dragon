// Restored from the original Cocos module factory: ListView
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var tG=lf;
  if(!cc["_RF"]["push"](l,"3d710qNmRNP1LLRNNBcLNnF","ListView")){
    if("nUYPI"!=="nBoBu"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X);
      var A=require("./ListViewEnum"),M=cc["_decorator"],w=M["ccclass"],Q=M["property"],S=function(R){
        var tO=tG;
        if("oaNru"!=="oaNru"){
          var G=this['N'][Z];
          return G?G["volume"]:0x0;
        }
        else{
          function G(){
            var tC=tO;
            var O=null!==R&&R["apply"](this,arguments)||this;
            return O["view"]=void 0x0,O["contentWidget"]=void 0x0,O['vi']={
            }
            ,O['_i']={
            }
            ,O['_a']=[],O['pa']=0x0,O['ma']=0x0,O['Sa']=0x0,O['ga']=0x0,O['ya']=!0x1,O['Ca']=!0x1,O['Ma']=!0x1,O['pi']=void 0x0,O;
          }
          var Z={
          }
          ;
          Z["get"]=function(){
            var tY=tO;
            if("RBTSe"==="RBTSe"){
              return this['vi'];
            }
            else{
              return V["__proto__"]=X,A;
            }
          }
          ;
          Z["enumerable"]=!0x1;
          Z["configurable"]=!0x0;
          var H={
          }
          ;
          H["get"]=function(){
            return this['_i'];
          }
          ;
          H["enumerable"]=!0x1;
          H["configurable"]=!0x0;
          return __extends(G,R),Object["defineProperty"](G["prototype"],"nodePools",Z),Object["defineProperty"](G["prototype"],"templates",H),Object["defineProperty"](G["prototype"],"visibleCells",{
            'get':function(){
              var tp=tO;
              if("HfRZl"==="HfRZl"){
                return this['_a'];
              }
              else{
                this['lt'](),this["node"]["active"]=!0x1;
              }
            }
            ,'enumerable':!0x1,'configurable':!0x0}
          ),G["prototype"]["onLoad"]=function(){
            var tN=tO;
            this["content"]["originY"]=this["content"]['y'];
          }
          ,G["prototype"]["start"]=function(){
            var ty=tO;
            if("zQxtk"!=="lSygr"){
              R["prototype"]["start"]["call"](this),cc["director"]["once"](cc["Director"]["EVENT_AFTER_DRAW"],this['Ia'],this);
            }
            else{
              var O=f[M],C=O["points"]["length"];
              I===R["ROUND"]?Z+=0x2*(C+O["nbevel"]*(H+0x2)+0x1):G+=0x2*(C+0x5*O["nbevel"]+0x1),O["closed"]||(O===C["ROUND"]?Y+=0x2*(0x2*p+0x2):N+=0xc);
            }
          }
          ,G["prototype"]["onDisable"]=function(){
            var td=tO;
            R["prototype"]["onDisable"]["call"](this),this["content"]["off"]("position-changed",this['Oa'],this),this["node"]["off"]("scroll-to-top",this['Aa'],this),this["node"]["off"]("scroll-to-bottom",this['wa'],this),this["node"]["off"]("scroll-ended",this['Ba'],this),this["node"]["off"]("scrolling",this['Ha'],this),this["node"]["off"]("size-changed",this['yi'],this);
          }
          ,G["prototype"]["onEnable"]=function(){
            var tt=tO;
            if("PacbG"!=="PacbG"){
              var O=O["isLocalized"]?w["getResourceURL"](Q["url"]):S["url"];
              var C={
              }
              ;
              C["config"]=R;
              f["release"](O,M["type"]),I(C);
            }
            else{
              R["prototype"]["onEnable"]["call"](this),this["content"]['on']("position-changed",this['Oa'],this),this["node"]['on']("scroll-to-top",this['Aa'],this),this["node"]['on']("scroll-to-bottom",this['wa'],this),this["node"]['on']("scroll-ended",this['Ba'],this),this["node"]['on']("scrolling",this['Ha'],this),this["node"]['on']("size-changed",this['yi'],this),this['Ca']&&(this["reloadData"](),this['Ca']=!0x1);
            }
          }
          ,G["prototype"]["viewWillLayoutSubviews"]=function(){
          }
          ,G["prototype"]["viewDidLayoutSubviews"]=function(){
            var tx=tO;
            var O=this["node"]["width"],C=this["node"]["height"];
            for(this["view"]["setContentSize"](O,C),this["content"]["width"]=O;
            this['Ga']();
            )this['Ta']();
            for(;
            this['Na']();
            )this['Ea']();
            for(;
            this['La']();
            )this['Pa']();
            for(;
            this['Ra']();
            )this['Da']();
          }
          ,G["prototype"]["setDataSource"]=function(O){
            this['pi']=O;
          }
          ,G["prototype"]["register"]=function(O,C,Y){
            var tq=tO;
            if("pHzIn"!=="pHzIn"){
              var N=X(A),y=w(M);
              return N<y?-0x1:N>y?0x1:0x0;
            }
            else{
              if(this["nodePools"][O]);
              else if(C){
                if("vZDrJ"==="qKGrm"){
                  var N={
                  }
                  ;
                  N["scroller"]=this;
                  N["speedFactor"]=H;
                  var y=N;
                  this["emit"](N,y);
                }
                else{
                  var p;
                  p=Y?new cc["NodePool"](Y):new cc["NodePool"](),this["templates"][O]=C,this["nodePools"][O]=p;
                }
              }
            }
          }
          ,G["prototype"]["dequeueReusableItem"]=function(O){
            var tW=tO;
            var C,Y=this["nodePools"][O];
            if(Y){
              if(!(C=Y["get"]())){
                var p=this["templates"][O];
                C=cc["instantiate"](p);
              }
              C["lv_type"]=O;
            }
            return C;
          }
          ,G["prototype"]["reloadData"]=function(){
            var th=tO;
            var O=this;
            if(this['pi'])if(this['Ua']){
              this["stopAutoScroll"]();
              var C=this['_a'],Y=this['Sa']=this['pi']["getCount"](this),N=0x0,y=0x0,x=0x0;
              if(C&&C["length"]&&C["length"]>0x0&&(N=(P=C[0x0])["listViewIndex"],y=f(P),x=C[C["length"]-0x1]["listViewIndex"]),this['ya']=!0x0,C&&C["length"]&&(0x0===Y||x>=Y))for(var q=C["length"]-0x1;
              x>=Y&&(E=C[q]);
              )E&&this['Oi'](E),x--,q--;
              var W=this['_a']=[];
              if(N<Y){
                for(var F=0x0,J=(q=N,y);
                q<Y&&this['Ga']();
                ){
                  var E;
                  (E=this['ka'](q,C))&&this['Oi'](E),(k=this['pi']["getItem"](this,q))&&(k["lv_type"],k['x']=0x0,k['y']=J-k["height"]*k["anchorY"],k["listViewIndex"]=q,F+=k["height"],this["content"]["addChild"](k),W["push"](k),J=I(k),q++);
                }
                var U=this["content"]["originY"]-J-this["view"]["height"];
                if(this["content"]["height"]=Math["abs"](J),F<this["view"]["height"]&&N>0x0){
                  if("Nzyxj"==="SSBam"){
                    var v0=this["node"],v1=v0["width"],v2=v0["height"];
                    this['lo'](v1,v2),J!==this['pi']&&(this['pi']=V);
                  }
                  else{
                    q=N-0x1;
                    for(var z=this["view"]["height"]-F,B=0x0,j=y;
                    q>=0x0&&B<z;
                    )(k=this['pi']["getItem"](this,q))&&(k["lv_type"],k['x']=0x0,k['y']=j+k["height"]*(0x1-k["anchorY"]),k["listViewIndex"]=q,B+=k["height"],this["content"]["addChild"](k),W["unshift"](k),j=f(k),q--);
                    this["content"]["runAction"](cc["sequence"](cc["moveTo"](0.2,cc['v2'](0x0,U)),cc["callFunc"](function(){
                      var tF=th;
                      O["content"]['y']=U,O["content"]["oldY"]=U,O['ya']=!0x1,O['ja']();
                    }
                    )));
                  }
                }
                else this['ya']=!0x1,this['ja']();
              }
              else{
                for(F=0x0,q=Y-0x1,j=-Y*this['ga'];
                q>=0x0&&F<this["view"]["height"];
                ){
                  var k;
                  (k=this['pi']["getItem"](this,q))&&(k["lv_type"],k['x']=0x0,k['y']=j+k["height"]*(0x1-k["anchorY"]),k["listViewIndex"]=q,F+=k["height"],this["content"]["addChild"](k),W["unshift"](k),j=f(k),q--);
                }
                z=0x0,F>this["view"]["height"]?z=F-this["view"]["height"]:F<this["view"]["height"]&&this['xa'](!0x0);
                var T=this["content"]["originY"]+z;
                this["content"]["runAction"](cc["sequence"](cc["moveTo"](0.2,cc['v2'](0x0,T)),cc["callFunc"](function(){
                  var tb=th;
                  O["content"]['y']=T,O["content"]["oldY"]=T,O['ya']=!0x1,O['ja']();
                }
                )));
              }
              if(W["length"]&&W["length"]>0x0){
                var P=W[0x0],L=W[W["length"]-0x1];
                this['ga']=(f(P)-I(L))/(L["listViewIndex"]-P["listViewIndex"]+0x1),this["content"]["height"]=this['ga']*Y;
              }
            }
            else this['Ca']=!0x0;
          }
          ,G["prototype"]["scrollToRow"]=function(O,C,Y){
            var tJ=tO;
            if("IUgte"!=="eSsEC"){
              var p=this;
              void 0x0===C&&(C=A["scrollPosition"]["scrollPositionTop"]),void 0x0===Y&&(Y=!0x0),this["stopAutoScroll"]();
              var N=this["content"]['y'];
              if(!(O<0x0||O>=this['Sa'])){
                if("MYRwH"==="MYRwH"){
                  var y=this['_a'];
                  if(y&&y["length"]&&!(y["length"]<=0x0)){
                    if("oPYau"==="kxVrq"){
                      b&&V();
                    }
                    else{
                      this["content"]["off"]("position-changed",this['Oa'],this);
                      var x=this['ma']=O;
                      y=this['Wa'](x,y),this['_a']=y,0x0===y[0x0]["listViewIndex"]&&this['xa'](!0x0);
                      var q,W,F=this["itemAtIndex"](O),b=y["indexOf"](F),J=0x0;
                      if(W=C===A["scrollPosition"]["scrollPositionTop"]?0x0:C===A["scrollPosition"]["scrollPositionMiddle"]?this["view"]["height"]/0x2-F["height"]*F["anchorY"]:this["view"]["height"],C===A["scrollPosition"]["scrollPositionBottom"])J=(J=W-(E=this['Fa'](b,y,W,!0x1)))>=0x0?J:0x0,q=this["content"]["originY"]+Math["abs"](F['y'])+F["height"]*F["anchorY"]-W+J;
                      else if(C===A["scrollPosition"]["scrollPositionTop"]){
                        var E=this['Fa'](b,y,this["view"]["height"]-W,!0x0);
                        J=(J=this["view"]["height"]-W-E)>=0x0?J:0x0,q=this["content"]["originY"]+Math["abs"](F['y'])-F["height"]*F["anchorY"]-W-J;
                      }
                      else E=this['Fa'](b,y,this["view"]["height"]-W,!0x0),(J=this["view"]["height"]-W-E)<=0x0&&(J=W-(E=this['Fa'](b-0x1,y,W,!0x1))),J=J>=0x0?J:0x0,q=this["content"]["originY"]+Math["abs"](F['y'])-F["height"]*F["anchorY"]-W-J;
                      if(N===(q=q>=this["content"]["originY"]?q:this["content"]["originY"]))return this["content"]['y']=q,this["content"]["oldY"]=q,this['Va'](x),void this["content"]['on']("position-changed",this['Oa'],this);
                      Y?this["content"]["runAction"](cc["sequence"](cc["moveTo"](0.2,cc['v2'](this["content"]['x'],q)),cc["callFunc"](function(){
                        var tc=tJ;
                        if("OOrQH"==="OOrQH"){
                          p["content"]['y']=q,p["content"]["oldY"]=q,p['Va'](x),p["content"]['on']("position-changed",p['Oa'],p);
                        }
                        else{
                          this['U']=Y;
                          var U=function(j){
                            var te=tc;
                            var k=z['N'][j];
                            k["off"](U["WebAudioEvent"]["FADED"]),k["once"](z["WebAudioEvent"]["FADED"],function(){
                              var tE=te;
                              j['q'](k["AUDIO_ADAPTER_EVENT"]["FADED"],+j);
                            }
                            ),k["fade"](C,Y,p);
                          }
                          ,z=this;
                          for(var B in this['N'])U(B);
                        }
                      }
                      ))):(this["content"]['y']=q,this["content"]["oldY"]=q,this['Va'](x),this["content"]['on']("position-changed",this['Oa'],this));
                    }
                  }
                }
                else{
                  return this['uh'];
                }
              }
            }
            else{
              for(var U=this['Og'],z=0x0,B=U["length"];
              z<B;
              z++)if(U[z]["event"]===X)return;
              var j={
              }
              ;
              j["event"]=A;
              j["node"]=B;
              j["callback"]=M;
              U["push"](j);
            }
          }
          ,G["prototype"]["visibleItems"]=function(){
            return this['_a'];
          }
          ,G["prototype"]["itemAtIndex"]=function(O){
            return this['ka'](O,this['_a']);
          }
          ,G["prototype"]["insertCellAtIndex"]=function(O,C){
            var tU=tO;
            var Y=this;
            if(void 0x0===C&&(C=!0x0),!(O>this['Sa'])){
              this["stopAutoScroll"](),this['Sa']+=0x1,this["content"]["height"]=this['ga']*this['Sa'];
              var p=this["itemAtIndex"](O),N=this['_a'],y=this['za'];
              if(!p){
                var d=N[0x0];
                return d["listViewIndex"]>O?this['qa'](0x0,d["listViewIndex"]+0x1):this['Ga']()&&this['Ta'](),y&&y["updateCellAmimation"](null,A["cellUpdateAction"]["cellUpdateActionInsert"]),void(y&&y["animationEnd"]());
              }
              var x=N["indexOf"](p),q=f(p),W=this['pi']["getItem"](this,O);
              W['x']=0x0,W['y']=q-W["height"]*W["anchorY"],W["listViewIndex"]=O,this["content"]["addChild"](W),N["splice"](x,0x0,W),q=I(W),this['qa'](x+0x1,O+0x1),y&&y["updateCellAmimation"](W,A["cellUpdateAction"]["cellUpdateActionInsert"]),this['Ka'](x+0x1,q,A["cellUpdateAction"]["cellUpdateActionInsert"],C,function(){
                var tz=tU;
                if("xVLyN"!=="KXZQN"){
                  for(;
                  Y['Ra']();
                  )Y['Da']();
                  Y['Ya'](),Y['Ja']=!0x1;
                }
                else{
                  var F;
                  (F=F[M])['x']=0x0,F['y']=Y-F["height"]*F["anchorY"]+F["height"],w=Q(F),S--;
                }
              }
              );
            }
          }
          ,G["prototype"]["removeCellAtIndex"]=function(O,C){
            var tB=tO;
            var Y=this;
            if(void 0x0===C&&(C=!0x0),!(O>=this['Sa'])){
              var p=this['_a'];
              this['Sa']-=0x1;
              var N=this["itemAtIndex"](O),y=this['za'];
              if(!N){
                if("CUUbW"!=="CUUbW"){
                  var W=this['Yg'][V];
                  if(W)return W[0x0];
                  throw X("SpineConfigHandler: getSymbolSpine - Cannot find spine with index "+A);
                }
                else{
                  var d=p[0x0];
                  return d["listViewIndex"]>O&&this['qa'](0x0,d["listViewIndex"]-0x1),y&&y["updateCellAmimation"](null,A["cellUpdateAction"]["cellUpdateActionRemove"]),void(y&&y["animationEnd"]());
                }
              }
              this["stopAutoScroll"]();
              var x=p["indexOf"](N),q=f(N);
              p["splice"](x,0x1),this['qa'](x,O),this['za']?y["updateCellAmimation"](N,A["cellUpdateAction"]["cellUpdateActionRemove"],function(){
                var tj=tB;
                if("oTdtf"==="zGFFJ"){
                  var W=f?F["MUSIC"]:I["SOUND"];
                  if(R){
                    var F=y["settingMenuHelper"]["soundEnable"];
                    d["setMute"](F);
                  }
                  return G[W]||(O[W]=[]),C[W]["push"](Y),p["setRate"](N),W;
                }
                else{
                  Y['Oi'](N),N["removeFromParent"]();
                }
              }
              ):(this['Oi'](N),N["removeFromParent"]()),this['Ka'](x,q,A["cellUpdateAction"]["cellUpdateActionRemove"],C,function(){
                for(;
                Y['La']();
                )Y['Pa']();
                for(;
                Y['Ga']();
                )Y['Ta']();
                Y['Ya'](),Y['Ja']=!0x1;
              }
              );
            }
          }
          ,G["prototype"]["updateCellAtIndex"]=function(O,C){
            var tk=tO;
            if("xXpAi"==="xXpAi"){
              var Y=this;
              void 0x0===C&&(C=!0x0);
              var p=this["itemAtIndex"](O);
              if(p){
                var N=this['_a'],y=N["indexOf"](p),d=f(p),x=p["height"],q=this['pi']["getItem"](this,O);
                q&&(this['Oi'](p),q['x']=0x0,q['y']=d-q["height"]*q["anchorY"],q["listViewIndex"]=O,this["content"]["addChild"](q),N[y]=q,x!==q["height"])&&(d=I(q),this['Ka'](y+0x1,d,A["cellUpdateAction"]["cellUpdateActionUpdate"],C,function(){
                  var tg=tk;
                  if(x<q["height"])for(;
                  Y['Ra']();
                  )Y['Da']();
                  else for(;
                  Y['Ga']();
                  )Y['Ta']();
                  Y['Ya'](),Y['Ja']=!0x1;
                }
                ));
              }
            }
            else{
              this['ed'](X,A,N,M);
            }
          }
          ,G["prototype"]["setScrollToTopCallback"]=function(O){
            this['Qa']=O;
          }
          ,G["prototype"]["setScrollToBottomCallback"]=function(O){
            this['Za']=O;
          }
          ,G["prototype"]["setScrollEndedCallback"]=function(O){
            var tT=tO;
            if("WkFNj"!=="WkFNj"){
              this['jl']=Z;
            }
            else{
              this['Xa']=O;
            }
          }
          ,G["prototype"]["setScrollingCallback"]=function(O){
            var tu=tO;
            if("DPksR"!=="DPksR"){
              this['kc']["changeSymbol"](H,V);
            }
            else{
              this['$a']=O;
            }
          }
          ,G["prototype"]["setCellUpdateAnimCallback"]=function(O){
            var tr=tO;
            if("CHJFo"!=="CHJFo"){
              this["discoballIntroParticleAnim"]["play"]();
              var C=this["discoBallAnim"]["node"];
              var Y={
              }
              ;
              Y['y']=0x29e;
              var p={
              }
              ;
              p["opacity"]=0xff;
              var N={
              }
              ;
              N["opacity"]=0xff;
              C["opacity"]=0xff,this["discoBallAnim"]["play"](),C["stopAllActions"](),cc["tween"](C)['to'](0.2,Y)["call"](function(){
                C&&p();
              }
              )["start"](),cc["tween"](this["bonusAmbientHolder"])['to'](0.3,p)["start"](),cc["tween"](this["spotLightAnim"]["node"])['to'](0.3,N)["start"](),this["spotLightAnim"]["play"]();
            }
            else{
              this['za']=O;
            }
          }
          ,G["prototype"]['Ia']=function(){
            var ta=tO;
            if("ZOhSa"!=="wCGaB"){
              this["contentWidget"]&&(this["contentWidget"]["isAlignTop"]=!0x1);
            }
            else{
              var O=this;
              this["collectButton"]["node"]["off"]("mouseenter"),this["collectButton"]["node"]["off"]("mouseleave"),this["collectButton"]["interactable"]=!0x1;
              var C=this['Wt'];
              this['Wt']=void 0x0,C&&C(),this["spaceBarInterrupter"]&&this["spaceBarInterrupter"]["unsubscribeEventInterrupter"]("total_win_collect"),this["hideHoverEffect"](),this["buttonClickEffect"](function(){
                var Y=O['zt'];
                O['zt']=void 0x0,Y&&Y();
              }
              );
            }
          }
          ,G["prototype"]['Oi']=function(O){
            var tP=tO;
            var C,Y=O["lv_type"];
            Y&&(C=this["nodePools"][Y]),C&&C["put"](O);
          }
          ,G["prototype"]['Ya']=function(){
            var ti=tO;
            var O=this['_a'];
            if(O["length"]>0x0){
              if("qFQUC"==="PZwcU"){
                V["destroy"](),X&&A();
              }
              else{
                var C=O[O["length"]-0x1],Y=O[0x0],p=Math["abs"](C['y'])+C["height"]*C["anchorY"];
                p>this["content"]["height"]?this["content"]["height"]=p:p<this["view"]["height"]&&0x0===Y["listViewIndex"]?(this["content"]['y']=this["content"]["originY"],this["content"]["oldY"]=this["content"]["originY"],this["content"]["height"]=p):C["listViewIndex"]===this['Sa']-0x1&&(this["content"]["height"]=p);
              }
            }
            else this["content"]["height"]=0x0;
          }
          ,G["prototype"]['tu']=function(){
            var tL=tO;
            var O=this['_a'];
            if(O&&O["length"]&&!(O["length"]<=0x0)){
              var C=O[0x0],Y=f(C),p=O[O["length"]-0x1];
              0x0!==C["listViewIndex"]||0x0===Y?Y>-this['ga']&&C["listViewIndex"]>0x1?this['iu'](!0x0):p["listViewIndex"]===this['Sa']-0x1&&Math["abs"](p['y'])+p["height"]*p["anchorY"]<this["content"]["height"]?this['iu'](!0x0):Math["abs"](p['y'])+p["height"]*p["anchorY"]>this["content"]["height"]&&this['iu'](!0x1):this['iu'](!0x0);
            }
          }
          ,G["prototype"]['iu']=function(O,C){
            var x0=tO;
            void 0x0===C&&(C=!0x0),this['ya']=!0x0,this['xa'](O),this['ya']=!0x1,this['dc']['y']=this["content"]['y'],C&&this['su']();
          }
          ,G["prototype"]['xa']=function(O){
            var x1=tO;
            var C=this['_a'];
            if(C&&C["length"]&&!(C["length"]<=0x0)){
              if(this["stopAutoScroll"](),O)for(var Y=-C[0x0]["listViewIndex"]*this['ga'],p=0x0;
              p<C["length"];
              )(y=C[p])['x']=0x0,y['y']=Y-y["height"]*y["anchorY"],Y=I(y),p++;
              else{
                var N=-C[C["length"]-0x1]["listViewIndex"]*this['ga'];
                for(p=C["length"]-0x1;
                p>=0x0;
                ){
                  if("Jndhi"!=="Jndhi"){
                    y["stopMultiColorGlow"](),M["discoBallTeaseFailed"](),Y["discoBallTeaseFailed"](),w["zoomInEffect"](),Q["mainSceneHolderHandler"]["zoomInEffect"](S);
                  }
                  else{
                    var y;
                    (y=C[p])['x']=0x0,y['y']=N-y["height"]*y["anchorY"]+y["height"],N=f(y),p--;
                  }
                }
              }
              var d=C[0x0],x=this["content"]["originY"]-I(d);
              this["content"]['y']=x,this["content"]["oldY"]=x,this['Ya']();
            }
          }
          ,G["prototype"]['su']=function(){
            this['lc']=!0x0,this['_c']=this['eu'],this['pc']=0x0,this['vc']=this['nu'];
          }
          ,G["prototype"]['Ga']=function(){
            var x2=tO;
            var O=!0x1,C=this['_a'];
            if(C["length"]>0x0){
              var Y=C[C["length"]-0x1];
              if(Y["listViewIndex"]===this['Sa']-0x1)return!0x1;
              var p=I(Y),N=this["content"]["convertToWorldSpaceAR"](cc['v2'](0x0,p)),y=I(this["view"]),d=this["view"]["parent"]["convertToWorldSpaceAR"](cc['v2'](0x0,y));
              N['y']>=d['y']&&(O=!0x0);
            }
            else 0x0===C["length"]&&this['Sa']>0x0&&(O=!0x0);
            return O;
          }
          ,G["prototype"]['La']=function(){
            var x3=tO;
            var O=!0x1,C=this['_a'];
            if(C["length"]>0x0){
              if("nGJqa"==="nGJqa"){
                var Y=C[0x0];
                if(0x0===Y["listViewIndex"])return!0x1;
                var p=f(Y),N=this["content"]["convertToWorldSpaceAR"](cc['v2'](0x0,p)),y=f(this["view"]),d=this["view"]["parent"]["convertToWorldSpaceAR"](cc['v2'](0x0,y));
                N['y']<=d['y']&&(O=!0x0);
              }
              else{
                var x=this;
                var q={
                }
                ;
                q["opacity"]=0x0;
                var W={
                }
                ;
                W["opacity"]=0xff;
                var F={
                }
                ;
                F["opacity"]=0x0;
                var b={
                }
                ;
                b["scale"]=0.9;
                var J={
                }
                ;
                J["scale"]=0x1;
                var E={
                }
                ;
                E["opacity"]=0xff;
                var U={
                }
                ;
                U["opacity"]=0x0;
                var z={
                }
                ;
                z["opacity"]=0xff;
                var B={
                }
                ;
                B["opacity"]=0x0;
                var j={
                }
                ;
                j["opacity"]=0xff;
                var k={
                }
                ;
                k["opacity"]=0x0;
                this["cleanupAllEffects"](),this["orangeExplosionAnim"]["node"]["opacity"]=0xff,this["orangeExplosionAnim"]["play"](),cc["tween"](this["orangeExplosionAnim"]["node"])["delay"](0.15)['to'](0x0,q)["start"](),cc["tween"](this["blueCircle"])['to'](0.1,W)['to'](0.8,F)["start"](),cc["tween"](this["spinHolder"])['to'](0.1,b)['to'](0.1,J)["start"](),cc["tween"](this["circleAnim"]["node"])['to'](0x0,E)["delay"](0x1)['to'](0x0,U)["start"](),this["circleAnim"]["play"](),this["onReplaceSpinBlurredSpriteFrame"](),cc["tween"](this["purpleBlurArrow"])['to'](0.1,z)["delay"](0.8)['to'](0.2,B)["start"](),cc["tween"](this['fu'])['to'](0.4,j)['to'](0.8,k)["start"](),cc["tween"](this["arrowSprite"]["node"])["delay"](1.2)["call"](function(){
                  var x4=x3;
                  x["arrowSprite"]["spriteFrame"]=x["arrowGreyBlurSF"],x["cleanupAllEffects"]();
                }
                )["start"]();
              }
            }
            return O;
          }
          ,G["prototype"]['Ra']=function(){
            var x5=tO;
            var O=!0x1,C=this['_a'];
            if(C["length"]>0x1){
              var Y=f(C[C["length"]-0x1]),p=this["content"]["convertToWorldSpaceAR"](cc['v2'](0x0,Y)),N=I(this["view"]),y=this["view"]["parent"]["convertToWorldSpaceAR"](cc['v2'](0x0,N));
              p['y']<y['y']&&(O=!0x0);
            }
            return O;
          }
          ,G["prototype"]['Na']=function(){
            var x6=tO;
            var O=!0x1,C=this['_a'];
            if(C["length"]>0x1){
              var Y=I(C[0x0]),p=this["content"]["convertToWorldSpaceAR"](cc['v2'](0x0,Y)),N=f(this["view"]),y=this["view"]["parent"]["convertToWorldSpaceAR"](cc['v2'](0x0,N));
              p['y']>y['y']&&(O=!0x0);
            }
            return O;
          }
          ,G["prototype"]['Ta']=function(){
            var x7=tO;
            var O=this['_a'];
            if(O["length"]>0x0){
              var C=this['Sa'],Y=O[O["length"]-0x1],p=Y["listViewIndex"]+0x1;
              if(p<C){
                var N=this['pi']["getItem"](this,p),y=(N["lv_type"],I(Y));
                N['x']=0x0,N['y']=y-N["height"]*N["anchorY"],N["listViewIndex"]=p,this["content"]["addChild"](N),O["push"](N);
              }
            }
          }
          ,G["prototype"]['Pa']=function(){
            var x8=tO;
            if("GWKPd"!=="cimrK"){
              var O=this['_a'];
              if(O["length"]>0x0){
                var C=O[0x0],Y=C["listViewIndex"]-0x1;
                if(Y>=0x0){
                  var p=this['pi']["getItem"](this,Y),N=(p["lv_type"],f(C));
                  p['x']=0x0,p['y']=N-p["height"]*p["anchorY"]+p["height"],p["listViewIndex"]=Y,this["content"]["addChild"](p),O["unshift"](p);
                }
              }
            }
            else{
              var y=this['ha'](z["flags"]&B["PT_INNERBEVEL"],z,U,-g),d=y[0x0],x=y[0x1],q=y[0x2],W=y[0x3],F=d(u,S),b=I(F,C);
              b<F&&(b+=0x2*W),this['na'](v0+v1*v2,v3+v4*v5,0x1),this['na'](d,x,-0x1);
              for(var J=v6(v7((b-F)/v8)*v9,0x2,vv),E=0x0;
              E<J;
              E++){
                var U=F+E/(J-0x1)*(b-F),z=vn+vI(U)*vR,B=vZ+vH(U)*vG;
                this['na'](z,B,0x1),this['na'](vO,vC,0x0);
              }
              this['na'](vM+vs*vw,vQ+vS*vf,0x1),this['na'](q,W,-0x1);
            }
          }
          ,G["prototype"]['Ea']=function(){
            var x9=tO;
            var O=this['_a'];
            if(O["length"]>0x0){
              var C=O[0x0];
              this['Oi'](C),O["shift"]();
            }
          }
          ,G["prototype"]['Da']=function(){
            var xv=tO;
            if("ryLLO"==="ryLLO"){
              var O=this['_a'];
              if(O["length"]>0x0){
                var C=O[O["length"]-0x1];
                this['Oi'](C),O["pop"]();
              }
            }
            else{
              H&&V();
            }
          }
          ,G["prototype"]['ou']=function(){
            var xK=tO;
            if("jMHgm"==="jMHgm"){
              var O=this['_a'];
              if(O["length"]>0x0)for(var C=0x0;
              C<O["length"]&&this['Na']();
              )this['Ea'](),C++;
            }
            else{
              var Y=M*V*w;
              return{
                'mediumWinThreshold':Q["toDecimalWithExp"](Y*this['$M'],0x2),'bigWinThreshold':S["toDecimalWithExp"](Y*this['tI'],0x2),'megaWinThreshold':f["toDecimalWithExp"](Y*this['iI'],0x2),'superMegaWinThreshold':M["toDecimalWithExp"](Y*this['sI'],0x2)}
              ;
            }
          }
          ,G["prototype"]['cu']=function(){
            var xD=tO;
            var O=this['_a'];
            if(O["length"]>0x0)for(var C=O[O["length"]-0x1];
            C>=0x0&&this['Ra']();
            )this['Da'](),C--;
          }
          ,G["prototype"]['Va']=function(O){
            var xm=tO;
            if("nZkWD"==="izxxU"){
              return this['vg'];
            }
            else{
              this['ou'](),this['cu']();
              var C=this['_a'],Y=this["itemAtIndex"](O),p=C["indexOf"](Y);
              if(-0x1!==p){
                var N=p,y=[],x=-0x1,q=-0x1;
                if(C["length"]>N){
                  if("SxNic"!=="SxNic"){
                    return 0.3;
                  }
                  else{
                    var W=C[N],F=W["listViewIndex"];
                    for(N++,y["push"](W);
                    N<C["length"];
                    ){
                      if((b=(U=C[N])["listViewIndex"])-F!=0x1){
                        if("BnviF"!=="qhbNT"){
                          x=b;
                          break;
                        }
                        else{
                          var j={
                          }
                          ;
                          j["value"]=!0x0;
                          Q["defineProperty"](S,"__esModule",j),E["generateSlot"]=void 0x0;
                          var k={
                          }
                          ;
                          k['up']=0x0;
                          k["down"]=0x0;
                          k["left"]=0x0;
                          k["right"]=0x0;
                          var g=T("SlotView"),T=I("SlotScrollerController"),P=k,L={
                            'containerNode':void 0x0,'numberOfColumn':void 0x0,'slotView':g["default"],'slotScrollerController':T["default"]}
                          ;
                          R["generateSlot"]=function(v0){
                            var xl=xm;
                            var v1,v2=(v0=g(T({
                            }
                            ,L),v0))["containerNode"],v3=v0["slotSize"]?v0["slotSize"]:v2["getContentSize"](),v4=v3["width"],v5=v3["height"],v6=new cc["Node"]("slot_scroller");
                            if(v0["dontGenerateMask"])v6["parent"]=v2,v6["width"]=v4,v6["height"]=v5;
                            else{
                              var v7=y(vK({
                              }
                              ,P),v0["maskMargin"]),v8=new cc["Node"]("slot_mask");
                              v8["parent"]=v2,v8["width"]=v4+v7["left"]+v7["right"],v8["height"]=v5+v7['up']+v7["down"],v8['x']=(v7["right"]-v7["left"])/0x2,v8['y']=(v7['up']-v7["down"])/0x2,(v1=v8["addComponent"](cc["Mask"]))["type"]=cc["Mask"]["Type"]["RECT"],v1["inverted"]=!0x1,v6["parent"]=v8,v6["width"]=v4,v6["height"]=v5,v6['x']=-v8['x'],v6['y']=-v8['y'];
                            }
                            for(var v9=v0["numberOfColumn"],vv=v4/v9,vK=(vv-v4)/0x2,vD=[],vm=0x0;
                            vm<v9;
                            vm++)vD[vm]=new v0["slotView"](v6,vK+vv*vm);
                            return{
                              'mask':v1,'slotScrollerController':v6["addComponent"](v0["slotScrollerController"]),'slotViews':vD}
                            ;
                          }
                          ,cc["_RF"]["pop"]();
                        }
                      }
                      y["push"](U),N++,F=b;
                    }
                    for(N=p-0x1,F=W["listViewIndex"];
                    N>=0x0;
                    ){
                      var b;
                      if(F-(b=(U=C[N])["listViewIndex"])!=0x1){
                        if("afKAL"!=="afKAL"){
                          this['Hn']({
                            'spinButtonNode':this["node"]}
                          ),this['yn']=this["autoSpinNumberDisplayNode"]["getComponent"]("NumberDisplayController"),this["cleanupAllEffects"](),this["onDisableButton"](),this["enableMouseClick"]();
                        }
                        else{
                          q=b;
                          break;
                        }
                      }
                      y["unshift"](U),N--,F=b;
                    }
                  }
                }
                if(x>=0x0)for(var J=this["itemAtIndex"](x),E=C["indexOf"](J);
                C["length"]>E;
                ){
                  var U=C[E];
                  this['Oi'](U),E++;
                }
                if(q>=0x0)for(var z=this["itemAtIndex"](q),B=C["indexOf"](z);
                B>=0x0;
                )U=C[B],this['Oi'](U),B--;
                this['_a']=y;
              }
            }
          }
          ,G["prototype"]['ru']=function(O,C){
            var xV=tO;
            for(var Y=this['_a'],p=Y[0x0],N=Y[Y["length"]-0x1],y=O,d=0x0,x=[];
            y<this['Sa']&&d<=C&&y!==p["listViewIndex"]&&y!==N["listViewIndex"];
            ){
              var q=this['pi']["getItem"](this,y);
              q["listViewIndex"]=y,this["content"]["addChild"](q),x["push"](q),d+=q["height"],y++;
            }
            return x;
          }
          ,G["prototype"]['hu']=function(O,C){
            var xX=tO;
            for(var Y=this['_a'],p=Y[0x0],N=Y[Y["length"]-0x1],y=O,d=0x0,x=[];
            y>=0x0&&d<=C&&y!==p["listViewIndex"]&&y!==N["listViewIndex"];
            ){
              if("yStje"==="yStje"){
                var q=this['pi']["getItem"](this,y);
                q["listViewIndex"]=y,this["content"]["addChild"](q),x["unshift"](q),d+=q["height"],y--;
              }
              else{
                var W=this["fontStyleKey"];
                this['eh'](W);
              }
            }
            return x;
          }
          ,G["prototype"]['au']=function(O,C){
            var xA=tO;
            if(!C||!C["length"]||C["length"]<=0x0)return null;
            for(var Y=0x0;
            Y<C["length"];
            Y++){
              if("njMdU"!=="njMdU"){
                w[M["BOTTOM"]=-0x1]="BOTTOM",Y[w["MIDDLE"]=0x0]="MIDDLE",Q[S["TOP"]=0x1]="TOP";
              }
              else{
                var p=C[Y];
                p['x']=0x0,p['y']=O-p["height"]*p["anchorY"],O-=p["height"];
              }
            }
            return C;
          }
          ,G["prototype"]['uu']=function(O,C){
            var xo=tO;
            if(!C||!C["length"]||C["length"]<=0x0)return null;
            for(var Y=C["length"]-0x1;
            Y>=0x0;
            Y--){
              if("MeSID"==="XphGE"){
                this["autoSpinDelay"]=Z;
              }
              else{
                var p=C[Y];
                p['x']=0x0,p['y']=O+p["height"]*p["anchorY"],O+=p["height"];
              }
            }
            return C;
          }
          ,G["prototype"]['Fa']=function(O,C,Y,p){
            var xM=tO;
            var N=O,y=0x0;
            if(p)for(var d=N;
            d<C["length"]&&!((y+=C[d]["height"])>=Y);
            d++);
            else for(d=N;
            d>=0x0&&!((y+=C[d]["height"])>=Y);
            d--);
            return y;
          }
          ,G["prototype"]['Wa']=function(O,C){
            var xs=tO;
            var Y,p,N=C[0x0],y=C[C["length"]-0x1],d=this["view"]["height"];
            if(O>=N["listViewIndex"]&&O<=y["listViewIndex"])Y=this['ru'](y["listViewIndex"]+0x1,d),p=this['hu'](N["listViewIndex"]-0x1,d),Y=this['au'](I(y),Y),(p=this['uu'](f(N),p))&&(C=p["concat"](C)),Y&&(C=C["concat"](Y));
            else{
              var x=O;
              Y=this['ru'](x,d),x=O;
              var q=void 0x0;
              q=(p=this['hu'](x-0x1,d))&&Y?p["concat"](Y):p||Y,O>y["listViewIndex"]?(q=this['au'](I(y),q),C=C["concat"](q)):(q=this['uu'](f(N),q))&&(C=q["concat"](C));
            }
            return C;
          }
          ,G["prototype"]['lu']=function(){
            var xw=tO;
            var O=this['_a'];
            return!(O["length"]>0x0)||O[O["length"]-0x1]["listViewIndex"]===this['Sa']-0x1;
          }
          ,G["prototype"]['ka']=function(O,C){
            var xQ=tO;
            if("dAvIB"==="dAvIB"){
              if(!C||!C["length"]||C["length"]<=0x0)return null;
              for(var Y=null,p=0x0;
              p<C["length"];
              ){
                var N=C[p];
                if(N["listViewIndex"]===O){
                  Y=N;
                  break;
                }
                p++;
              }
              return Y;
            }
            else{
              X["loadFunc"](function(y){
                y({
                  'config':w,'result':y}
                );
              }
              ,function(y){
                Y(y);
              }
              );
            }
          }
          ,G["prototype"]['ja']=function(){
            var xS=tO;
            this['Ya'](),this['pi']["didReloadData"]&&this['pi']["didReloadData"](this);
          }
          ,G["prototype"]['Ka']=function(O,C,Y,p,N){
            var xf=tO;
            var y=this,x=this['za'];
            this['Ja']=!0x0;
            for(var q,W=this['_a'],F=x?x["layoutDuration"]():0.5,b=x?x["layoutDelay"](Y):0x0,J=function(z){
              var xn=xf;
              var B=W[z],j=B['y'],k=C-B["height"]*B["anchorY"];
              C=k-B["height"]*B["anchorY"],z===W["length"]-0x1&&(q=Math["abs"](k)+B["height"]*B["anchorY"]),j!==k&&p?B["runAction"](cc["sequence"](cc["delayTime"](b),cc["moveTo"](F,cc['v2'](B['x'],k)),cc["callFunc"](function(){
                var xI=xn;
                B['y']=k,z===W["length"]-0x1&&(y['du'](q),N&&N(),x&&x["animationEnd"]());
              }
              ))):(B['y']=k,z===W["length"]-0x1&&(E['du'](q),N&&N(),x&&x["animationEnd"]()));
            }
            ,E=this,U=O;
            U<W["length"];
            U++)J(U);
            O>=W["length"]&&(N&&N(),x&&x["animationEnd"]());
          }
          ,G["prototype"]['du']=function(O){
            var xR=tO;
            var C=O+this["content"]["originY"]-this["content"]['y']-this["view"]["height"];
            C<0x0&&(this["content"]["oldY"]+=C,this["content"]['y']+=C);
          }
          ,G["prototype"]['qa']=function(O,C){
            var xZ=tO;
            for(var Y=this['_a'],p=O;
            p<Y["length"];
            p++)Y[p]["listViewIndex"]=C,C+=0x1;
          }
          ,G["prototype"]['Oa']=function(){
            var xH=tO;
            if("BxLhR"==="BxLhR"){
              var O=this["content"],C=O['y']-O["oldY"];
              if(O["oldY"]=O['y'],!this['ya']){
                if(C>0x0){
                  for(;
                  this['Ga']();
                  )this['Ta']();
                  for(;
                  this['Na']();
                  )this['Ea']();
                }
                else if(C<0x0){
                  if("FkHeg"!=="imjoD"){
                    for(;
                    this['La']();
                    )this['Pa']();
                    for(;
                    this['Ra']();
                    )this['Da']();
                  }
                  else{
                    var Y=this,p=this["generalControllers"];
                    A["initializeSettingMenu"]({
                      'dataSource':w["gameDataSource"],'settingMenuHelper':M["settingMenuHelper"],'settingController':p["settingController"],'settingWalletPanelController':p["settingMenuFooterController"],'spinButtonController':p["spinButtonController"],'settingMenuChangedHandling':function(N){
                        var xG=xH;
                        var y=Y["generalControllers"]["sureWinController"];
                        if(N)p["spinButtonController"]["hide"](),y&&y["hide"](!0x0);
                        else{
                          var d=p["gameDataSource"]["systemModel"]["featureBuy"];
                          d&&d["isSupported"]?y["show"]():y["hide"](),p["spinButtonController"]["show"]();
                        }
                      }
                      ,'callback':w}
                    );
                  }
                }
                this['tu']();
              }
            }
            else{
              H&&V();
            }
          }
          ,G["prototype"]['Aa']=function(){
            this['vu']=!0x0;
          }
          ,G["prototype"]['wa']=function(){
            this['_u']=!0x0;
          }
          ,G["prototype"]['Ba']=function(){
            this['Xa']&&this['Xa']();
          }
          ,G["prototype"]['Ha']=function(){
            var O=this['$i']();
            this['$a']&&this['$a'](O['y']);
          }
          ,G["prototype"]['yi']=function(){
            var xO=tO;
            this["viewDidLayoutSubviews"]();
          }
          ,G["prototype"]["stopAutoScroll"]=function(){
            var xC=tO;
            if(this['ya']){
              this['eu']=this['_c']-this['pc'];
              var O=Math["min"](0x1,this['pc']/this['_c']);
              this['fc']&&(Y=O,O=(Y-=0x1)*Y*Y*Y*Y+0x1),this['nu']=(C=0x1-O,this['vc']["mul"](C));
            }
            var C,Y;
            R["prototype"]["stopAutoScroll"]["call"](this);
          }
          ,G["prototype"]['ss']=function(){
            var xy=tO;
            var O=this;
            if(this['vu']&&this['Qa']){
              var C=this['$i']();
              this['Qa'](function(){
                var xY=m;
                if("mqTFw"==="zMfeu"){
                  this['xc']||this["onReelReachBottomCallback"]&&this["onReelReachBottomCallback"](H,this["getSlotItemByReels"](V));
                }
                else{
                  O['vu']=!0x1,O['Dc'](cc['v2'](0x0,0x0));
                }
              }
              ,C);
            }
            else this['_u']&&this['Za']&&this['lu']()?this['Za'](function(Y){
              var xp=m;
              O['_u']=!0x1;
              var p=O['Sa']=O['pi']["getCount"](O);
              O["content"]["height"]=O['ga']*p;
              var N=O['_a'];
              if(N&&N["length"]&&N["length"]>0x0){
                if("ZCQhE"==="RsKMu"){
                  for(var d=0x0,x=function(){
                    var xN=xp;
                    d===d["length"]-0x1?x&&q():d++;
                  }
                  ,q=0x0;
                  q<x["length"];
                  q++)w[q]["moveAndScaleMultiplier"](x);
                }
                else{
                  var y=N[N["length"]-0x1]["listViewIndex"];
                  for(O["content"]["off"]("position-changed",O['Oa'],O);
                  y<p&&O['Ga']();
                  )O['Ta'](),y+=0x1;
                  O['Ya'](),O["content"]['on']("position-changed",O['Oa'],O);
                }
              }
              Y&&O['ss']();
            }
            ):(this['vu']=!0x1,this['_u']=!0x1,R["prototype"]['ss']["call"](this));
          }
          ,G["prototype"]['xi']=function(O){
            var xd=tO;
            if("IoZuu"!=="pJdwu"){
              this['Ja']||R["prototype"]['xi']["call"](this,O);
            }
            else{
              this["node"]["active"]=!Z;
            }
          }
          ,__decorate([Q(cc["Node"])],G["prototype"],"view",void 0x0),__decorate([Q(cc["Widget"])],G["prototype"],"contentWidget",void 0x0),__decorate([w],G);
        }
      }
      (cc["ScrollView"]);
      V["default"]=S,cc["_RF"]["pop"]();
    }
    else{
      if(!this['ti'])throw K("BetModifierButton :: showSettingToast is undefined. Please set it using setShowSettingToastCallback");
      return this['ti'];
    }
  }
  function f(R){
    var xt=tG;
    return R['y']-R["height"]*R["anchorY"]+R["height"];
  }
  function I(R){
    var xx=tG;
    return R['y']-R["height"]*R["anchorY"];
  }

window.__FD_MODULES["ListView"]=module.exports;
}).call(this);
