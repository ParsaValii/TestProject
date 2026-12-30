

//QuickSearch Use Map ======                                      Name                       Description                               help
//                    ||     container(.quick-search-container)-+
//                    ||        |                               |->path                      (default is quick search default paths)    can be func or paths,path,...
//                    ||        |                               |->item-generator            (required)                                 message|result , isMessage , container
//                    ||        |                               |->first-item-place          (required)                                 $(first-item-place)
//                    ||        |                               |->container name            (required)                                 $(container).attr(name)
//                    ||        |                               |->term                      input(.quick-search-input)
//                    ||        |                               |->data-request-method       (get|post ~~ default is get)
//                    ||        |                               |->additional-data-getter    funcGetter:window[additional-data-getter]    return type is {}
//                    ||        |->input(.quick-search-input) 
//                    ||      On server => FindQuickSearchResults term , path ,(advance model (Can load from TryModelUpdate))
//                    ======
// 

declare var try_ajax_request: any;
declare var fromEntries: any;
declare var make_ajax: any;


interface JQuery {
    fade_out_and_remove(): JQuery<HTMLElement>;
    target: any;
}

interface Object {
    fromEntries(any): Object;
}

class QuickSearchResult {
    title: string
    description: string
    url: string
    rank: number
    container: string
    style: number
    parameters: string[]
}

let quick_search_requests_jqXHR = {
};
let quick_search_timers = {
};

enum QuickSearchItemType {
    SearchResult,
    NeedMoreCharectersToSearch,
    NoItemsFound,
    SearchRequestSent,
}

make_ajax({
    'FindQuickSearchResults': {

        success: function (data, textStatus, jqXHR) {
            (<any>window).quickSearchReadyCount++;
            var container: JQuery<HTMLElement> = this.custom_data.container;
            var path: string = this.custom_data.path;

            var always_append: any = container.attr('always-append');

            var item_generator: any = window[container.attr('item-generator')];
            var on_response: any = window[container.attr('on-response')];
            if (on_response) {
                on_response(data, path, container);
            }

            if ((<any>window).quickSearchReadyCount === (<any>window).quickSearchReqCount)
                container.removeClass('busy');

            if (!data.results || data.results.length === 0) {
                (<any>window).quickSearchReadyCount--;
                (<any>window).quickSearchReqCount--;

                if ((<any>window).quickSearchReqCount === 0) {
                    var item = item_generator('نتیجه‌ای یافت نشد', QuickSearchItemType.NoItemsFound, container, 'no-result');
                    if (item) {
                        item.insertAfter($(container.attr('first-item-place')));
                    }

                    container.removeClass('busy');
                }
            }
            else {
                data.results.forEach((result_item) => {
                    let quickSearchViewModelObj = (<any>window).quickSearchViewModel[path];
                    result_item["Color"] = quickSearchViewModelObj.Color;
                    result_item["Icon"] = quickSearchViewModelObj.Icon;

                    var item = item_generator(result_item, QuickSearchItemType.SearchResult, container);

                    item.addClass('quick-search-item');
                    item.attr('rank', result_item.Rank);

                    let inserted: boolean
                    let quickSearchItems = $(container).parent().find('.quick-search-item');

                    if(!always_append){
                        quickSearchItems.each((_index, element) => {
                            if (Number(element.getAttribute('rank')) < Number(result_item.Rank)) {
                                item.insertBefore(element);
                                inserted = true;
                                return false;
                            }
                        });
                    }
                        
                    if (!inserted) {
                        if (quickSearchItems.length > 0) {
                            item.insertAfter(quickSearchItems.last());
                        }
                        else {
                            item.insertAfter($(container.attr('first-item-place')));
                        }
                    }
                })
            }
        }
    },
});

$(document).ready(function () {
    $('.quick-search-container .quick-search-input').on('input', function () {
        quick_search_input_change(this, true, false);
    });
});

