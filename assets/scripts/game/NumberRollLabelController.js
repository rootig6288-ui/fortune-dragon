// Restored from the original Cocos module factory: NumberRollLabelController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var eS=lf;
  if(!cc["_RF"]["push"](l,"9b7acp+xyJLMJ5gESfkIJHz","NumberRollLabelController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./NumberLabelController"),M=require("./NumberRollBaseController"),w=cc["_decorator"],Q=w["ccclass"],S=w["property"],f=function(I){
      var ef=eS;
      if("AMdKy"==="AMdKy"){
        function Z(){
          var en=ef;
          if("nSOhm"==="nSOhm"){
            var H=null!==I&&I["apply"](this,arguments)||this;
            return H["displayController"]=void 0x0,H;
          }
          else{
            'use strict';
            if(!cc["_RF"]["push"](A,"4dc392lxVJArKflo+rU3j23","BACKUP_DATA")){
              var G={
              }
              ;
              G["value"]=!0x0;
              Q["defineProperty"](S,"__esModule",G);
              var O={
              }
              ;
              O["default_font"]="Arial";
              var C=new cc["Color"](0xff,0xc8,0x24,0xff),Y=new cc["Color"](0xff,0xff,0xff,0xff),p=f["freeze"]({
                'game':{
                  'theme_color':C,'theme_font_family':"Arial",'white_color':Y}
                ,'game_title':O,'setting':{
                  'theme_color':C,'theme_font':"Arial",'slider_switch_color':{
                    'false':new cc["Color"](0x90,0x90,0x96,0xff),'true':C}
                  ,'slider_line_color':{
                    'false':new cc["Color"](0x90,0x90,0x96,0x14),'true':C}
                  ,'label_switch_color_a':{
                    'false':Y,'true':C}
                  ,'label_switch_color_b':{
                    'false':new cc["Color"](0x90,0x90,0x96,0x52),'true':C}
                  ,'label_switch_color_c':{
                    'false':new cc["Color"](0xff,0xff,0xff,0x1e),'true':C}
                  ,'button_switch_color_a':{
                    'false':new cc["Color"](Y['r'],Y['g'],Y['b'],0x4f),'true':C}
                  ,'color_button_transition_a':{
                    'normal':C,'pressed':new cc["Color"](C['r'],C['g'],C['b'],0x80),'hover':C,'disabled':new cc["Color"](C['r'],C['g'],C['b'],0x42)}
                  ,'white_button_transition_a':{
                    'normal':Y,'pressed':new cc["Color"](Y['r'],Y['g'],Y['b'],0x80),'hover':Y,'disabled':new cc["Color"](Y['r'],Y['g'],Y['b'],0x42)}
                  ,'grey_button_transition_a':{
                    'normal':new cc["Color"](Y['r'],Y['g'],Y['b'],0x99),'pressed':new cc["Color"](0x85,0x85,0x85,0x99),'hover':new cc["Color"](Y['r'],Y['g'],Y['b'],0x99),'disabled':new cc["Color"](0x85,0x85,0x85,0x99)}
                  ,'spin_start_label':new cc["Color"](0xff,0xff,0xff,0xc9)}
                ,'login':{
                  'theme_color':C,'default_font':"Arial"}
                ,'history':{
                  'grey_button_transition_b':{
                    'normal':Y,'pressed':new cc["Color"](0x85,0x85,0x85),'hover':Y,'disabled':new cc["Color"](0x85,0x85,0x85)}
                  ,'white_button_transition_a':{
                    'normal':Y,'pressed':new cc["Color"](0xff,0xff,0xff,0x80),'hover':Y,'disabled':new cc["Color"](0xff,0xff,0xff,0x42)}
                  ,'calendar_title_select':{
                    'true':C,'false':new cc["Color"](0xff,0xff,0xff,0x4d)}
                  ,'calendar_selection_line':new cc["Color"](0x28,0x28,0x34,0xeb),'calendar_title_bg':new cc["Color"](0x30,0x30,0x3c,0xff),'calendar_content_bg':new cc["Color"](0x28,0x28,0x34,0xeb),'calendar_custom_bg':new cc["Color"](0x30,0x30,0x3c,0xff),'calendar_custom_line_bg':new cc["Color"](0x30,0x30,0x3c,0xff),'calendar_custom_title':new cc["Color"](0xff,0xff,0xff,0x99),'calendar_custom_dot':new cc["Color"](0xff,0xff,0xff,0xff),'calendar_custom_btn':{
                    'normal':C,'pressed':new cc["Color"](0x77,0x77,0x77,0xff),'hover':C,'disabled':new cc["Color"](0x57,0x57,0x57,0xff)}
                  ,'calendar_datepicker_default_font':new cc["Color"](0xff,0xff,0xff,0x4d),'calendar_datepicker_highlight_font':C,'calendar_datepicker_highlight_bg':new cc["Color"](0x30,0x30,0x3c,0xff),'calendar_datepicker_line':new cc["Color"](0x28,0x28,0x34,0xff),'theme_color':C,'theme_font':"Arial",'color_theme_opacity_a':new cc["Color"](C['r'],C['g'],C['b'],0x99),'navigator_bg':new cc["Color"](0x30,0x30,0x3c),'navigator_bar_bg':new cc["Color"](0x28,0x28,0x34),'history_bar_item_bg':{
                    'normal':new cc["Color"](0x30,0x30,0x3c),'pressed':new cc["Color"](0x39,0x39,0x4b,0x3c),'hover':new cc["Color"](0x30,0x30,0x3c),'disabled':new cc["Color"](0x28,0x28,0x34)}
                  ,'history_bar_item_font_bg':{
                    'false':Y,'true':C}
                  ,'history_main_title':new cc["Color"](0xf1,0xba,0x5b,0xff),'history_list_item_arrow':new cc["Color"](0xff,0xff,0xff,0x40),'history_list_item_bg_odd':new cc["Color"](0x28,0x28,0x34),'history_list_item_bg_even':new cc["Color"](0x2d,0x2d,0x39),'history_list_item_bg_pressed':new cc["Color"](0x3c,0x3c,0x46),'history_list_item_special_font':C,'history_list_item_value_font':new cc["Color"](0xff,0xff,0xff,0x99),'history_list_item_date_time_font':new cc["Color"](0xff,0xff,0xff,0x99),'history_list_item_line':new cc["Color"](0xff,0xff,0xff,0x0),'history_list_item_free_games_icon':C,'history_list_header_bg':new cc["Color"](0x28,0x28,0x34,0xff),'history_list_header_title_font':new cc["Color"](0xff,0xff,0xff,0x4d),'history_list_bg':new cc["Color"](0x30,0x30,0x3c,0xff),'history_list_bottom_circle_loading':Y,'history_list_middle_circle_loading':new cc["Color"](0xff,0xff,0xff,0x4d),'history_list_bottom_label_color':Y,'history_list_middle_label_color':new cc["Color"](0xff,0xff,0xff,0x4d),'history_list_retry':C,'history_list_message_title':new cc["Color"](0xdc,0xdc,0xdc,0x99),'history_list_message_message':new cc["Color"](0xdc,0xdc,0xdc,0x4d),'history_list_title_date':new cc["Color"](0xff,0xff,0xff,0x99),'history_list_middle_loading_front':C,'history_list_middle_loading_back':new cc["Color"](0.5*C['r'],0.5*C['g'],0.5*C['b']),'history_list_middle_loading_font_color':C,'history_list_bottom_loading_front':C,'history_list_bottom_loading_back':new cc["Color"](0.5*C['r'],0.5*C['g'],0.5*C['b']),'history_summary_bg':new cc["Color"](0x28,0x28,0x34,0xff),'history_summary_title_font':C,'history_summary_record_font':new cc["Color"](0xff,0xff,0xff,0x99),'history_summary_amount_font':Y,'history_detail_header_title_font':C,'history_detail_header_value_font':new cc["Color"](0x78,0x78,0x78,0xff),'history_detail_header_bg':new cc["Color"](0x28,0x28,0x34,0xff),'history_detail_down_arrow':C,'history_detail_line':new cc["Color"](0x28,0x28,0x34,0xff),'history_detail_payout_font':new cc["Color"](0xff,0xff,0xff,0x42),'history_detail_win_line_value_font':Y,'history_detail_content_bg':new cc["Color"](0x30,0x30,0x3c),'history_detail_no_win_combination_font':new cc["Color"](0xff,0xff,0xff,0xcc),'history_detail_title_font':Y,'history_detail_page_arrow':C,'history_detail_page_arrow_bg':new cc["Color"](0x0,0x0,0x0,0x64),'history_bar_close_font':new cc["Color"](0xff,0xff,0xff,0xcc),'history_bar_bg':new cc["Color"](0x30,0x30,0x3c,0xff)}
                ,'alert':{
                  'default_title_color':Y,'default_message_color':Y,'default_button_title_color':Y,'default_button_color':C,'default_font':"Arial"}
                ,'free_game':{
                  'theme_color':C,'theme_font':"Arial"}
                ,'bonus_wallet':{
                  'theme_color':C,'theme_font':"Arial"}
                ,'setting_rules':{
                  'title_color':new cc["Color"](0xff,0xff,0xff),'desc_color':new cc["Color"](0xcc,0xcc,0xcc),'font_style':"Arial"}
                ,'setting_payout':{
                  'title_color':new cc["Color"](0xff,0xff,0xff),'value_color':new cc["Color"](0xff,0xff,0xff),'value_color_red':new cc["Color"](0xc0,0x26,0x30),'desc_color':new cc["Color"](0xcc,0xcc,0xcc),'font_style':"Arial"}
                ,'loading':{
                  'front_icon_color':C,'back_icon_color':new cc["Color"](0.5*C['r'],0.5*C['g'],0.5*C['b']),'background_color':new cc["Color"](0x0,0x0,0x0,0x0),'font_color':C,'font_style':"Arial"}
              }
              );
              Y["default"]=p,cc["_RF"]["pop"]();
            }
          }
        }
        var R={
        }
        ;
        R["type"]=A["default"];
        R["override"]=!0x0;
        return __extends(Z,I),__decorate([S(R)],Z["prototype"],"displayController",void 0x0),__decorate([Q],Z);
      }
      else{
        V&&X["parent"]&&A["removeFromParent"](!0x1);
      }
    }
    (M["default"]);
    V["default"]=f,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["NumberRollLabelController"]=module.exports;
}).call(this);
