// Restored from the original Cocos module factory: BookView
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var Q4=lf;
  if(!cc["_RF"]["push"](V,"46ec0uZUDVPMZDgV9Idp1EN","BookView")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M={
    }
    ;
    M["LEFT"]=0x1;
    M["RIGHT"]=0x2;
    M["NULL"]=0x3;
    var w=require("./ScrollViewEx"),Q=cc["Enum"](M),S=function(Z,H){
      var Q5=Q4;
      if("gOaJX"==="gOaJX"){
        return Z["sub"](H);
      }
      else{
        this["config"]=S?M(X({
        }
        ,w),Q):S;
      }
    }
    ,f=cc["_decorator"],I=f["ccclass"],R=(f["property"],function(Z){
      var Q7=Q4;
      function H(){
        var Q6=m;
        var C=null!==Z&&Z["apply"](this,arguments)||this;
        return C['vi']={
        }
        ,C['_i']={
        }
        ,C['pi']=void 0x0,C;
      }
      var G={
      }
      ;
      G["get"]=function(){
        return this['vi'];
      }
      ;
      G["enumerable"]=!0x1;
      G["configurable"]=!0x0;
      var O={
      }
      ;
      O["get"]=function(){
        return this['_i'];
      }
      ;
      O["enumerable"]=!0x1;
      O["configurable"]=!0x0;
      return __extends(H,Z),Object["defineProperty"](H["prototype"],"nodePools",G),Object["defineProperty"](H["prototype"],"templates",O),H["prototype"]["register"]=function(C,Y,p){
        var Q8=Q7;
        if(this['vi'][C]);
        else if(Y){
          var N;
          N=p?new cc["NodePool"](p):new cc["NodePool"](),this['_i'][C]=Y,this['vi'][C]=N;
        }
      }
      ,H["prototype"]["setDataSource"]=function(C){
        var Q9=Q7;
        if("uysaP"==="OsWqP"){
          for(var Y=this["layoutSetting"]["spacingLeft"]+this["layoutSetting"]["spacingRight"],p=0x0;
          p<this["outerCellsMatrix"]["length"];
          p++)Y+=this["outerCellsMatrix"][p]["width"],p!==this["outerCellsMatrix"]["length"]-0x1?Y+=this["layoutSetting"]["spacingX"]:this["content"]["width"]!==Y&&(this["content"]["width"]=Y);
        }
        else{
          C!==this['pi']&&(this['pi']=C);
        }
      }
      ,H["prototype"]["reloadData"]=function(){
        var Qv=Q7;
        if("syBky"!=="eqskk"){
          this['bi'](),this["init"](this['Si']);
        }
        else{
          if("number"==typeof G){
            var C=this['N'][X];
            return!!C&&C["loop"];
          }
          return this['W'];
        }
      }
      ,H["prototype"]['gi']=function(){
        var QK=Q7;
        for(this["contentChildsLayout"]=[];
        this["content"]["children"]["length"]<0x3;
        ){
          if("wrcfH"!=="wrcfH"){
            this["setPayoutValue"](A,S),this["node"]["active"]=!0x0,this["node"]["setPosition"](M),p&&w();
          }
          else{
            var C=this["node"]["width"],Y=this["node"]["height"],p=new cc["Node"](),N=p["addComponent"](cc["Layout"]);
            N["type"]=cc["Layout"]["Type"]["VERTICAL"],p["setContentSize"](C,Y),this["content"]["addChild"](p),this["contentChildsLayout"]["push"](N);
          }
        }
      }
      ,H["prototype"]['yi']=function(){
        var QD=Q7;
        if("mhxAa"==="mhxAa"){
          for(var C=this["node"]["width"],Y=this["node"]["height"],p=0x0;
          p<this["content"]["children"]["length"];
          p++)this["content"]["children"][p]["setContentSize"](C,Y);
          this["cellSize"]=C,this["maxScrollArea"]=cc['v2'](0x0*-this["cellSize"],0x2*-this["cellSize"]);
          var N=this['Ci']>=this["content"]["children"]["length"]?this["content"]["children"]["length"]:this['Ci'];
          this["distance"]=this["cellSize"];
          var y=this["contentLayout"]["spacingX"]/N;
          this["distance"]+=y,this['Mi'](this["currIndex"]);
        }
        else{
          var d=null!==O&&X["apply"](this,arguments)||this;
          return d["maskNode"]=void 0x0,d["padding"]=0x28,d["label"]=void 0x0,d["winLabelColor"]=new cc["Color"](),d["winLabelOutlineColor"]=new cc["Color"](),d["tipsLabelColor"]=new cc["Color"](),d["tipsLabelOutlineColor"]=new cc["Color"](),d["enableWinOutline"]=!0x0,d["enableTipsOutline"]=!0x0,d["spriteMessageNode"]=void 0x0,d["sprite"]=void 0x0,d["numberRollController"]=void 0x0,d["numberDisplayController"]=void 0x0,d["winText"]=void 0x0,d["totalText"]=void 0x0,d["winDisplayNode"]=void 0x0,d['wr']=void 0x0,d['Br']=[],d['Hr']=[],d['Gr']=[],d['Tr']=[],d['Nr']=void 0x0,d['Er']=void 0x0,d['Lr']=void 0x0,d['Pr']=void 0x0,d['Rr']=0x4,d['Dr']=0x3,d['Ur']=0x4,d['kr']=0x3,d['jr']=0x0,d['xr']=0x28a,d['Wr']=0x1,d['Fr']=A["RANDOM"],d['Vr']=0x0,d['zr']=-0x1,d['qr']=void 0x0,d;
        }
      }
      ,H["prototype"]['Ii']=function(){
        var Qm=Q7;
        this["node"]['on']("size-changed",this['yi'],this);
      }
      ,H["prototype"]['bi']=function(){
        var Ql=Q7;
        this["node"]["off"]("size-changed",this['yi'],this);
      }
      ,H["prototype"]["init"]=function(C){
        var QV=Q7;
        if("UmLqT"!=="UmLqT"){
          for(var d=0x0;
          d<this['Eu']["length"];
          d++)this['Eu'][d]["stopAllActions"](),this['Eu'][d]["scale"]=0x1;
          this['Lu']["stopAllActions"](),this['Lu']["opacity"]=0xff;
        }
        else{
          this['Ii'](),this['gi'](),this["contentLayout"]=this["content"]["getComponent"](cc["Layout"]),this["cellSize"]=this["node"]["width"],this["target"]=0x0,this["originalSpeed"]=this["speed"],this["freeCells"]=[],this["dir"]=Q["NULL"],this["selected"]=!0x0,this['Si']=C,this['Ci']=0x0,this["constChildList"]=[],this["middleIndex"]=Math["floor"](this["content"]["children"]["length"]/0x2),this["currIndex"]=0x0,this["itemOffSet"]=0x0,this["snapPause"]=!0x1,this["maxScrollArea"]=cc['v2'](0x0*-this["cellSize"],0x2*-this["cellSize"]),this['Ci']=this['pi']["getCount"](this,C);
          for(var Y=0x0;
          Y<this["content"]["children"]["length"];
          Y++){
            var p=void 0x0;
            Y<=this['Ci']-0x1?this["content"]["children"][Y]["children"]["length"]?(this['Oi'](this["content"]["children"][Y]["children"][0x0]),(p=this['pi']["getItem"](this,Y,C))["parent"]=this["content"]["children"][Y],this["content"]["children"][Y]["zIndex"]=Y,p["cellIndex"]=Y%this['Ci'],this["content"]["children"][Y]["slotID"]=Y,this["constChildList"]["push"](p)):(this["content"]["children"][Y]["zIndex"]=Y,(p=this['pi']["getItem"](this,Y,C))["parent"]=this["content"]["children"][Y],this['Ai'](p),p["cellIndex"]=Y%this['Ci'],this["content"]["children"][Y]["slotID"]=Y,this["constChildList"]["push"](p)):(this["content"]["children"][Y]["zIndex"]=Y,this["content"]["children"][Y]["slotID"]=Y),this['Ci']-0x1>=Y?this["content"]["children"][Y]["active"]=!0x0:this["content"]["children"][Y]["active"]=!0x1;
          }
          this['Ci']>=this["content"]["children"]["length"]?this["totalItems"]=this["content"]["children"]["length"]-0x1:this["totalItems"]=this['Ci']-0x1;
          var N=this['Ci']>=this["content"]["children"]["length"]?this["content"]["children"]["length"]:this['Ci'];
          this["distance"]=this["cellSize"];
          var y=this["contentLayout"]["spacingX"]/N;
          this["distance"]+=y,this['Mi'](this["currIndex"]);
        }
      }
      ,H["prototype"]["toLeftItem"]=function(){
        var QX=Q7;
        var C=this["content"]["children"][0x0]["children"][0x0]["cellIndex"]-0x1;
        if(0x2===this["currIndex"])return this["currIndex"]-=0x1,this['Mi'](this["currIndex"]),void(this["nextAppearTarget"]&&this["nextAppearTarget"](this["constChildList"][this["content"]["children"][this["currIndex"]]["slotID"]]["cellIndex"]));
        if(C<0x0)0x0===this["currIndex"]?(this["closeFromLeft"]&&this["closeFromLeft"](),this['Mi'](this["currIndex"])):(this["currIndex"]=0x0,this['Mi'](this["currIndex"]),this["cancelCloseBook"]&&this["cancelCloseBook"](),this["nextAppearTarget"]&&this["nextAppearTarget"](this["constChildList"][this["content"]["children"][this["currIndex"]]["slotID"]]["cellIndex"]));
        else{
          for(var Y=0x0;
          Y<this["content"]["children"]["length"];
          Y++)if(Y===this["content"]["children"]["length"]-0x1){
            C<0x0&&(C=this['Ci']-0x1),this['Oi'](this["content"]["children"][Y]["children"][0x0]);
            var p=this['pi']["getItem"](this,C,this['Si']);
            this["constChildList"][this["content"]["children"][Y]["slotID"]]=p,this["constChildList"][this["content"]["children"][Y]["slotID"]]["cellIndex"]=C,this["content"]["children"][Y]["zIndex"]=0x0,p["parent"]=this["content"]["children"][Y];
          }
          else this["content"]["children"][Y]["zIndex"]+=0x1;
          this["resetLayout"]=!0x0,this["changeIndexTo"]=0x0,this["currIndex"]-=0x1,this["nextAppearTarget"]&&this["nextAppearTarget"](this["constChildList"][this["content"]["children"][this["currIndex"]]["slotID"]]["cellIndex"]),this["contentLayout"]["updateLayout"](),this["content"]['x']=this["content"]['x']+this["itemOffSet"],this["snapDone"]=!0x1,this["currIndex"]=this["middleIndex"];
        }
      }
      ,H["prototype"]["toRightItem"]=function(){
        var QA=Q7;
        var C=this["content"]["children"][this["totalItems"]]["children"][0x0]["cellIndex"]+0x1;
        if(0x0===this["currIndex"]&&this["currIndex"]<this["totalItems"])return this["currIndex"]+=0x1,this['Mi'](this["currIndex"]),void(this["nextAppearTarget"]&&this["nextAppearTarget"](this["constChildList"][this["content"]["children"][this["currIndex"]]["slotID"]]["cellIndex"]));
        if(C>this['Ci']-0x1)this["currIndex"]===this["totalItems"]?(this["closeFromRight"]&&this["closeFromRight"](),this['Mi'](this["currIndex"])):(this["currIndex"]=this["totalItems"],this['Mi'](this["currIndex"]),this["cancelCloseBook"]&&this["cancelCloseBook"](),this["nextAppearTarget"]&&this["nextAppearTarget"](this["constChildList"][this["content"]["children"][this["currIndex"]]["slotID"]]["cellIndex"]));
        else{
          for(var Y=this["content"]["children"]["length"]-0x1;
          Y>=0x0;
          Y--)if(0x0===Y){
            C>=this['Ci']&&(C=0x0),this['Oi'](this["content"]["children"][Y]["children"][0x0]);
            var p=this['pi']["getItem"](this,C,this['Si']);
            this["constChildList"][this["content"]["children"][Y]["slotID"]]=p,this["constChildList"][this["content"]["children"][Y]["slotID"]]["cellIndex"]=C,this["content"]["children"][Y]["zIndex"]=this["content"]["children"]["length"]-0x1,p["parent"]=this["content"]["children"][Y];
          }
          else this["content"]["children"][Y]["zIndex"]-=0x1;
          this["resetLayout"]=!0x0,this["changeIndexTo"]=0x2,this["currIndex"]+=0x1,this["nextAppearTarget"]&&this["nextAppearTarget"](this["constChildList"][this["content"]["children"][this["currIndex"]]["slotID"]]["cellIndex"]),this["contentLayout"]["updateLayout"](),this["content"]['x']=this["content"]['x']+this["itemOffSet"],this["snapDone"]=!0x1,this["currIndex"]=this["middleIndex"];
        }
      }
      ,H["prototype"]["setElasticLeft"]=function(C){
        var Qo=Q7;
        this["elasticLeft"]=C;
      }
      ,H["prototype"]["setElasticRight"]=function(C){
        var QM=Q7;
        this["elasticRight"]=C;
      }
      ,H["prototype"]["setClosingFromLeft"]=function(C){
        var Qs=Q7;
        this["closingFromLeft"]=C;
      }
      ,H["prototype"]["setCloseFromLeft"]=function(C){
        var Qw=Q7;
        this["closeFromLeft"]=C;
      }
      ,H["prototype"]["setClosingFromRight"]=function(C){
        var QQ=Q7;
        this["closingFromRight"]=C;
      }
      ,H["prototype"]["setCloseFromRight"]=function(C){
        var QS=Q7;
        this["closeFromRight"]=C;
      }
      ,H["prototype"]["setCancelCloseBook"]=function(C){
        var Qf=Q7;
        this["cancelCloseBook"]=C;
      }
      ,H["prototype"]["setStartScrolling"]=function(C){
        var Qn=Q7;
        if("BdJbJ"==="plXku"){
          var Y=this["currentUIState"];
          Y&&Y["dispatchEvent"]&&Y["dispatchEvent"](G,O);
        }
        else{
          this["startScrolling"]=C;
        }
      }
      ,H["prototype"]["getAllItems"]=function(){
        var QI=Q7;
        if("ZKuId"==="ZKuId"){
          var C=[];
          return this["content"]["children"]["forEach"](function(Y){
            var QR=QI;
            Y["children"]["length"]&&C["push"](Y["children"][0x0]);
          }
          ),C;
        }
        else{
          var Y=G["transactionModel"],p=Y["winLines"],N=Y["winValues"];
          if(p&&N){
            for(var y=p["winPositions"],d=0x0,x=0x0;
            x<y["length"];
            x++)d+=N["getWinValueByPosition"](X(y[x]));
            return d;
          }
          return 0x0;
        }
      }
      ,H["prototype"]["scrollTo"]=function(C){
        var QZ=Q7;
        if(this["snapDone"]&&!this["snapPause"]){
          var Y=this["content"]["children"][this["currIndex"]]["children"][0x0]["cellIndex"];
          if(Y!==C&&!(C>this['Ci']-0x1||C<0x0))if(C>Y)if(C===Y+0x1)0x0===this["currIndex"]?this["toRightItem"]():(this["dir"]=Q["RIGHT"],this["itemOffSet"]=this["cellSize"],this['wi']());
          else if(0x0===this["currIndex"]){
            var p=this["content"]["children"]["length"]-0x1;
            this['Oi'](this["content"]["children"][p]["children"][0x0]);
            var N=this['pi']["getItem"](this,C,this['Si']);
            this["constChildList"][this["content"]["children"][p]["slotID"]]=N,this["constChildList"][this["content"]["children"][p]["slotID"]]["cellIndex"]=C,N["parent"]=this["content"]["children"][p],this["speed"]=0xa,this["currIndex"]=0x2,this["reloadCells"]=!0x0,this['Mi'](this["currIndex"]);
          }
          else{
            for(var y=C,d=this["content"]["children"]["length"]-0x1;
            d>=0x0;
            d--)0x0===d?(this["content"]["children"][d]["zIndex"]=0x2,this['Oi'](this["content"]["children"][d]["children"][0x0]),N=this['pi']["getItem"](this,y,this['Si']),this["constChildList"][this["content"]["children"][d]["slotID"]]=N,this["constChildList"][this["content"]["children"][d]["slotID"]]["cellIndex"]=y,N["parent"]=this["content"]["children"][d]):this["content"]["children"][d]["zIndex"]=0x1===d?0x0:0x1;
            this["currIndex"]=0x0,this["changeIndexTo"]=0x2,this["changeContentPos"]=!0x0;
          }
          else if(C===Y-0x1)0x2===this["currIndex"]?this["toLeftItem"]():(this["dir"]=Q["LEFT"],this["itemOffSet"]=-this["cellSize"],this['wi']());
          else if(this["currIndex"]===this["content"]["children"]["length"]-0x1)y=0x0,this['Oi'](this["content"]["children"][y]["children"][0x0]),N=this['pi']["getItem"](this,C,this['Si']),this["constChildList"][this["content"]["children"][y]["slotID"]]=N,this["constChildList"][this["content"]["children"][y]["slotID"]]["cellIndex"]=C,N["parent"]=this["content"]["children"][y],this["speed"]=0xa,this["currIndex"]=0x0,this["reloadCells"]=!0x0,this['Mi'](this["currIndex"]);
          else{
            for(p=C,d=this["content"]["children"]["length"]-0x1;
            d>=0x0;
            d--)0x2===d?(this["content"]["children"][d]["zIndex"]=0x0,this['Oi'](this["content"]["children"][d]["children"][0x0]),N=this['pi']["getItem"](this,p,this['Si']),this["constChildList"][this["content"]["children"][d]["slotID"]]=N,this["constChildList"][this["content"]["children"][d]["slotID"]]["cellIndex"]=p,N["parent"]=this["content"]["children"][d]):this["content"]["children"][d]["zIndex"]=0x1===d?0x2:0x1;
            this["currIndex"]=0x2,this["changeIndexTo"]=0x0,this["changeContentPos"]=!0x0;
          }
        }
      }
      ,H["prototype"]["dequeueReusableItem"]=function(C){
        var QH=Q7;
        if("zozMv"!=="WpaIi"){
          var Y,p=this['vi'][C];
          if(p){
            if(!(Y=p["get"]())){
              if("xebTW"!=="oepYg"){
                var N=this['_i'][C];
                Y=cc["instantiate"](N);
              }
              else{
                this["winLabelColor"]=M;
              }
            }
            Y["lv_type"]=C;
          }
          return Y;
        }
        else{
          var y={
          }
          ;
          y["opacity"]=0xff;
          this['fp']||(this['fp']=!0x0,this["reminderBoard"]["active"]=!0x0,cc["Tween"]["stopAllByTarget"](this["reminderBoard"]),cc["tween"](this["reminderBoard"])['to'](0.2,y)["start"](),this["originalBetAmountLabel"]["string"]=M);
        }
      }
      ,H["prototype"]['Oi']=function(C){
        var QG=Q7;
        var Y,p=C["lv_type"];
        p&&(Y=this['vi'][p]),Y&&Y["put"](C);
      }
      ,H["prototype"]['Bi']=function(){
        var QO=Q7;
        var C=this["content"]["children"][this["currIndex"]]["children"][0x0]["cellIndex"];
        if(C===this['Ci']-0x1)for(var Y=C-0x2,p=C-0x1,N=this["content"]["children"]["length"]-0x1;
        N>=0x0;
        N--)if(0x0===N){
          this['Oi'](this["content"]["children"][N]["children"][0x0]);
          var y=this['pi']["getItem"](this,Y,this['Si']);
          this["constChildList"][this["content"]["children"][N]["slotID"]]=y,this["constChildList"][this["content"]["children"][N]["slotID"]]["cellIndex"]=Y,y["parent"]=this["content"]["children"][N];
        }
        else 0x1===N&&(this['Oi'](this["content"]["children"][N]["children"][0x0]),y=this['pi']["getItem"](this,p,this['Si']),this["constChildList"][this["content"]["children"][N]["slotID"]]=y,this["constChildList"][this["content"]["children"][N]["slotID"]]["cellIndex"]=p,y["parent"]=this["content"]["children"][N]);
        else if(0x0===C){
          p=C+0x1;
          var d=C+0x2;
          for(N=this["content"]["children"]["length"]-0x1;
          N>=0x0;
          N--)0x1===N?(this['Oi'](this["content"]["children"][N]["children"][0x0]),y=this['pi']["getItem"](this,p,this['Si']),this["constChildList"][this["content"]["children"][N]["slotID"]]=y,this["constChildList"][this["content"]["children"][N]["slotID"]]["cellIndex"]=p,y["parent"]=this["content"]["children"][N]):0x2===N&&(this['Oi'](this["content"]["children"][N]["children"][0x0]),y=this['pi']["getItem"](this,d,this['Si']),this["constChildList"][this["content"]["children"][N]["slotID"]]=y,this["constChildList"][this["content"]["children"][N]["slotID"]]["cellIndex"]=d,y["parent"]=this["content"]["children"][N]);
        }
        else if(0x0===this["currIndex"]){
          for(p=C+0x1,d=C-0x1,N=this["content"]["children"]["length"]-0x1;
          N>=0x0;
          N--)0x1===N?(this["content"]["children"][N]["zIndex"]=0x2,this['Oi'](this["content"]["children"][N]["children"][0x0]),y=this['pi']["getItem"](this,p,this['Si']),this["constChildList"][this["content"]["children"][N]["slotID"]]=y,this["constChildList"][this["content"]["children"][N]["slotID"]]["cellIndex"]=p,y["parent"]=this["content"]["children"][N]):0x2===N?(this["content"]["children"][N]["zIndex"]=0x0,this['Oi'](this["content"]["children"][N]["children"][0x0]),y=this['pi']["getItem"](this,d,this['Si']),this["constChildList"][this["content"]["children"][N]["slotID"]]=y,this["constChildList"][this["content"]["children"][N]["slotID"]]["cellIndex"]=d,y["parent"]=this["content"]["children"][N]):this["content"]["children"][N]["zIndex"]=0x1;
          this["resetContentPos"]=!0x0;
        }
        else{
          for(Y=C+0x1,p=C-0x1,N=this["content"]["children"]["length"]-0x1;
          N>=0x0;
          N--)0x0===N?(this["content"]["children"][N]["zIndex"]=0x2,this['Oi'](this["content"]["children"][N]["children"][0x0]),y=this['pi']["getItem"](this,Y,this['Si']),this["constChildList"][this["content"]["children"][N]["slotID"]]=y,this["constChildList"][this["content"]["children"][N]["slotID"]]["cellIndex"]=Y,y["parent"]=this["content"]["children"][N]):0x1===N?(this["content"]["children"][N]["zIndex"]=0x0,this['Oi'](this["content"]["children"][N]["children"][0x0]),y=this['pi']["getItem"](this,p,this['Si']),this["constChildList"][this["content"]["children"][N]["slotID"]]=y,this["constChildList"][this["content"]["children"][N]["slotID"]]["cellIndex"]=p,y["parent"]=this["content"]["children"][N]):this["content"]["children"][N]["zIndex"]=0x1;
          this["resetContentPos"]=!0x0;
        }
      }
      ,H["prototype"]['Mi']=function(C){
        var QC=Q7;
        C>this["totalItems"]||C<0x0||(this["currIndex"]=C,this["target"]=-this["currIndex"]*this["distance"],this["snapDone"]=!0x1);
      }
      ,H["prototype"]['wi']=function(){
        var QY=Q7;
        this["dir"]===Q["LEFT"]&&this["content"]['x']>this["maxScrollArea"]['y']?this["toLeftItem"]():this["dir"]===Q["RIGHT"]&&this["content"]['x']<this["maxScrollArea"]['x']&&this["toRightItem"](),this["dir"]=Q["NULL"];
      }
      ,H["prototype"]["update"]=function(C){
        var Qp=Q7;
        var Y=this;
        this["snapDone"]||this["snapPause"]?this["changeContentPos"]&&(this["changeContentPos"]=!0x1,this["target"]=-this["currIndex"]*this["distance"],this["content"]['x']=-this["currIndex"]*this["distance"],this['Mi'](this["changeIndexTo"]),this["reloadCells"]=!0x0):(this["content"]['x']=this['Hi'](this["content"]['x'],this["target"],C,this["speed"],function(){
          var QN=Qp;
          if("JLhwo"!=="qnLOq"){
            Y["snapFinish"]&&Y["snapFinish"](Y["constChildList"][Y["content"]["children"][Y["currIndex"]]["slotID"]]["cellIndex"]),Y["reloadCells"]&&(Y["reloadCells"]=!0x1,Y["speed"]=Y["originalSpeed"],Y['Bi']());
          }
          else{
            var p={
            }
            ;
            p["scale"]=1.1;
            var N={
            }
            ;
            N["opacity"]=0xaf;
            cc["tween"](this["discoBallHolderNode"])["parallel"](cc["tween"]()["bezierTo"](X["ZOOM_OUT_DURATION"],w["DISCOBALL_HALFWAY_PATH"][0x0],Q["DISCOBALL_HALFWAY_PATH"][0x1],S["DISCOBALL_HALFWAY_PATH"][0x2]),cc["tween"]()['to'](f["ZOOM_OUT_DURATION"],p))["call"](function(){
              Z&&H();
            }
            )["start"](),this["goldDiscoballSpinAnim"]["play"](),cc["tween"](this["goldDiscoballSpinAnim"]["node"])['to'](R["ZOOM_OUT_DURATION"],N)["start"]();
          }
        }
        ),this["resetContentPos"]&&(this["resetContentPos"]=!0x1,this["currIndex"]=this["middleIndex"],this["target"]=-this["currIndex"]*this["distance"],this["content"]['x']=-this["currIndex"]*this["distance"]),this["content"]["sortAllChildren"]());
      }
      ,H["prototype"]['Gi']=function(C,Y){
        var Qy=Q7;
        if(!this["reloadCells"]&&this["content"]["children"]["length"]){
          if("PmDGh"==="ajsFe"){
            this['Ud']=M;
          }
          else{
            this["snapPause"]=!0x0;
            var p=C["touch"],N=cc['v2'](p["getLocation"]()['x'],p["getLocation"]()['y']);
            this["startPos"]=N,this['Ti'](C,Y);
          }
        }
        else this["startPos"]=null;
      }
      ,H["prototype"]['Lt']=function(C,Y){
        var Qd=Q7;
        if("Ycpdj"!=="Ycpdj"){
          this["reset"](),this["removeAll"]();
        }
        else{
          var p=C["touch"],N=cc['v2'](p["getLocation"]()['x'],p["getLocation"]()['y']);
          this["startPos"]&&this["content"]["children"]["length"]&&(this["startPos"]['x']<N['x']?(null!=this["elasticLeft"]&&(this["elastic"]=this["elasticLeft"]),0x0===this["content"]["children"][0x0]["children"][0x0]["cellIndex"]&&0x0===this["currIndex"]?(this["selected"]&&this["closingFromLeft"]&&this["closingFromLeft"](this["startPos"]['x'],N['x']),0x0!==this["content"]['x']&&this["selected"]&&this['Ni'](C,Y)):this["selected"]&&this['Ni'](C,Y)):(null!=this["elasticRight"]&&(this["elastic"]=this["elasticRight"]),this["content"]["children"][this["totalItems"]]["children"][0x0]["cellIndex"]+0x1===this['Ci']&&this["currIndex"]===this["totalItems"]?(this["selected"]&&this["closingFromRight"]&&this["closingFromRight"](this["startPos"]['x'],N['x']),this["content"]['x']!==this["content"]["width"]&&this["selected"]&&this['Ni'](C,Y)):this["selected"]&&this['Ni'](C,Y)),this["content"]['x']>0x0&&null!=this["elasticLeft"]?this["elastic"]=this["elasticLeft"]:this["content"]['x']>-this["content"]["width"]&&null!=this["elasticRight"]&&(this["elastic"]=this["elasticRight"]));
        }
      }
      ,H["prototype"]['Ei']=function(C,Y){
        var Qt=Q7;
        if(!this["reloadCells"]&&this["content"]["children"]["length"]){
          if("Woypu"==="jLmUU"){
            this["slotHelper"]["stopScroll"]();
          }
          else{
            this["dragElastic"]=!0x1;
            var p=C["touch"],N=cc['v2'](p["getLocation"]()['x'],p["getLocation"]()['y']);
            this["currentPos"]=N,this["startPos"]&&(this['Li'](this["startPos"]['x'],this["currentPos"]['x'])&&this["selected"]?this["dir"]!=Q["RIGHT"]&&this["startPos"]['x']>this["currentPos"]['x']?(this["dir"]=Q["RIGHT"],this["itemOffSet"]=this["cellSize"],this['wi'](),this["cancelCloseBook"]&&this["cancelCloseBook"]()):this["dir"]!=Q["LEFT"]&&this["startPos"]['x']<this["currentPos"]['x']?(this["dir"]=Q["LEFT"],this["itemOffSet"]=-this["cellSize"],this['wi']()):(this['Mi'](this["currIndex"]),this["cancelCloseBook"]&&this["cancelCloseBook"]()):(this['Mi'](this["currIndex"]),this["cancelCloseBook"]&&this["cancelCloseBook"]()),this["snapPause"]=!0x1,this['Pi'](C,Y));
          }
        }
      }
      ,H["prototype"]['Ri']=function(C,Y){
        var Qx=Q7;
        if(!this["reloadCells"]&&this["content"]["children"]["length"]){
          if("eTqsA"!=="eTqsA"){
            var y=this['ym'][M];
            if(y==this['Bm'])return;
            y["setLight"](!0x0),this['Bm']&&this['Bm']["setLight"](!0x1),this['Bm']=y;
          }
          else{
            this["dragElastic"]=!0x1;
            var p=C["touch"],N=cc['v2'](p["getLocation"]()['x'],p["getLocation"]()['y']);
            this["currentPos"]=N,this["startPos"]&&(this['Li'](this["startPos"]['x'],this["currentPos"]['x'])&&this["selected"]?this["dir"]!=Q["RIGHT"]&&this["startPos"]['x']>this["currentPos"]['x']?(this["dir"]=Q["RIGHT"],this["itemOffSet"]=this["cellSize"],this['wi'](),this["cancelCloseBook"]&&this["cancelCloseBook"]()):this["dir"]!=Q["LEFT"]&&this["startPos"]['x']<this["currentPos"]['x']?(this["dir"]=Q["LEFT"],this["itemOffSet"]=-this["cellSize"],this['wi']()):(this['Mi'](this["currIndex"]),this["cancelCloseBook"]&&this["cancelCloseBook"]()):(this['Mi'](this["currIndex"]),this["cancelCloseBook"]&&this["cancelCloseBook"]()),this["snapPause"]=!0x1,this['Di'](C,Y));
          }
        }
      }
      ,H["prototype"]['Ti']=function(C){
        var Qq=Q7;
        if("FEnwL"!=="mxHPk"){
          if(this["clickBegan"]=!0x0,this["enabledInHierarchy"]){
            var Y=C["touch"];
            this["content"]&&this['Ui'](Y),this['ki']=!0x1,this['ji'](C);
          }
        }
        else{
          'use strict';
          var p={
          }
          ;
          p["value"]=!0x0;
          cc["_RF"]["push"](R,"90fc4yQAiFL14o+tlS9QebU","SlotController.spec")||(Z["defineProperty"](H,"__esModule",p),G["symbolDrop"]=O["symbolBreak"]=C["symbolShake"]=void 0x0,Y["symbolShake"]=function(){
            var QW=Qq;
            var E=F["get"]("automation")&&b["get"]("automation")["GameData"];
            E&&E["emit"]("SymbolShake");
          }
          ,y["symbolBreak"]=function(){
            var Qh=Qq;
            var E=F["get"]("automation")&&b["get"]("automation")["GameData"];
            E&&E["emit"]("SymbolBreak");
          }
          ,q["symbolDrop"]=function(){
            var QF=Qq;
            var E=F["get"]("automation")&&b["get"]("automation")["GameData"];
            E&&E["emit"]("SymbolDrop");
          }
          ,cc["_RF"]["pop"]());
        }
      }
      ,H["prototype"]['Ni']=function(C){
        var Qb=Q7;
        if("kDYyl"!=="kDYyl"){
          return this['rn'];
        }
        else{
          if(this["clickBegan"]&&(this["clickBegan"]=!0x1,this["startScrolling"]&&this["startScrolling"]()),this["enabledInHierarchy"]){
            var Y=C["touch"];
            if(this["content"]&&this['xi'](Y),this["cancelInnerEvents"]){
              var p,N=(p=Y["getLocation"](),Y["getStartLocation"](),p["mag"]());
              if(S(N)>0x7&&!this['ki']&&C["target"]!==this["node"]){
                var y=new cc["Event"]["EventTouch"](C["getTouches"](),C["bubbles"]);
                y["type"]=cc["Node"]["EventType"]["TOUCH_CANCEL"],y["touch"]=C["touch"],y["simulate"]=!0x0,C["target"]["dispatchEvent"](y),this['ki']=!0x0;
              }
              this['ji'](C);
            }
          }
        }
      }
      ,H["prototype"]['Pi']=function(C){
        var QJ=Q7;
        if(this["clickBegan"]=!0x1,this["enabledInHierarchy"]){
          var Y=C["touch"];
          this["content"]&&this['Wi'](Y),this['Fi']("touch-up"),this['ki']?C["stopPropagation"]():this['ji'](C);
        }
      }
      ,H["prototype"]['Di']=function(C){
        var Qc=Q7;
        if("vWNfL"==="SbEDE"){
          void 0x0===y&&(d=!0x1),void 0x0===x&&(q=0x0),void 0x0===W&&(R=!0x1),F["GENERAL_AUDIO"]["hasOwnProperty"](b)&&(J[f]=w["play"](E),U?z["fade"](0x0,0x1,B,j[k]):g["setVolume"](0x1,T[u]),I&&a["setLoop"](!0x0,P[Y]));
        }
        else{
          if(this["clickBegan"]=!0x1,this["enabledInHierarchy"]){
            if("CzFFk"!=="JnzOn"){
              if(!C["simulate"]){
                if("aNMsH"!=="KgnTs"){
                  var Y=C["touch"];
                  this["content"]&&this['Wi'](Y);
                }
                else{
                  return this["node"]["destroy"](),M.prototype.destroy.call(this);
                }
              }
              this['ji'](C);
            }
            else{
              this['NS'](M);
            }
          }
        }
      }
      ,H["prototype"]['Vi']=function(){
        var Qe=Q7;
        this['zi']&&this['zi']["getScrollY"]()>0x0?this["dir"]=Q["RIGHT"]:this['zi']&&this['zi']["getScrollY"]()<0x0&&(this["dir"]=Q["LEFT"]);
      }
      ,H["prototype"]['qi']=function(){
        var QE=Q7;
        if("fQTrT"==="sYarN"){
          A===S["length"]-0x1?M&&X():w++;
        }
        else{
          this["snapPause"]=!0x0,this["snapDone"]=!0x0;
        }
      }
      ,H["prototype"]['Ki']=function(){
        var QU=Q7;
        this["itemOffSet"]=this["cellSize"],this['wi'](),this["snapPause"]=!0x1,this['zi']=void 0x0;
      }
      ,H["prototype"]['Yi']=function(C){
        var Qz=Q7;
        if(this["content"]["children"]["length"]&&this["enabledInHierarchy"]){
          if("LeEZb"!=="LtziE"){
            this['zi']=C;
            var Y=cc['v2'](0x0,0x0);
            this["vertical"]?Y=cc['v2'](0x0,-0.1*C["getScrollY"]()):this["horizontal"]&&(Y=cc['v2'](-0.1*C["getScrollY"](),0x0),this['Vi']()),this['Ji']=0x0,this['Qi'](Y),this['Zi']||(this['Ui'](),this["schedule"](this['Xi'],0x1/0x3c),this['Zi']=!0x0,this['qi']()),this['ji'](C);
          }
          else{
            var p=this;
            this["snapDone"]||this["snapPause"]?this["changeContentPos"]&&(this["changeContentPos"]=!0x1,this["target"]=-this["currIndex"]*this["distance"],this["content"]['x']=-this["currIndex"]*this["distance"],this['Mi'](this["changeIndexTo"]),this["reloadCells"]=!0x0):(this["content"]['x']=this['Hi'](this["content"]['x'],this["target"],M,this["speed"],function(){
              var QB=Qz;
              p["snapFinish"]&&p["snapFinish"](p["constChildList"][p["content"]["children"][p["currIndex"]]["slotID"]]["cellIndex"]),p["reloadCells"]&&(p["reloadCells"]=!0x1,p["speed"]=p["originalSpeed"],p['Bi']());
            }
            ),this["resetContentPos"]&&(this["resetContentPos"]=!0x1,this["currIndex"]=this["middleIndex"],this["target"]=-this["currIndex"]*this["distance"],this["content"]['x']=-this["currIndex"]*this["distance"]),this["content"]["sortAllChildren"]());
          }
        }
      }
      ,H["prototype"]['Xi']=function(C){
        var Qj=Q7;
        var Y,p;
        if(Y=this['$i'](),p=cc['v2'](0x0,0x0),0.0001,!Y["fuzzyEquals"](p,0.0001))return this['ss'](),this["unschedule"](this['Xi']),this['Zi']=!0x1,void this['Ki']();
        this['Ji']+=C,this['Ji']>0.1&&(this['es'](),this["unschedule"](this['Xi']),this['Zi']=!0x1,this['Ki']());
      }
      ,__decorate([I],H);
    }
    (w["default"]));
    X["default"]=R,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["BookView"]=module.exports;
}).call(this);