function quick_search_input_change(caller, remove_old_results, force) {
    let container: JQuery<any>;
    if ($(caller).closest('.quick-search-container').length != 0) {
        container = $(caller).closest('.quick-search-container')
    } else {
        container = $(caller.target).closest('.quick-search-container')
    }
    let container_name = container.attr('name');
    var item_generator = window[container.attr('item-generator')];

    if (quick_search_timers[container_name]) {
        clearTimeout(quick_search_timers[container_name]);
    }

    let previous_requests = quick_search_requests_jqXHR[container_name];
    if (previous_requests) {
        for (var request of previous_requests) {
            request.abort();
        }
    }

    if (remove_old_results) {
        container.parent().find('.quick-search-item').fadeOut({
            duration: 'slow',
            always: function () {
                $(this).remove();
            }
        });
    }

    (<any>window).quickSearchReadyCount = 0;

    var term = container.find(".quick-search-input").val()?.toString() ?? "";

    container.parent().find('.no-result').fade_out_and_remove();

    if (term.length >= 3 || force) {
        container.parent().find('.minimum-char-message').fade_out_and_remove();

        container.addClass('busy');
        container.find('.search-indicator').hide().fadeIn();

        quick_search_timers[container_name] = setTimeout(send_quick_search_requests, 1000, container, term);
    } else {
        if (term.length > 0) {
            if (container.parent().find('.minimum-char-message').length == 0) {
                var item = item_generator('برای جستجو حداقل به ۳ حرف نیاز است', QuickSearchItemType.NeedMoreCharectersToSearch, container, 'minimum-char-message');
                if (item) {
                    item.insertAfter($(container.attr('first-item-place')));
                }
                container.removeClass('busy');
            }

            if (term === '?' || term === '؟') {
                //add_help_items();
            }
        } else {
            container.removeClass('busy');
        }
    }
}

$(document).keydown(function (e) {
    if (e.altKey && e.which === 81) { //q -> 81
        $('#side-bar .search-group .quick-search-input').trigger('focus');
    } else if (e.which === 38 && $(document.activeElement).is('#navbar .nav-item a')) { //up
        e.preventDefault()

        let prevs = $(document.activeElement).parent().prevAll('li.nav-item:not(.folded)');

        if (prevs.length === 0) {
            $('.search-box').focus();
        } else {
            prevs.first().children('a').focus();
        }
    } else if (e.which === 40 && $(document.activeElement).is('#navbar .search-box, #navbar  .nav-item a')) { //down
        e.preventDefault()

        let nexts = $(document.activeElement).parents('li').first().nextAll('#navbar li.nav-item:not(.folded)')

        if (nexts.length !== 0)
            nexts.first().children('a').focus()
    }
})


function send_quick_search_requests(container: JQuery<any>, term) {
    let container_name = container.attr('name');

    var additional_data = {};
    if (window[container.attr("additional-data-getter")]) {
        var getter: any = window[container.attr("additional-data-getter")];
        additional_data = getter();
    }

    var item_generator = window[container.attr('item-generator')];
    item_generator('', QuickSearchItemType.SearchRequestSent, container, '');

    term = term.trim();
    let effective_term = term;
    let firstWord = "";
    let raw_term = term;

    let paths: string[];
    if (container.attr("path")) {

        if (window[container.attr('path')]) {
            var getter: any = window[container.attr('path')];
            paths = getter();
        }
        else {
            paths = container.attr("path").split(",");
        }
    }

    if (!paths) {
        let firstWord = term.substr(0, term.indexOf(" "));
        paths = (<any>window).quickSearchShortcutsViewModel[firstWord];
        if (paths) {
            effective_term = term.substr(term.indexOf(" ") + 1);
        }
    }

    let reqCount: number = 0;
    var jqXHRs = [];

    var ajaxMethod = container.data("request-method") || 'get'

    var search_data = [];

    search_data.push(["term", effective_term])//index 0
    search_data.push(["quickSearchPath", "temp"])//index 1
    search_data.push(["container", container_name])//index 2

    if (Object.keys(additional_data).length != 0) {
        for (var i = 0; i < Object.keys(additional_data).length; i++) {
            search_data.push([Object.keys(additional_data)[i], additional_data[Object.keys(additional_data)[i]]])
        }
    }

    for (var path of (paths ?? Object.keys((<any>window).quickSearchViewModel))) {
        const pathDetails = (<any>window).quickSearchViewModel[path];

        if (container_name === "sidebar" && pathDetails.NoSideBar) {
            continue;
        }

        let formaction: string = pathDetails.Controller;

        search_data[1] = ["quickSearchPath", path]

        var f = "";
        for (var i = 0; i < search_data.length; i++) {
            f += `<input name="` + search_data[i][0] + `" value="` + search_data[i][1] + `" />`
        }
        f = "<form>" + f + "<form/>";

        var jqXHR = try_ajax_request($(f), null, null,
            '/' + formaction + '/FindQuickSearchResults', ajaxMethod,
            true, /*ajaxMethod.toLowerCase() == "get"*/ false, false, false, false, { container, path });

        jqXHRs.push(jqXHR);

        reqCount++
    }

    quick_search_requests_jqXHR[container.attr('name')] = jqXHRs;
    (<any>window).quickSearchReqCount = reqCount;
}

