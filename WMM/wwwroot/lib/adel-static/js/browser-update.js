navigator.browerInfo = (function () {
    var ua = navigator.userAgent,
        tem,
        M = ua.match(/(opera|chrome|safari|firefox|msie|trident(?=\/))\/?\s*(\d+)/i) || [];
    if (/trident/i.test(M[1])) {
        tem = /\brv[ :]+(\d+)/g.exec(ua) || [];
        return 'IE ' + (tem[1] || '');
    }
    if (M[1] === 'Chrome') {
        tem = ua.match(/\b(OPR|Edge)\/(\d+)/);
        if (tem !== null) {
            return tem.slice(1).join(' ').replace('OPR', 'Opera');
        }
    }
    M = M[2] ? [M[1], M[2]] : [navigator.appName, navigator.appVersion, '-?'];
    if ((tem = ua.match(/version\/(\d+)/i)) !== null) M.splice(1, 1, tem[1]);
    return M;
})();

// Was coppied from default.js placeModal and simplified as this file 
// is not dependent to default.js
function placeBrowserUpdateModal(id, title, icon, sense, klass) {
    var modal = $(`<div class="modal fade ${klass}" id="${id}">
        <div class="modal-dialog ${sense}">
            <div class="modal-content" style="direction:rtl">
                <div class="modal-header">
                    <h4 class="modal-title"><i class="${icon} theme-color-2"></i> ${title} </h4>
                </div>
                <div class="modal-body">
                </div>
            </div>
        </div>`);

    $('body').append(modal);

    return modal;
}

var openBrowerUpdateMessageModal = function (browserName) {


    if (window.showBrowerUpdateMessage && navigator.userAgent.search('Windows') !== -1) {
        //var last_show_browser_update_messae_time = window.localStorage.getItem("last_show_browser_update_messae_time");
        //if (!last_show_browser_update_messae_time || Date.now() - last_show_browser_update_messae_time > 3 * 24 * 60 * 60 * 1000) {
            $(document).ready(function () {
    placeBrowserUpdateModal('browser_update_message_modal', 'بروزرسانی مرورگر', 'fad fa-exclamation-circle', 'warning', 'center').find('.modal-body')
        .html(`<h4>نسخه مرورگر شما مناسب نیست. جهت برخورداری از بهترین تجربه کاربری توصیه می گردد از جدیدترین نسخه مرورگر Chome استفاده نمایید.`
        + (window.showBrowserDownloadLink ? '<br/><br/><a class="browser-download-link" href="' + window.browserDownloadPath + '">جهت دریافت فایل نصب نسخه بروز مرورگر کروم از این لینک استفاده کنید</a>' : '') 
        + '</h4>');

                setTimeout(function () {
                    $('#browser_update_message_modal').modal('show');

                    window.localStorage.setItem("last_show_browser_update_messae_time", Date.now());
                }, 1000);
            });
        //}
    }
}

var browerinfo = navigator.browerInfo;
switch (browerinfo[0]) {
    case "Firefox":
        if (browerinfo[1] < window.firefoxMinimumVersion || window.firefoxMinimumVersion === 0) {
            openBrowerUpdateMessageModal(browerinfo[0]);
        }
        break;

    case 'Chrome':
        if (browerinfo[1] < window.chromeMinimumVersion || window.chromeMinimumVersion === 0) {
            openBrowerUpdateMessageModal(browerinfo[0]);
        }
        break;

    case 'Opera':
        if (browerinfo[1] < window.operaMinimumVersion || window.operaMinimumVersion === 0) {
            openBrowerUpdateMessageModal(browerinfo[0]);
        }
        break;

    case 'safari':
        if (browerinfo[1] < window.safariMinimumVersion || window.safariMinimumVersion === 0) {
            openBrowerUpdateMessageModal(browerinfo[0]);
        }
        break;

    case 'Edge':
        if (browerinfo[1] < window.edgeMinimumVersion || window.edgeMinimumVersion === 0) {
            openBrowerUpdateMessageModal(browerinfo[0]);
        }
        break;

    default:
        openBrowerUpdateMessageModal(browerinfo[0]);
}