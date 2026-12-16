// Restored from the original Cocos module factory: SettingSlider
(function(){
var v=require;
var K=module;
var l=exports;

  'use strict';
  var rb=lf;
  if(!cc["_RF"]["push"](K,"357638pYQ9Eibsf8KFNqaZK","SettingSlider")){
    if("ASWNA"==="ASWNA"){
      l["__esModule"]=!0x0,l["default"]=void 0x0;
      var V=cc["Class"]({
        'extends':cc["Component"],'properties':{
          'settingSliderNum':cc["Prefab"],'numInterval':0xa,'maxUnit':0xa,'minNum':0x0,'content':cc["Node"],'alwaysShow':!0x1,'isPositive':!0x1,'showValue':!0x1}
        ,'setValueColor':function(X,A){
          this['Cm']=X,this['Mm']=A;
        }
        ,'init':function(){
          var rJ=rb;
          for(var X=this,A=this['ym']=[],M=this["numInterval"],w=this["minNum"],Q=this["maxUnit"],S=this["content"],f=0x0;
          f<=Q;
          f++){
            var I=cc["instantiate"](this["settingSliderNum"]),R=A[f]=I["getComponent"]("SettingSliderNum");
            R["setColor"](this['Cm'],this['Mm']),R["num"]=w+f*M,I['x']=0x26d+0xd2*f,0x0==f?R["isMin"]=!0x0:R["setDisplayValue"](this["showValue"],R["num"]),I["parent"]=S;
          }
          var Z=-0x26d-0xd2*Q,H=this["node"];
          if(H['on'](cc["Node"]["EventType"]["TOUCH_START"],function(O){
            var rc=rJ;
            H["active"]&&(O["stopPropagation"](),X['Om']=O["getLocation"]()['x'],X['Am']=S['x']);
          }
          ),H['on'](cc["Node"]["EventType"]["TOUCH_MOVE"],function(O){
            var re=rJ;
            if("DQwXY"==="CFeZF"){
              var d=null!==G&&V["apply"](this,arguments)||this;
              return d['Og']=[],d['Ag']=!0x1,d['wg']=!0x1,d['Bg']=!0x1,d['Hg']=!0x1,d;
            }
            else{
              if(H["active"]){
                O["stopPropagation"]();
                var C=O["getLocation"]()['x']-X['Om'],Y=X['Am']+C;
                if(Y<Z)S['x']=Z,X["setLight"](Q);
                else if(Y>-0x26d)S['x']=-0x26d,X["setLight"](0x0);
                else{
                  var p=Math["round"](C/0x69),N=0x69*p,y=X['Am']+N;
                  S['x']=y,X["setLight"](-((0x26d+X['Am'])/0x69+p)/0x2);
                }
              }
            }
          }
          ),H['on'](cc["Node"]["EventType"]["TOUCH_CANCEL"],function(O){
            var rE=rJ;
            if("JyVMO"!=="JyVMO"){
              this["domainKey"],this["colorKey"];
              var p=w["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["colorKey"]+(".normal")),N=Q["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["colorKey"]+(".pressed")),y=S["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["colorKey"]+(".hover")),d=f["uiAppearanceHelper"]['v'](this["domainKey"]+'.'+this["colorKey"]+(".disabled"));
              p&&(Q["node"]["opacity"]=p["getA"](),I["normalColor"]=p,R["pressedColor"]=N,Z["hoverColor"]=y,H["disabledColor"]=d);
            }
            else{
              H["active"]&&(O["stopPropagation"](),X["saveValue"]&&X["saveValue"](X['wm']));
            }
          }
          ),H['on'](cc["Node"]["EventType"]["TOUCH_END"],function(O){
            var rU=rJ;
            H["active"]&&(O["stopPropagation"](),X["saveValue"]&&X["saveValue"](X['wm']));
          }
          ),this["alwaysShow"]){
            var G=this['wm']||0x0;
            this["setDefaultFirstSliderNum"](G);
          }
          else H["active"]=!0x1;
        }
        ,'setLight':function(X,A){
          var rz=rb;
          if(void 0x0===A&&(A=!0x1),this['wm'],!A&&this['wm'],X%0x1==0x0){
            var o=this['ym'][X];
            if(o==this['Bm'])return void(this["saveValue"]&&this["saveValue"](this['wm']));
            o["setLight"](!0x0),this['Bm']&&this['Bm']["setLight"](!0x1),this['Bm']=o;
          }
          else this['Bm']&&(this['Bm']["setLight"](!0x1),this['Bm']=null);
          this["saveValue"]&&this["saveValue"](this['wm']);
        }
        ,'setDefaultFirstSliderNum':function(X){
          var rB=rb;
          if("Vrkfo"==="Vrkfo"){
            var A=(X-this["minNum"])/0x5,o=-0x26d-0x69*A;
            this["content"]['x']=o,this["setLight"](A/0x2,!0x0);
          }
          else{
            var M,w=(M=w["getLocation"](),Q["getStartLocation"](),M["mag"]());
            if(S(w)>0x7&&!this['ki']&&f["target"]!==this["node"]){
              var Q=new cc["Event"]["EventTouch"](G["getTouches"](),O["bubbles"]);
              Q["type"]=cc["Node"]["EventType"]["TOUCH_CANCEL"],Q["touch"]=C["touch"],Q["simulate"]=!0x0,Y["target"]["dispatchEvent"](Q),this['ki']=!0x0;
            }
            this['ji'](H);
          }
        }
        ,'setValue':function(X){
          this['wm']=X;
        }
        ,'getValue':function(){
          return this['wm'];
        }
        ,'updateSlider':function(){
          var rj=rb;
          this["setDefaultFirstSliderNum"](this['wm']);
        }
        ,'testSetSliderNum':function(){
          var rk=rb;
          this["setDefaultFirstSliderNum"](0x5*Math["floor"](0x15*Math["random"]()));
        }
      }
      );
      l["default"]=V,K["exports"]=l["default"],cc["_RF"]["pop"]();
    }
    else{
      this['In']=l,this["swButtonHitbox"]["interactable"]=V;
    }
  }

window.__FD_MODULES["SettingSlider"]=module.exports;
}).call(this);
