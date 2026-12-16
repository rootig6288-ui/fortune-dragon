// Restored from the original Cocos module factory: WildEffectController
(function(){
var K=require;
var V=module;
var X=exports;

  'use strict';
  var v9r=lf;
  if(!cc["_RF"]["push"](V,"4312fAdmvtMi5b+fhmZZwgd","WildEffectController")){
    if("aHbfD"!=="DYPsF"){
      var A={
      }
      ;
      A["value"]=!0x0;
      Object["defineProperty"](X,"__esModule",A);
      var M=require("./Utils"),w=require("./GUtils"),Q=require("./WildItemController"),S=require("./SlotTintController"),f=require("./SlotProperties"),I=cc["_decorator"],R=I["ccclass"],Z=I["property"],H=function(G){
        var v9P=v9r;
        function O(){
          var v9a=m;
          var C=null!==G&&G["apply"](this,arguments)||this;
          return C["INIT_POOL_SIZE"]=0x9,C["wildForegroundMask"]=void 0x0,C["wildBackgroundMask"]=void 0x0,C["wildSymbolPrefab"]=void 0x0,C['MM']=void 0x0,C['GM']=[],C['TM']=[],C['OM']=void 0x0,C['NM']=void 0x0,C;
        }
        return __extends(O,G),O["prototype"]["init"]=function(){
          var v9i=v9P;
          if("CTQRS"!=="CTQRS"){
            K();
          }
          else{
            this['NM']=new cc["NodePool"](Q["default"]),this['wM'](this["INIT_POOL_SIZE"]),this["cleanWildItemList"](),this["wildForegroundMask"]["node"]['y']=S["OFFSET_Y_POS"],this["wildForegroundMask"]["node"]["width"]=f["SLOT_ITEM_SIZE"]["width"]*f["SLOT_SIZE"]["column"]+S["OFFSET_X"],this["wildForegroundMask"]["node"]["height"]=f["SLOT_ITEM_SIZE"]["height"]*f["SLOT_SIZE"]["row"]+S["EXTENDED_HEIGHT"],this["wildForegroundMask"]["enabled"]=!0x1,this["wildBackgroundMask"]["node"]['y']=S["OFFSET_Y_POS"],this["wildBackgroundMask"]["node"]["width"]=f["SLOT_ITEM_SIZE"]["width"]*f["SLOT_SIZE"]["column"]+S["OFFSET_X"],this["wildBackgroundMask"]["node"]["height"]=f["SLOT_ITEM_SIZE"]["height"]*f["SLOT_SIZE"]["row"]+S["EXTENDED_HEIGHT"],this["wildBackgroundMask"]["enabled"]=!0x1;
          }
        }
        ,O["prototype"]["extraInit"]=function(C){
          var v9L=v9P;
          this["wildForegroundMask"]["node"]["removeFromParent"](!0x1),C["addChild"](this["wildForegroundMask"]["node"]);
        }
        ,O["prototype"]["setDiscoBall"]=function(C){
          this['MM']=C;
        }
        ,O["prototype"]["cleanWildItemList"]=function(C){
          var vv0=v9P;
          if(void 0x0===C&&(C=!0x1),C)for(var Y=0x0;
          Y<this['GM']["length"];
          Y++)this["enqueueWildItem"](this['GM'][Y]);
          this['GM']=[],this['TM']=[],this['OM']=0x0;
        }
        ,O["prototype"]["enableMask"]=function(){
          var vv1=v9P;
          this["wildBackgroundMask"]["enabled"]=!0x0,this["wildForegroundMask"]["enabled"]=!0x0;
        }
        ,O["prototype"]["disableMask"]=function(){
          var vv2=v9P;
          if("WWWep"!=="WWWep"){
            var C=H['x'],Y=G['y'],p=O,N=-C;
            this['na'](C+p*Y,Y+N*p,0x1),this['na'](C-p*N,Y-N*y,-0x1);
            for(var y=0x0;
            y<d;
            y++){
              var d=y/(M-0x1)*E,x=U(d)*z,q=B(d)*j;
              this['na'](C,Y,0x0),this['na'](C-p*x+k*q,Y-N*x+g*q,0x1);
            }
          }
          else{
            this["wildBackgroundMask"]["enabled"]=!0x1,this["wildForegroundMask"]["enabled"]=!0x1;
          }
        }
        ,O["prototype"]["spawnWildItem"]=function(C,Y,p){
          var vv3=v9P;
          var N=this;
          0x0!==C["length"]&&(this["disableMask"](),C["forEach"](function(y,d){
            var vv4=vv3;
            if(!N['TM']["includes"](y)){
              var x=N['BM']();
              N["wildForegroundMask"]["node"]["addChild"](x["node"]),N['GM']["push"](x),N['TM']["push"](y),x["setup"](y,!0x1),x["spawnWild"]();
              var q=w["getSymbolPosition"](y);
              x["node"]["setPosition"](q),Y[d]["hideSymbol"]();
            }
          }
          ),p&&p());
        }
        ,O["prototype"]["playWildCollect"]=function(C,Y,p){
          var vv5=v9P;
          var N=this,y=this['GM'][this['OM']];
          this['OM']++,M["sequenceCallback"](function(d){
            var vv6=vv5;
            if("LiwjS"!=="LiwjS"){
              this['zd'][this['Fd']]["setUnselect"](),this['Fd']=H,this["delegate"]&&this["delegate"]["changePage"]&&this["delegate"]["changePage"](V);
            }
            else{
              y["playWildCollect"](N['MM']["convertToWorldSpaceAR"](cc["Vec3"]["ZERO"]),function(){
                d&&d();
              }
              );
            }
          }
          ,function(d){
            var vv7=vv5;
            if("CsUbk"!=="CsUbk"){
              this["titleLabel"]["fontSize"]=K;
            }
            else{
              Y&&Y(),C&&C(),d&&d();
            }
          }
          )(function(){
            var vv8=vv5;
            if("tpVxz"==="YUCVo"){
              if(!this["wildSymbolPrefab"])throw H("Missing wildSymbolPrefab, please make sure it is passed in properly before init");
              for(var d=0x0;
              d<V;
              d++){
                var x=cc["instantiate"](this["wildSymbolPrefab"]);
                this['AM']["put"](x);
              }
            }
            else{
              p&&p();
            }
          }
          );
        }
        ,O["prototype"]["spinOutWildItem"]=function(C){
          var vv9=v9P;
          var Y=this;
          this['GM']["forEach"](function(p,N){
            var vvv=vv9;
            if("FhSnI"!=="xjjyI"){
              var y=C[N];
              if(y&&!p["enqueueWithPaySelect"]){
                var d=function(){
                  var vvK=vvv;
                  if("ZNfbt"!=="SOAgz"){
                    var x=cc['v2'](0x0,0x0),q=y["node"]["convertToWorldSpaceAR"](x),W=Y["node"]["convertToNodeSpaceAR"](q);
                    p["node"]["setPosition"](W);
                  }
                  else{
                    var E=L["jurisdictionModel"],U=U["minimumSpinningTime"],z=I["regularSpinningTime"],B=R["minimumTurboSpinningTime"],j=Z["regularTurboSpinningTime"],k=H,g=E["singlePlayMinDuration"],T=U,P=z,L=void 0x0!==B?B:U,v0=void 0x0!==j?j:z;
                    g>0x0&&(T=G["minimumSpinningTimeOffset"]||0x0,P=O["regularSpinningTimeOffset"]||0x0,L=C["minimumTurboSpinningTimeOffset"]||0x0,v0=Y["regularTurboSpinningTimeOffset"]||0x0),k["minimumSpinningTime"]=g+T,k["regularSpinningTime"]=g+P,k["minimumTurboSpinningTime"]=g+L,k["regularTurboSpinningTime"]=g+v0,k["turboSpinFeature"]=E["turboSpinEnable"],k["fastStopFeature"]=E["turboSpinEnable"],p["featureConfig"]=N["freeze"](k);
                  }
                }
                ;
                d(),y["offPositionChangedEvent"](),y["onPositionChangedEvent"](d),y["setEnqueueWildItemCallback"]=function(){
                  var vvD=vvv;
                  Y['HM'](p),y&&y["offPositionChangedEvent"]();
                }
                ;
              }
              p["tintWildItem"](!0x0,!0x1),p["playWildExit"]();
            }
            else{
              this['xr']=K;
            }
          }
          );
        }
        ,O["prototype"]["setWildItemInPaySelect"]=function(C,Y){
          var vvm=v9P;
          var p=this,N=[],y=[];
          C["forEach"](function(d){
            var vvl=vvm;
            if("CdAIR"==="xnevv"){
              V=this["getFocusPoint"](),this["requestSnap"]=!0x1;
              var x=this['No']();
              this["currentTarget"]=x,this["currentIndex"]=this["outerCellsMatrix"][x][0x0]?this["outerCellsMatrix"][x][0x0]["zIndex"]:null,0x1===X["type"]?this["target"]=this['wo'](x)-this["outerCellsMatrix"][x]["width"]-A["width"]+this["outerCellsMatrix"][x][0x0]["width"]/0x2:this["target"]=this['wo'](x)-this["outerCellsMatrix"][x]["width"]-this["layoutSetting"]["spacingLeft"];
              var q=this["content"]["width"]-this["viewSize"]["width"];
              q<0x0&&(q=0x0),this["target"]<=0x0?this["target"]=0x0:this["target"]>=q&&(this["target"]=q);
            }
            else{
              p['TM']["includes"](d)&&N["push"](d);
            }
          }
          ),y=this['TM']["filter"](function(d){
            var vvV=vvm;
            return!N["includes"](d);
          }
          ),N["forEach"](function(d){
            var vvX=vvm;
            for(var x=0x0;
            x<p['GM']["length"];
            x++)if(p['GM'][x]["positionIndex"]===d){
              var q=p['GM'][x];
              q["playWildWin"](),q["tintWildItem"](!0x0,!0x0),q["isAtBackground"]&&(q["setIsAtBackground"]=!0x1,q["node"]["removeFromParent"](!0x1),p["wildForegroundMask"]["node"]["addChild"](q["node"]));
            }
          }
          ),Y?y["forEach"](function(d){
            var vvA=vvm;
            if("NpLOn"!=="NpLOn"){
              if(void 0x0!==f)switch(typeof y){
                case "number":return this['o'](void 0x0,y);
                case "function":return this['o'](d,x);
                default:return "number"==typeof q&&(W=I,F=void 0x0),this['h'](b,J,S);
              }
              else for(var W in this['t'])this['t'][W]["length"]=0x0;
            }
            else{
              for(var x=0x0;
              x<p['GM']["length"];
              x++)if(p['GM'][x]["positionIndex"]===d){
                var q=p['GM'][x];
                q["playWildIdle"](),q["tintWildItem"](!0x1),q["isAtBackground"]||(q["setIsAtBackground"]=!0x0,q["node"]["removeFromParent"](!0x1),p["wildBackgroundMask"]["node"]["addChild"](q["node"]));
              }
            }
          }
          ):y["forEach"](function(d){
            var vvo=vvm;
            for(var x=0x0;
            x<p['GM']["length"];
            x++)if(p['GM'][x]["positionIndex"]===d){
              if("oHdus"==="oHdus"){
                var q=p['GM'][x];
                q["playWildIdle"](),q["tintWildItem"](!0x1,!0x1),q["isAtBackground"]||(q["setIsAtBackground"]=!0x0,q["node"]["removeFromParent"](!0x1),p["wildBackgroundMask"]["node"]["addChild"](q["node"]));
              }
              else{
                var W=this["tintColor"];
                this["icon"]["node"]["color"]=W,this["titleLabel"]["node"]["color"]=W,this["icon"]["spriteFrame"]=this['fC'],this['dC']=!0x1;
              }
            }
          }
          );
        }
        ,O["prototype"]["enqueueWildItem"]=function(C){
          this['HM'](C);
        }
        ,O["prototype"]["getWildItem"]=function(C){
          var vvM=v9P;
          if(this['TM']["includes"](C))for(var Y=0x0;
          Y<this['GM']["length"];
          Y++)if(this['GM'][Y]["positionIndex"]===C)return this['GM'][Y];
        }
        ,O["prototype"]['wM']=function(C){
          var vvs=v9P;
          if(!this["wildSymbolPrefab"])throw Error("Missing wildSymbolPrefab, please make sure it is passed in properly before init");
          for(var Y=0x0;
          Y<C;
          Y++){
            if("RPcXB"!=="nlvmq"){
              var p=cc["instantiate"](this["wildSymbolPrefab"]);
              this['NM']["put"](p);
            }
            else{
              return A<this["defaultVelocityStallDuration"]?Q:M+p["pow"](0x2,w-this["defaultVelocityStallDuration"]);
            }
          }
        }
        ,O["prototype"]['BM']=function(){
          var vvw=v9P;
          return this['NM']["size"]()>0x0?this['NM']["get"]()["getComponent"]("WildItemController"):cc["instantiate"](this["wildSymbolPrefab"])["getComponent"]("WildItemController");
        }
        ,O["prototype"]['HM']=function(C){
          var vvQ=v9P;
          if("BSdEZ"!=="BTDDP"){
            this['NM']["put"](C["node"]);
          }
          else{
            void 0x0===V&&(X=!0x0),this["navigationBar"]["node"]["active"]=!0x1,A&&this['af']();
          }
        }
        ,__decorate([Z(cc["Mask"])],O["prototype"],"wildForegroundMask",void 0x0),__decorate([Z(cc["Mask"])],O["prototype"],"wildBackgroundMask",void 0x0),__decorate([Z(cc["Prefab"])],O["prototype"],"wildSymbolPrefab",void 0x0),__decorate([R],O);
      }
      (cc["Component"]);
      X["default"]=H,cc["_RF"]["pop"]();
    }
    else{
      K["destroy"]();
    }
  }

window.__FD_MODULES["WildEffectController"]=module.exports;
}).call(this);
