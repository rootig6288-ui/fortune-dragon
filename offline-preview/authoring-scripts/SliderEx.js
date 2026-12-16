// Restored from the original Cocos module factory: SliderEx
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var at=lf;
  if(!cc["_RF"]["push"](l,"dbb33H+Xs1Dw7xtUJLC1l6D","SliderEx")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=cc["_decorator"],M=A["ccclass"],w=A["property"],Q=function(S){
      var ax=at;
      if("oYHgi"!=="oBxKY"){
        function f(){
          var aq=ax;
          var I=null!==S&&S["apply"](this,arguments)||this;
          return I["content"]=void 0x0,I["contentHeight"]=0x0,I;
        }
        return __extends(f,S),f["prototype"]["onEnable"]=function(){
          var aW=ax;
          if("KpiUm"!=="wxvJG"){
            this["node"]['on'](cc["Node"]["EventType"]["TOUCH_START"],this['Gi'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_MOVE"],this['Lt'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_END"],this['Ei'],this),this["node"]['on'](cc["Node"]["EventType"]["TOUCH_CANCEL"],this['Ri'],this),this["handle"]&&this["handle"]["isValid"]&&(this["handle"]["node"]['on'](cc["Node"]["EventType"]["TOUCH_START"],this['Zm'],this),this["handle"]["node"]['on'](cc["Node"]["EventType"]["TOUCH_MOVE"],this['Lt'],this),this["handle"]["node"]['on'](cc["Node"]["EventType"]["TOUCH_END"],this['Ei'],this)),this['Xm']();
          }
          else{
            return++K;
          }
        }
        ,f["prototype"]["onDisable"]=function(){
          var ah=ax;
          this["node"]["off"](cc["Node"]["EventType"]["TOUCH_START"],this['Gi'],this),this["node"]["off"](cc["Node"]["EventType"]["TOUCH_MOVE"],this['Lt'],this),this["node"]["off"](cc["Node"]["EventType"]["TOUCH_END"],this['Ei'],this),this["node"]["off"](cc["Node"]["EventType"]["TOUCH_CANCEL"],this['Ri'],this),this["handle"]&&this["handle"]["isValid"]&&(this["handle"]["node"]["off"](cc["Node"]["EventType"]["TOUCH_START"],this['Zm'],this),this["handle"]["node"]["off"](cc["Node"]["EventType"]["TOUCH_MOVE"],this['Lt'],this),this["handle"]["node"]["off"](cc["Node"]["EventType"]["TOUCH_END"],this['Ei'],this)),this['$m']();
        }
        ,f["prototype"]['tS']=function(I){
          this['iS'](I),this['Ec'](),this['sS']();
        }
        ,f["prototype"]['Yi']=function(I){
          var aF=ax;
          var R=-cc["view"]["_scaleY"],Z=cc['v2'](0x0,I["getScrollY"]()*R),H=this["node"]["convertToWorldSpace"](this["handle"]["node"]["position"])['x'],G=H+Z['y']/0xa;
          this["progress"]=cc["misc"]["clamp01"](this["progress"]+(G-H)/this["node"]["width"]),this['eS'](),this['Ec'](),this['sS']();
        }
        ,f["prototype"]['Xm']=function(){
          var ab=ax;
          this["content"]&&this["content"]["parent"]['on'](cc["Node"]["EventType"]["MOUSE_WHEEL"],this['Yi'],this,!0x0);
        }
        ,f["prototype"]['$m']=function(){
          var aJ=ax;
          this["content"]&&this["content"]["parent"]["off"](cc["Node"]["EventType"]["MOUSE_WHEEL"],this['Yi'],this,!0x0);
        }
        ,f["prototype"]['Ec']=function(){
          var ac=ax;
          if("zuRdZ"==="zuRdZ"){
            this["content"]&&(this["content"]['y']=this["progress"]*(this["content"]["height"]-cc["view"]["getVisibleSize"]()["height"]));
          }
          else{
            var H=this["callbacks"],G=this["scrollers"],O=this["slotViews"],C=G[O],Y=H["getScroller"](M,O[V],w,Q,C);
            G[S]=Y,C&&(C["isEnded"]||C["end"](),H["releaseScroller"]&&H["releaseScroller"](0x0,C)),Y&&(Y["reset"](),this["isEnded"]=!0x1);
          }
        }
        ,__decorate([w(cc["Node"])],f["prototype"],"content",void 0x0),__decorate([M],f);
      }
      else{
        return V*X*A;
      }
    }
    (cc["Slider"]);
    V["default"]=Q,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SliderEx"]=module.exports;
}).call(this);
