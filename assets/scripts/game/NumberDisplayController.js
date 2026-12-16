// Restored from the original Cocos module factory: NumberDisplayController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var cV=lf;
  if(!cc["_RF"]["push"](l,"e13cc9FLShL66GevrFVSv5p","NumberDisplayController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./Utils"),M=require("./NumberDisplayInterface"),w=cc["_decorator"],Q=w["ccclass"],S=w["property"],f=function(I){
      var cA=cV;
      function R(){
        var cX=m;
        if("bVSEL"!=="bVSEL"){
          G["goldDiscoballSpinAnim"]["node"]["opacity"]=0x0,X["goldDiscoballSpinAnim"]["setCurrentTime"](0x0),A["goldDiscoballSpinAnim"]["stop"]();
        }
        else{
          var O=null!==I&&I["apply"](this,arguments)||this;
          return O["numberSpriteAtlas"]=void 0x0,O["numberBlurSpriteAtlas"]=void 0x0,O["numberSprite"]=[],O["numberBlurSprite"]=[],O["kSprite"]=void 0x0,O["srcBlendFactor"]=cc["macro"]["BlendFactor"]["SRC_ALPHA"],O["dstBlendFactor"]=cc["macro"]["BlendFactor"]["ONE_MINUS_SRC_ALPHA"],O["nodeNumberWidth"]=0x8d,O["nodeNumberY"]=0x0,O["nodeNumberScale"]=0x1,O["commaWidth"]=0x32,O["commaY"]=0x0,O["commaScale"]=0x1,O["decimalWidth"]=0x3c,O["decimalY"]=0x0,O["decimalScale"]=0x1,O["decimalNumberWidth"]=0x79,O["decimalNumberY"]=0x1,O["decimalNumberScale"]=0.9,O["multiplySpriteWidth"]=0x32,O["multiplySpriteY"]=0x0,O["multiplySpriteScale"]=0x1,O["layoutSpacingX"]=0x0,O["layoutSpacingY"]=0x0,O["blurScale"]=0x1,O["spriteColor"]="FFFFFF",O["disableFixedWidth"]=!0x1,O["enablePrefixNumber"]=!0x1,O['bd']=!0x1,O['md']=0x0,O['Sd']=!0x1,O['gd']='0',O['yd']=0x0,O['Cd']=0x0,O["attributesForNumberContainer"]=void 0x0,O;
        }
      }
      var Z={
      }
      ;
      Z["tooltip"]='';
      var H={
      }
      ;
      H["tooltip"]='';
      var G={
      }
      ;
      G["tooltip"]='';
      return __extends(R,I),Object["defineProperty"](R["prototype"],"preview",{
        'get':function(){
          return this['Sd'];
        }
        ,'set':function(O){
          var co=cA;
          if("EcxTg"!=="VjWOI"){
            this['Sd']=O,O?(this['md']=this["node"]["width"],this["displayNumber"](this["previewNumber"])):(this["clear"](),this["numberContainer"]["removeComponent"](cc["Layout"]),this["node"]["width"]=this['md'],this['pd']=void 0x0);
          }
          else{
            var C=(Z-this["minNum"])/0x5,Y=-0x26d-0x69*C;
            this["content"]['x']=Y,this["setLight"](C/0x2,!0x0);
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"previewNumber",{
        'get':function(){
          return this['gd'];
        }
        ,'set':function(O){
          var cM=cA;
          this['gd']=O,this["displayNumber"](O);
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"currentNumberBlurSprite",{
        'get':function(){
          var cs=cA;
          if("VDaKt"!=="nDIUv"){
            return this["numberBlurSpriteAtlas"]?this["numberBlurSpriteAtlas"]["getSpriteFrames"]():this["numberBlurSprite"];
          }
          else{
            if(A&&N["length"]&&!(M["length"]<0x1)){
              for(var O=this["controllers"],C=O["filter"](function(y){
                var cw=cs;
                return O["indexOf"](y)<0x0;
              }
              ),Y=C["length"]-0x1;
              Y>=0x0;
              Y--){
                var p=C[Y];
                p["enabled"]=!0x1,this["contentNode"]["removeChild"](p["view"]);
                var N=O["indexOf"](p);
                this["navigationBar"]["removeItemsAtIndex"](N),p["node"]["destroy"]();
              }
              this['cf']=S;
            }
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](R["prototype"],"currentNumberSprite",{
        'get':function(){
          var cQ=cA;
          return this["numberSpriteAtlas"]?this["numberSpriteAtlas"]["getSpriteFrames"]():this["numberSprite"];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),R["prototype"]["onLoad"]=function(){
        var cS=cA;
        this['yd']=this["numberContainer"]["scaleX"],this['Cd']=this["numberContainer"]["scaleY"],this["numberContainer"]['on'](cc["Node"]["EventType"]["SIZE_CHANGED"],this["resizeNumberIfNeeded"],this);
      }
      ,R["prototype"]["getNumberList"]=function(O,C){
        var cf=cA;
        var Y=/(?:\d+)(?:\.\d+)?/gm["exec"](O["toString"]());
        if(Y){
          if("VRdbB"!=="VRdbB"){
            var x=G["get"]("bvframework")["GameMaintenanceModel"];
            for(var q in x)X["exports"][q]=x[q];
            A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
          }
          else{
            var p=parseFloat(Y[0x0]),N=this['Md'](p,C),y="number"==typeof O?N:O["replace"](Y[0x0],N),d=Array["from"](y);
            return this["enablePrefixNumber"]&&d["unshift"]('x'),d;
          }
        }
        return Array["from"](O["toString"]());
      }
      ,R["prototype"]["getSpriteConfig"]=function(O){
        var cn=cA;
        switch(O){
          case',':var C={
          }
          ;
          C["width"]=this["commaWidth"];
          C["scale"]=this["commaScale"];
          C['y']=this["commaY"];
          C["spriteFrame"]=this["currentNumberSprite"][0xa];
          return C;
          case'.':var Y={
          }
          ;
          Y["width"]=this["decimalWidth"];
          Y["scale"]=this["decimalScale"];
          Y['y']=this["decimalY"];
          Y["spriteFrame"]=this["currentNumberSprite"][0xb];
          return Y;
          case'x':var p={
          }
          ;
          p["width"]=this["multiplySpriteWidth"];
          p["scale"]=this["multiplySpriteScale"];
          p['y']=this["multiplySpriteY"];
          p["spriteFrame"]=this["currentNumberSprite"][0xc];
          return p;
          case'k':var N={
          }
          ;
          N["width"]=this["nodeNumberWidth"];
          N["scale"]=this["nodeNumberScale"];
          N['y']=this["nodeNumberY"];
          N["spriteFrame"]=this["kSprite"];
          return N;
          case'\x20':var y={
          }
          ;
          y["width"]=this["commaWidth"];
          y["scale"]=this["commaScale"];
          y['y']=this["commaY"];
          y["spriteFrame"]=void 0x0;
          return y;
          default:return;
        }
      }
      ,R["prototype"]["getNumberSpriteConfig"]=function(O,C,Y){
        var cI=cA;
        if("FRYNv"!=="PegVi"){
          return Y?{
            'scale':C?this["decimalNumberScale"]*this["blurScale"]:this["decimalNumberScale"],'width':this["decimalNumberWidth"],'y':this["decimalNumberY"],'spriteFrame':C?this["currentNumberBlurSprite"][parseInt(O,0xa)]:this["currentNumberSprite"][parseInt(O,0xa)]}
          :{
            'scale':this["nodeNumberScale"],'width':this["nodeNumberWidth"],'y':this["nodeNumberY"],'spriteFrame':C?this["currentNumberBlurSprite"][parseInt(O,0xa)]:this["currentNumberSprite"][parseInt(O,0xa)]}
          ;
        }
        else{
          this['ev']=G,this['lv'](X["SLOT_SIZE"]["column"]*A["SLOT_SIZE"]["row"]);
        }
      }
      ,R["prototype"]["displayNumber"]=function(O,C,Y){
        var cR=cA;
        void 0x0===C&&(C=!0x0),this['Id']();
        var p=this["getNumberList"](O,C);
        p=p["reverse"]();
        var N=!0x1;
        this['Od'](p["length"]);
        for(var y=0x0;
        y<p["length"];
        y++){
          if("HIslU"==="HIslU"){
            var d=this["dequeueNumberContainer"](y),x=d["getChildByName"]("numberSprite")["getComponent"](cc["Sprite"]),q=this["getSpriteConfig"](p[y]);
            if(q)d["width"]=q["width"],d["scaleX"]=d["scaleY"]=q["scale"],x["node"]['y']=q['y'],x["spriteFrame"]=q["spriteFrame"];
            else{
              if("PlFJa"!=="oAKGI"){
                N=!0x1;
                var W=A["getDefaultCurrencyFormat"]()["decimalSeparator"],F=y<p["indexOf"](W);
                F&&-0x1!==p["indexOf"](W)&&(N=!C);
                var b=this["getNumberSpriteConfig"](p[y],N,F&&-0x1!==p["indexOf"](W));
                d["scale"]=b["scale"],d["width"]=b["width"],x["node"]['y']=b['y'],x["spriteFrame"]=b["spriteFrame"];
              }
              else{
                this["formattedReelData"][G][X]=A;
              }
            }
            (this["disableFixedWidth"]||-0x1===d["width"])&&(d["width"]=x["node"]["width"]),this['Ad'](y,p[y],N,d);
          }
          else{
            this['U']=Z,this['If'](void 0x0);
          }
        }
        this['pd']&&this['pd']["updateLayout"](),Y&&Y();
      }
      ,R["prototype"]['Od']=function(O){
        var cZ=cA;
        var C=this["numberContainer"]["children"]["length"];
        if(O<C)for(var Y=C-O;
        0x0!==Y;
        ){
          var p=this["numberContainer"]["children"][0x0];
          p["removeFromParent"](),p["destroy"](),Y--;
        }
      }
      ,R["prototype"]["clear"]=function(){
        var cH=cA;
        for(var O=this["numberContainer"]["children"]["length"]-0x1;
        O>-0x1;
        O--){
          var C=this["numberContainer"]["children"][O];
          C["removeFromParent"](),C["destroy"]();
        }
        this['wd'](),this["numberContainer"]["width"]=0x0;
      }
      ,R["prototype"]['wd']=function(){
        var cG=cA;
        if("SHzsy"!=="zuAnU"){
          this['yd']&&this['Cd']&&(this["numberContainer"]["scaleX"]=this['yd'],this["numberContainer"]["scaleY"]=this['Cd']);
        }
        else{
          H++,G["playSfx"](O["GENERAL_AUDIO"]["luckFly"]),C<Y["length"]?p["playWildCollect"](N["playHittedEffects"]["bind"](y),d["updateMultiplierMaskSize"]["bind"](x),q):W["playWildCollect"](f["playHittedEffects"]["bind"](F),b["updateMultiplierMaskSize"]["bind"](J),Q);
        }
      }
      ,R["prototype"]['Md']=function(O,C){
        var cO=cA;
        var Y=O,p='',N=0x1;
        this["enableShortenNumber"]&&O>0x3e7&&(N=0x3e8,p='k');
        var y=!A["getDefaultCurrencyFormat"]()["hideDecimal"]&&this["enableDecimal"];
        return Y=y?Math["floor"](Y/N):Math["round"](Y/N),this["enableComma"]&&(Y=this["numberWithComma"](Y)),y&&(Y+=this['Bd'](O,C)),Y+p;
      }
      ,R["prototype"]['Bd']=function(O,C){
        var cC=cA;
        var Y,p,N,y=A["getDefaultCurrencyFormat"]()["decimalSeparator"];
        this["enableShortenNumber"]&&O>0x3e7?(Y=Math["round"](O/0x64)/0xa,p=0x2,N=C?'':y+'0'):(Y=O,p=0x3,N=y+'00');
        var d=Y["toString"]();
        if(-0x1!==d["indexOf"]('.'))for(N=y+(N=d["substring"](d["indexOf"]('.')+0x1,d["indexOf"]('.')+p));
        N["length"]!==p;
        )N+='0';
        return N;
      }
      ,R["prototype"]['Ad']=function(O,C,Y,p){
        var cY=cA;
        this["attributesForNumberContainer"]&&this["attributesForNumberContainer"](O,C,Y,p);
      }
      ,R["prototype"]["dequeueNumberContainer"]=function(O){
        var cp=cA;
        if("otUzN"==="otUzN"){
          var C=this["numberContainer"]["children"][O];
          if(!C){
            if("iKScA"!=="iKScA"){
              this['Nr']=!0x1,this['Lr']=!0x1,0x1!==this['Br']["length"]&&(this['Er']=!0x0),0x0===this['Gr']["length"]&&(this['Gr']=this['Br']["slice"]());
              var N=this['Gr'],y=H["floor"](G["random"]()*N["length"]),d=this["label"]["node"];
              d["color"]=this["tipsLabelColor"];
              var x=d["getComponent"](cc["LabelOutline"]);
              x&&(x["color"]=this["tipsLabelOutlineColor"],x["enabled"]=this["enableTipsOutline"]),this["setLabel"](N[y]),this['Gr']["splice"](y,0x1);
            }
            else{
              (C=new cc["Node"]("container"))["width"]=this["nodeNumberWidth"],this["numberContainer"]["addChild"](C);
              var Y=new cc["Node"]("numberSprite");
              Y["addComponent"](cc["Sprite"]);
              var p=Y["getComponent"](cc["Sprite"]);
              p["srcBlendFactor"]=this["srcBlendFactor"],p["dstBlendFactor"]=this["dstBlendFactor"],C["addChild"](Y),Y["color"]=new cc["Color"]()["fromHEX"](this["spriteColor"]);
            }
          }
          return C;
        }
        else{
          Z["stopPropagation"](),this['pC']&&this['pC']();
        }
      }
      ,R["prototype"]["resizeNumberIfNeeded"]=function(){
        var cN=cA;
        var O=this["numberContainer"]["width"],C=this["maxContainerSize"]/O,Y=O*this["numberContainer"]["scaleX"];
        isFinite(C)&&Math["round"](Y)>this["maxContainerSize"]&&(this["numberContainer"]["scale"]=C);
      }
      ,R["prototype"]['Hd']=function(O,C,Y){
        var cy=cA;
        if("IBNtJ"!=="IBNtJ"){
          this["lastContentY"]=this["content"]['y'];
          for(var p=this["layoutSetting"],N=p["spacingX"],y=p["spacingY"],d=p["spacingLeft"]+p["spacingRight"],x=I,q=0x0,W=void 0x0,F=void 0x0,b=void 0x0,J=this['vo'],E=0x0;
          R<J;
          ){
            if(F=(W=this['pi']["getItem"](this,W,this['Si']))["width"]+N,b=W["height"],!(d>0x0))return this['Zo'](),this['Oi'](W),void this["setMasterControl"](!0x1);
            if(this["outerCellsMatrix"][x]||(this["outerCellsMatrix"][x]={
            }
            ,this["outerCellsMatrix"][x][q]=null,this["outerCellsMatrix"][x]["itemCount"]=0x0,this["outerCellsMatrix"][x]["height"]=0x0,this["outerCellsMatrix"][x]["freeWidth"]=this["viewSize"]["width"]-d),this["outerCellsMatrix"][x]["freeWidth"]-F>=0x0)this["outerCellsMatrix"][x]["height"]=F["max"](b,this["outerCellsMatrix"][x]["height"]),this['ic'](W,x,q,b),this["outerCellsMatrix"][x]["freeWidth"]-=F,q+=0x1,this["outerCellsMatrix"][x]["itemCount"]=q,J++,this['Zo']();
            else if(this["outerCellsMatrix"][x]["freeWidth"]+N-F>=0x0)this["outerCellsMatrix"][x]["height"]=N["max"](b,this["outerCellsMatrix"][x]["height"]),this['ic'](W,x,q,A),this["outerCellsMatrix"][x]["freeWidth"]-=F,q+=0x1,this["outerCellsMatrix"][x]["itemCount"]=q,E++,this['Zo']();
            else{
              var U=(k-=E)-(this["outerCellsMatrix"][x]["height"]+y);
              U>0x0?g=U:U+y>0x0?(T=U+y,E=y):q=U,this['Zo'](),this['Oi'](W),x+=0x1,q=0x0;
            }
          }
          this["setMasterControl"](!0x1);
        }
        else{
          this["numberContainer"]["runAction"](cc["sequence"](cc["scaleTo"](0.08,O),cc["scaleTo"](0.05,C),cc["callFunc"](Y,this)));
        }
      }
      ,R["prototype"]['Id']=function(){
        var cd=cA;
        if(!this['pd']){
          var O=this['pd']=this["numberContainer"]["getComponent"](cc["Layout"]);
          O||(O=this['pd']=this["numberContainer"]["addComponent"](cc["Layout"])),O["resizeMode"]=cc["Layout"]["ResizeMode"]["CONTAINER"],O["horizontalDirection"]=cc["Layout"]["HorizontalDirection"]["RIGHT_TO_LEFT"],O["type"]=cc["Layout"]["Type"]["HORIZONTAL"],O["spacingX"]=this["layoutSpacingX"],O["spacingY"]=this["layoutSpacingY"];
        }
      }
      ,R["prototype"]["onDestroy"]=function(){
        var ct=cA;
        this["attributesForNumberContainer"]=void 0x0;
      }
      ,__decorate([S({
        'type':cc["SpriteAtlas"],'tooltip':''}
      )],R["prototype"],"numberSpriteAtlas",void 0x0),__decorate([S({
        'type':cc["SpriteAtlas"],'tooltip':''}
      )],R["prototype"],"numberBlurSpriteAtlas",void 0x0),__decorate([S({
        'type':[cc["SpriteFrame"]],'tooltip':''}
      )],R["prototype"],"numberSprite",void 0x0),__decorate([S({
        'type':[cc["SpriteFrame"]]}
      )],R["prototype"],"numberBlurSprite",void 0x0),__decorate([S({
        'type':cc["SpriteFrame"]}
      )],R["prototype"],"kSprite",void 0x0),__decorate([S({
        'type':cc["macro"]["BlendFactor"],'tooltip':''}
      ),S({
        'type':cc["macro"]["BlendFactor"],'tooltip':''}
      )],R["prototype"],"srcBlendFactor",void 0x0),__decorate([S({
        'type':cc["macro"]["BlendFactor"],'tooltip':''}
      )],R["prototype"],"dstBlendFactor",void 0x0),__decorate([S({
        'type':cc["Integer"],'tooltip':''}
      )],R["prototype"],"nodeNumberWidth",void 0x0),__decorate([S({
        'type':cc["Integer"],'tooltip':''}
      )],R["prototype"],"nodeNumberY",void 0x0),__decorate([S({
        'type':cc["Float"],'tooltip':''}
      )],R["prototype"],"nodeNumberScale",void 0x0),__decorate([S({
        'type':cc["Float"],'tooltip':''}
      )],R["prototype"],"commaWidth",void 0x0),__decorate([S({
        'type':cc["Integer"],'tooltip':''}
      )],R["prototype"],"commaY",void 0x0),__decorate([S({
        'type':cc["Float"],'tooltip':''}
      )],R["prototype"],"commaScale",void 0x0),__decorate([S({
        'type':cc["Integer"],'tooltip':''}
      )],R["prototype"],"decimalWidth",void 0x0),__decorate([S({
        'type':cc["Integer"],'tooltip':''}
      )],R["prototype"],"decimalY",void 0x0),__decorate([S({
        'type':cc["Float"],'tooltip':''}
      )],R["prototype"],"decimalScale",void 0x0),__decorate([S({
        'type':cc["Integer"],'tooltip':''}
      )],R["prototype"],"decimalNumberWidth",void 0x0),__decorate([S({
        'type':cc["Integer"],'tooltip':''}
      )],R["prototype"],"decimalNumberY",void 0x0),__decorate([S({
        'type':cc["Float"],'tooltip':''}
      )],R["prototype"],"decimalNumberScale",void 0x0),__decorate([S({
        'type':cc["Integer"],'tooltip':''}
      )],R["prototype"],"multiplySpriteWidth",void 0x0),__decorate([S({
        'type':cc["Integer"],'tooltip':''}
      )],R["prototype"],"multiplySpriteY",void 0x0),__decorate([S({
        'type':cc["Float"],'tooltip':''}
      )],R["prototype"],"multiplySpriteScale",void 0x0),__decorate([S({
        'type':cc["Float"],'tooltip':''}
      )],R["prototype"],"layoutSpacingX",void 0x0),__decorate([S({
        'type':cc["Float"],'tooltip':''}
      )],R["prototype"],"layoutSpacingY",void 0x0),__decorate([S({
        'type':cc["Float"],'tooltip':''}
      )],R["prototype"],"blurScale",void 0x0),__decorate([S(Z)],R["prototype"],"spriteColor",void 0x0),__decorate([S(H)],R["prototype"],"disableFixedWidth",void 0x0),__decorate([S(G)],R["prototype"],"enablePrefixNumber",void 0x0),__decorate([S],R["prototype"],"preview",null),__decorate([S({
        'type':cc["String"],'visible':function(){
          var cx=cA;
          return this["preview"];
        }
      }
      )],R["prototype"],"previewNumber",null),__decorate([Q],R);
    }
    (M["default"]);
    V["default"]=f,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["NumberDisplayController"]=module.exports;
}).call(this);
