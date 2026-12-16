// Restored from the original Cocos module factory: TabBar
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v6Y=lf;
  if(!cc["_RF"]["push"](l,"b8f7436fYdNnryqvtnVtqIL","TabBar")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=cc["_decorator"],M=A["ccclass"],w=A["property"],Q=function(S){
      var v6p=v6Y;
      if("Pigun"==="Pigun"){
        function f(){
          var v6N=v6p;
          if("zsZID"==="zsZID"){
            var I=null!==S&&S["apply"](this,arguments)||this;
            return I["background"]=void 0x0,I["itemsContainer"]=void 0x0,I["shadow"]=void 0x0,I['Zy']=[],I['bC']=void 0x0,I;
          }
          else{
            if(l)throw V["error"];
          }
        }
        return __extends(f,S),f["prototype"]["onLoad"]=function(){
          var v6y=v6p;
          var I=this["node"]["width"],R=this["node"]["height"];
          this["background"]["node"]["setContentSize"](I,R),this["shadow"]["node"]["width"]=I,this["itemsContainer"]["setContentSize"](I,R);
        }
        ,f["prototype"]["setItems"]=function(I,R){
          var v6d=v6p;
          var Z=I["length"];
          if(Z&&!(Z<0x1)){
            for(var H=0x0;
            H<Z;
            H++){
              if("DYuKb"!=="DYuKb"){
                X["off"](cc["Node"]["EventType"]["TOUCH_START"],this['o_'],this),A["off"](cc["Node"]["EventType"]["TOUCH_END"],this['c_'],this),O["off"](cc["Node"]["EventType"]["TOUCH_MOVE"],this['r_'],this),M["off"](cc["Node"]["EventType"]["TOUCH_CANCEL"],this['h_'],this);
              }
              else{
                var G=I[H];
                G["setupTouchAction"](),G["node"]["parent"]=this["itemsContainer"];
              }
            }
            var O=I[R];
            O["setSelect"](),this['bC']=O,this['Zy']=I;
          }
        }
        ,f["prototype"]["getItems"]=function(){
          return this['Zy'];
        }
        ,f["prototype"]["selectItemAtIndex"]=function(I){
          var v6t=v6p;
          if(!(I>=this['Zy']["length"])){
            if("oDGBn"!=="oDGBn"){
              var H=this;
              if(this['xc'])this['Zf']();
              else{
                var G;
                G=function(C,Y){
                  H['xc']?H['Zf']():(H(C),Y&&Y());
                }
                ;
                var O=this['Xf'](G,this['qf'],this['Le']);
                this['sd']=O;
              }
            }
            else{
              var R=this['bC'];
              R&&R["setUnselected"]();
              var Z=this['Zy'][I];
              Z["setSelect"](),this['bC']=Z;
            }
          }
        }
        ,f["prototype"]["getSelectedItem"]=function(){
          return this['bC'];
        }
        ,f["prototype"]["setTintColor"]=function(I){
          var v6x=v6p;
          for(var R=this['Zy'],Z=0x0;
          Z<R["length"];
          Z++)R[Z]["setTintColor"](I);
        }
        ,f["prototype"]["setSelectedTintColor"]=function(I){
          var v6q=v6p;
          for(var R=this['Zy'],Z=0x0;
          Z<R["length"];
          Z++)R[Z]["setSelectedTintColor"](I);
        }
        ,f["prototype"]["setTitleAttributes"]=function(I){
          var v6W=v6p;
          for(var R=this['Zy'],Z=0x0;
          Z<R["length"];
          Z++)R[Z]["setTitleAttributes"](I);
        }
        ,f["prototype"]["setBackgroundImage"]=function(I,R){
          var v6h=v6p;
          I?this["background"]["spriteFrame"]=I:R&&(this["background"]["node"]["color"]=R);
        }
        ,__decorate([w(cc["Sprite"])],f["prototype"],"background",void 0x0),__decorate([w(cc["Node"])],f["prototype"],"itemsContainer",void 0x0),__decorate([w(cc["Sprite"])],f["prototype"],"shadow",void 0x0),__decorate([M],f);
      }
      else{
        this['Ye'][l]["updateRunTimeConfig"](V);
      }
    }
    (cc["Component"]);
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["TabBar"]=module.exports;
}).call(this);
