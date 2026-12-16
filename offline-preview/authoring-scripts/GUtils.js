// Restored from the original Cocos module factory: GUtils
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var Ge=lf;
  if(!cc["_RF"]["push"](l,"77dfbqzdtNPn4G5hGzfvGO/","GUtils")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X),V["asyncSpawnCallback"]=V["getPositionIndex"]=V["getSymbolPosition"]=V["getIndexOnOrBeforeColumn"]=V["getRowFromIndex"]=V["getColumnFromIndex"]=V["getSymbolZOrder"]=V["getWinAmountBeforeMultiplier"]=V["getCostPerSpin"]=V["isObjectEmpty"]=V["generateBezierAction"]=V["customEaseBackOut"]=void 0x0;
    var A=require("./Utils"),M=require("./SlotProperties"),w=require("./SettingMenuHelper");
    V["customEaseBackOut"]=function(Q){
      var S={
        'easing':function(f){
          var GE=m;
          if("twrCG"==="twrCG"){
            return(f-=0x1)*f*((Q+0x1)*f+Q)+0x1;
          }
          else{
            if(this['PC']===p["overflow"]&&0x1===this['DC']["length"]){
              var I=this['NC']["getDistance"]()/r;
              this['NC']=(a=P,f=this['UC'][0x0],L=v0-v1-(v2=I*v3),{
                'evaluate':function(vm){
                  var GU=GE;
                  return I+v9*vm+vv*vK["pow"](0x2,0x14*(vm-0x1));
                }
              }
              );
            }
            else this['NC']=U(z,this['UC'][0x0]);
            B+=j*(0.2*k["random"]()-0.1),g=this['NC']["evaluate"](T/u);
          }
        }
        ,'reverse':function(){
          var Gz=m;
          if("phZow"==="pzfcr"){
            return function(v3){
              var GB=Gz;
              A?(E&&U(),z['vd']=B["sequenceCallback"](j["delayCallback"](2.5),k(g))(T['ld']["bind"](u,r,a))):P['vd']=S["sequenceCallback"](L["delayCallback"](2.5),v0(v1))(v3);
            }
            ;
          }
          else{
            return{
              'easing':function(f){
                var Gj=Gz;
                if("aXcmq"!=="aXcmq"){
                  var I=0x1-R["pow"](0x1-M/V,w["bounceFactor"]),R=Q["bounceDistance"]*I;
                  return S["scrollCallback"](this,R-this["previousY"]),void(this["previousY"]=R);
                }
                else{
                  return 0x0===f||0x1===f?f:f*f*((Q+0x1)*f-Q);
                }
              }
              ,'reverse':function(){
                return S;
              }
            }
            ;
          }
        }
      }
      ;
      return S;
    }
    ,V["generateBezierAction"]=function(Q,S,f,I,R,Z){
      var Gk=Ge;
      if("eVkPy"!=="eVkPy"){
        var p=V["get"]("bvframework")["WebSocketHandler"];
        for(var N in p)p["hasOwnProperty"](N)&&(X["exports"][N]=p[N]);
        A["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
      }
      else{
        if(void 0x0===Z&&(Z=!0x1),!(S instanceof cc["Vec2"]&&f instanceof cc["Vec2"]))return cc["moveTo"](Q,f);
        var H=(S['x']+f['x'])*I,G=(S['y']+f['y'])*I,O=-0x1/((f['y']-S['y'])/(f['x']-S['x'])),C=G+R*(Z?G-f['y']:0x64),Y=(C-G)/O+H;
        return cc["bezierTo"](Q,[S,cc['v2'](Y,C),f]);
      }
    }
    ,V["isObjectEmpty"]=function(Q){
      for(var S in Q)return!0x1;
      return!0x0;
    }
    ,V["getCostPerSpin"]=function(Q){
      var Gg=Ge;
      if("jsexG"!=="lxSXg"){
        var S=w["settingMenuHelper"]["betLevelValue"]*w["settingMenuHelper"]["betSizeValue"]*w["settingMenuHelper"]["betLineValue"];
        return Q&&(S*=Q["sureWin"]["betMultiplier"]),A["toDecimalWithExp"](S,0x2);
      }
      else{
        switch(V){
          case w["SLOT_INDEX"]["WILD"]:return 0x2;
          case M["SLOT_INDEX"]["SCATTER"]:return 0x3;
          default:return 0x1;
        }
      }
    }
    ,V["getWinAmountBeforeMultiplier"]=function(Q){
      var GT=Ge;
      var S=Q["transactionModel"],f=S["winLines"],I=S["winValues"];
      if(f&&I){
        for(var R=f["winPositions"],Z=0x0,H=0x0;
        H<R["length"];
        H++)Z+=I["getWinValueByPosition"](parseInt(R[H]));
        return Z;
      }
      return 0x0;
    }
    ,V["getSymbolZOrder"]=function(Q){
      var Gu=Ge;
      switch(Q){
        case M["SLOT_INDEX"]["WILD"]:return 0x2;
        case M["SLOT_INDEX"]["SCATTER"]:return 0x3;
        default:return 0x1;
      }
    }
    ,V["getColumnFromIndex"]=function(Q,S){
      var Gr=Ge;
      return void 0x0===S&&(S=M["SLOT_SIZE"]["row"]),Math["floor"](Q/S);
    }
    ,V["getRowFromIndex"]=function(Q,S){
      var Ga=Ge;
      return void 0x0===S&&(S=M["SLOT_SIZE"]["column"]),Math["floor"](Q%S);
    }
    ,V["getIndexOnOrBeforeColumn"]=function(Q,S){
      var GP=Ge;
      if("llzmF"==="rlldN"){
        var H=f['x']-M*I,G=R['y']-Z*H,O=G,C=-O;
        this['na'](H+O*C,G+C*Y,0x1),this['na'](H-O*p,G-C*N,-0x1);
      }
      else{
        var f=S*M["SLOT_SIZE"]["row"],I=(S+0x1)*M["SLOT_SIZE"]["row"]-0x1,R=[],Z=!0x1;
        return Q?(Q["forEach"](function(H){
          var Gi=GP;
          H<=I&&(R["push"](H),H>=f&&(Z=!0x0));
        }
        ),{
          'hasSelectedIndexInThisColumn':Z,'selectedIndices':R}
        ):{
          'hasSelectedIndexInThisColumn':Z,'selectedIndices':R}
        ;
      }
    }
    ,V["getSymbolPosition"]=function(Q){
      var GL=Ge;
      if("YZNUS"!=="dRJCV"){
        var S=Q%M["SLOT_SIZE"]["row"],f=Math["floor"](Q/M["SLOT_SIZE"]["row"]),I=M["SLOT_ITEM_SIZE"]["height"]-M["SLOT_ITEM_SIZE"]["height"]*S,R=M["xPositionForEachColumn"][f]+M["offsetX"][f];
        return cc['v2'](R,I);
      }
      else{
        V['q'](X["AUDIO_ADAPTER_EVENT"]["SEEK"],A);
      }
    }
    ,V["getPositionIndex"]=function(Q){
      var O0=Ge;
      var S=Math["round"](2.5-Q['y']/M["SLOT_ITEM_SIZE"]["height"]-0.5);
      return Math["round"](Q['x']/M["SLOT_ITEM_SIZE"]["width"]+2.5)*M["SLOT_SIZE"]["row"]+S;
    }
    ,V["asyncSpawnCallback"]=function(Q,S){
      return function(){
        0x0==--Q&&S();
      }
      ;
    }
    ,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GUtils"]=module.exports;
}).call(this);