function add_help_items() {
    //add shortcuts
    $(`
        <li class="nav-item help" style="display:none;">
            <i class="nav-item-icon fas fa-angle-left" aria- aria-hidden="true"></i>
            <a class="no-href">
                <span class="action-title">حروف میانبر</span>
            </a>
        </li>
    `).insertAfter('#navbar .nav-item:last').fadeIn();

    for (var shortcut in (<any>window).quickSearchShortcutsViewModel) {
        let names: string = ''
        for (let qsp of (<any>window).quickSearchShortcutsViewModel[shortcut]) {
            names += (<any>window).quickSearchViewModel[qsp].DisplayName + '، '
        }
        names = names.substr(0, names.length - 2)
        $(`
            <li class="nav-item help" style="display:none;">
                <i class="nav-item-icon" aria- aria-hidden="true" style="font-weigth:bolder;">${shortcut}</i>
                <a class="no-href">
                    <span class="action-title">${names}</span>
                </a>
            </li>
        `).insertAfter('#navbar .nav-item:last').fadeIn();
    }

    //add dictionary
    $(`
        <li class="nav-item help" style="display:none;">
            <i class="nav-item-icon" aria- aria-hidden="true"></i>
            <a class="no-href"></a>
        </li>
    `).insertAfter('#navbar .nav-item:last').fadeIn();
    $(`
        <li class="nav-item help" style="display:none;">
            <i class="nav-item-icon fas fa-angle-left" aria- aria-hidden="true"></i>
            <a class="no-href">
                <span class="action-title">صورتنامه‌ی نتایج جستجو</span>
            </a>
        </li>
    `).insertAfter('#navbar .nav-item:last').fadeIn();
    for (let qsp in (<any>window).quickSearchViewModel) {
        $(`
            <li class="nav-item help" style="display:none;">
                <i class="nav-item-icon ${(<any>window).quickSearchViewModel[qsp].Icon}" aria- aria-hidden="true"></i>
                <a class="no-href">
                    <span class="action-title">${(<any>window).quickSearchViewModel[qsp].DisplayName}</span>
                </a>
            </li>
        `).insertAfter('#navbar .nav-item:last').fadeIn()
    }
}

function GetChildHtml(model: QuickSearchResult, color: string, icon: string) {
    let html: JQuery<HTMLElement>;
    if (model.style == 0) {
    }
    else if (model.style == 1) {
        let loc1 = model.title.indexOf("&amp;title1=");
        let loc2 = model.title.indexOf("&amp;title2=");
        let title1 = model.title.substring(loc1 + "&amp;title1=".length + 1, loc2);
        let title2 = model.title.substring(loc2 + "&amp;title2=".length);
        let description: string = "";
        if (model.description != "") {
            description = `<ul class="row">
                                <li class="nonelist description">${model.description}</li>
                            </ul>`;
        }
        html = $(`<li class="nav-item quick-search-item" style="display:none;" value="${model.rank}" data-toggle="" ">
                    <a href="${model.url}">
                        <ul class="row">
                            <i class="nav-item-icon"></i>
                            <li class="col-md-4 nonelist" style="width:50%;">
                                ${title1}
                            </li>
                            <li class="col-md-4 nonelist tag badge not-clickable" style="background: #dc3545; color:#fff;font-size: large;">
                                ${title2}
                            </li>
                        </ul>
                        ${description}
                    </a>
                </li>`);
        if (color)
            html.children("a").children("ul").children('.nav-item-icon').css('color', color)
        if (icon)
            html.children("a").children("ul").children('.nav-item-icon').addClass(icon)
    }

    return html;
}
