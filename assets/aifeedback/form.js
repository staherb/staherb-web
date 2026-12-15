$(function(){
	$.get('https://www.staherbcorp.com/aifeedback/save.php?act=checksend',{},function(data){});
	var pagetitle='';
	$('#pagetitle').val(document.title);
	var crmValidStr = "This field is required";
	var crmEmailStr = "Please enter a valid email address";
	var crmTelStr = "Phone format is incorrect";
	var crmFailedStr = "Email send failed";
	$(".crm-form").find("input[name='Tel'],input[name='Mobile'],input[name='Phone']").bind("keyup blur",function(){
            _crminputValiTel($(this),crmTelStr);
        });
    $(".crm-form").find("input[name='Name'],input[name='Email'],textarea[name='Message']").bind("keyup blur",function(){
            _crminputVali($(this),crmValidStr);
        });
    $(".crm-form form").submit(function(){
            var result = 0;
            var form = $(this);
            form.find("input[name='Name'],input[name='Email'],textarea[name='Message']").each(function(){
                if(!_crminputVali($(this),crmValidStr)){result = 1;}
            });
            if(result) return false;
            form.find(".create-form-submit").attr("disabled","disabled").append('<span class="crm-submit-load"></span>');
            var url = "https://www.staherbcorp.com/aifeedback/save.php";
            $.post(url, form.serialize(), function(result){
                form.find(".create-form-submit").removeAttr("disabled").find(".crm-submit-load").remove();
                if(result=='1'){
                    _crmAlertText(1,'Email Send Succesfully!');
                    form[0].reset();
                }
                else if(result=='2'){
                	_crmAlertText(1,'Content not allowed!');
                }
			   else if(result=='3'){
                	_crmAlertText(1,'Only one message allowed within 3 minute!');
                }
                else if(result=='4'){
                	_crmAlertText(1,'Tel format error!');
                }
                else{ 
                    _crmAlertText(1,crmFailedStr);
                }
            });
            return false;
        });
    });
	function _crminputValiTel(item,text){
		item.parent().find(".crmFormVali-error").remove();
        var value = $.trim(item.val());
		var tel_re = /^[0-9\s\+\-\_\(\)]*$/;
		if(value == '') return true;
        if(!tel_re.test( value )){item.after('<div class="crmFormVali-error">'+text+'</div>'); }
        return tel_re.test( value );
    }
    function _crminputVali(item,text){
        item.parent().find(".crmFormVali-error").remove();
        var value = $.trim(item.val());
        var re = /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
		var tel_re = /^[0-9\s\+\-\_\(\)]*$/;
        if(item.attr("name")=="Email"){
            if(value==''){item.after('<div class="crmFormVali-error">'+text+'</div>'); return false;}
            if(!re.test( value )){text='Your email is invalid';item.after('<div class="crmFormVali-error">'+text+'</div>'); }
            return re.test( value );
		}else if(item.attr("name")=="Tel"){
			if(value==''){item.after('<div class="crmFormVali-error">'+text+'</div>'); return false;}
			if(!tel_re.test( value )){item.after('<div class="crmFormVali-error">Phone format is incorrect</div>'); }
            return tel_re.test( value );
        }else if(!value){
            item.after('<div class="crmFormVali-error">'+text+'</div>'); return false;
        }else{
            return true;
        }
    }
    function _crmAlertText(type,text){
        $("body").addClass("crm-body-clear");
        var succ = '<div id="crmMailMask"><div class="crmMailMask-box"><div class="crmMailMask-boxTop">'+text+'</div><div class="crmMailMask-boxBot"><button type="button" class="crmMailMask-close"> OK </button></div></div></div>';
        if(type==1){
            $("body").find("#crmMailMask").remove();
            $("body").append(succ);
        }
        $(".crmMailMask-close").click(function(){
            $("#crmMailMask").remove();
            $("body").removeClass("crm-body-clear");
        });
     }
let Sform_timerId = setInterval(() => {
    var wdf_matomo_key = localStorage.getItem('sformmid') ? localStorage.getItem('sformmid') : '';
    if(!wdf_matomo_key){
        if (typeof _paq !== 'undefined') {
            _paq.push([function() {
                wdf_matomo_key = this.getVisitorId();
            }]);
            localStorage.setItem('sformmid', wdf_matomo_key);
        }
    }
    if(wdf_matomo_key){
        var $myForm = $('.crm-form form');
        var $hiddenInput = $('<input>').attr('type', 'hidden').attr('name', 'sformmid').val(wdf_matomo_key);
        $myForm.append($hiddenInput);
        clearInterval(Sform_timerId);
    }
}, 1000);