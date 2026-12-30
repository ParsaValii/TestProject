var url_prefix_auto_replace = "";
window.altPressed = false;
window.ctrlPressed = false;
window.initializeHandlers = [];

function parseDate(input) {
    var dateParts = input.toEnglishDigits().split('/');

    var year;
    var month = 1;
    var day = 1;

    if (dateParts.length === 1) {
        year = parseInt(dateParts[0]);
    } else if (dateParts.length === 2) {
        year = parseInt(dateParts[0]);
        month = parseInt(dateParts[1]);
    } else if (dateParts.length === 3) {
        year = parseInt(dateParts[0]);
        month = parseInt(dateParts[1]);
        day = parseInt(dateParts[2]);
    } else {
        return [];
    }

    if (window.usePersianCalendar) {
        if (year <= 10) {
            year = 1400 + year;
        } else if (year < 100) {
            year = 1300 + year;
        }
    } else {
        if (year <= 40) {
            year = 2000 + year;
        } else if (year < 100) {
            year = 1900 + year;
        }
    }

    return [year, month, day];
}

function parseTime(input) {
    var timeParts = input.toEnglishDigits().split(':');

    if (timeParts.length !== 3 && timeParts.length !== 2) {
        return [];
    }
    var hour = parseInt(timeParts[0]);
    var minute = parseInt(timeParts[1]);
    var seconds = 0;
    if (timeParts.length === 3) {
        seconds = parseInt(timeParts[2]);
    }

    return [hour, minute, seconds];
}

function updateBodyContentHeight() {
    var topBarHeight = $('.navbar-fixed-top').height();

    $('.body-content').css('min-height', 'calc(100vh - ' + (topBarHeight + 20 + $('footer').height()) + 'px )');

    update_side_bar_scroll_status();
    fix_rich_tables_width();
}


function updateSidebarCompactMode() {
    var heightWindow = $(window).height();
    var maxCountLi = 1;
    if (heightWindow > 258) {
        var heghtWindowLi = heightWindow - 250;
        maxCountLi = parseInt(heghtWindowLi / 50);
    }

    var liCount = $('.nav-item').not('.sub-item').not('.content-item').length;

    $('body').toggleClass("sidebar-compact-mode", liCount > maxCountLi);
}

$(window).resize(function () {
    updateSidebarCompactMode();
});

//copied from jquery.validate.unobtrusive.js for enabling of registering custom adaptors
$.validator.unobtrusive.adapters.setValidationValues = function (options, ruleName, value) {
    options.rules[ruleName] = value;
    if (options.message) {
        options.messages[ruleName] = options.message;
    }
}

$.validator.unobtrusive.adapters.add("conditional-required", ["inif"], function (options) {
    // jQuery Validate equates "required" with "mandatory" for checkbox elements
    if (options.element.tagName.toUpperCase() !== "INPUT" || options.element.type.toUpperCase() !== "CHECKBOX") {
        $.validator.unobtrusive.adapters.setValidationValues(options, "required", {
            depends: function (element) {
                var inif = new InifContext($(element), options.params["inif"]);
                return inif.resolve();
            }
        });
    }
});

jQuery(document).ready(function ($) {
    window.popover_counter = 0;

    window.no_animation = window.localStorage.getItem('no_animation') == true || window.localStorage.getItem('no_animation') == 'true';
    $('body').toggleClass('no-animation', no_animation);

    remove_url_param("Id");
    set_url_params();

    if (typeof initialize !== 'undefined') {
        initialize();
    }
    window.update_content_item_active = true;
    var url = window.location.href;
    var query = "";
    var parts = url.split('?', 2);

    if (parts.length === 2) {
        query = '?' + parts[1];

        $('form').each(function (i, j) {
            if ($(this).prop('action')) {
                $(this).prop('action', $(this).prop('action') + query);
            }

            if ($(this).prop('href')) {
                $(this).prop('href', $(this).prop('href') + query);
            }
        });
    }

    $(this).on('submit', 'form', function (e) {
        $(this).trigger('before-submit');

        var notInitializedSelect = $(this).find('select[init-value]:not(.init-value-set):not([data-show-when]:hidden *):first');
        if (notInitializedSelect.length > 0) {
            notInitializedSelect.scrollTo();
            e.preventDefault();
            e.stopPropagation();
            alert('select list is not initlized: ' + notInitializedSelect.attr('name'));
            return false;
        }

        var target = e.originalEvent || e.originalTarget;
        if (typeof target === 'undefined') {
            var clicked_element = $(this).find('input[type=submit]');
            if (clicked_element.length === 0) {
                clicked_element = $(this);
            }
        } else {
            clicked_element = $(target.currentTarget.activeElement) || $(this).find('input[type=submit]');
        }

        if (window.selenium_clicked_element) {
            clicked_element = $(window.selenium_clicked_element).first();
            window.selenium_clicked_element = null;
        }
        var form_url = undefined;
        var form_method = undefined;
        var is_async = undefined;
        var ignore_form_data = false;

        try_ajax_request(this, clicked_element, e, form_url, form_method, is_async, ignore_form_data);
    });

    if ($(".login-layout .box").height() < $(window).height()) {
        $(".login-layout .box").draggable();
    }

    window.scroll_state = 1;

    if (typeof Offline !== 'undefined') {
        Offline.options = {
            checks: { xhr: { url: '/' + url_prefix_auto_replace + 'CIInfo/ConnectionTest', timeout: 10e3 } },
            reconnect: { initialDelay: window.initialDelayForReCheckOffline },
            requests: false
        };
    }

    const pressedKeys = {};
    $(document).on('keydown', function (event) {
        pressedKeys[event.key.toLowerCase()] = true;

        if (window.environment == 'Development') {
            if (pressedKeys['alt'] && pressedKeys['s'] && pressedKeys['r']) {
                $('button.ajax-busy[disabled]').removeAttr('disabled');

                pressedKeys['alt'] = false;
                pressedKeys['s'] = false;
                pressedKeys['r'] = false;
            }
        }
    });
    $(document).on('keyup', function (event) {
        if (event.key) {
            delete pressedKeys[event.key.toLowerCase()];
        }
    });

    $('#side-bar .search-box').on('input', function (e) {
        var text = $(this).val();
        var sideNav = $(this).closest('ul');

        if (text === '') {
            sideNav.find('li.nav-item:visible').sideBarItemDisplayToggle(false);
            sideNav.find('li.nav-item:not(.quick-search-item):not(.sub-item)').sideBarItemDisplayToggle(true);
            sideNav.find('li.nav-item.has-child>i.glyphicon-chevron-down-anm').parents()
                .nextUntil('li.nav-item:not(.quick-search-item):not(.sub-item)', 'li.nav-item.sub-item')
                .sideBarItemDisplayToggle(true);

            if ($('.content-mode-off').hasClass('hidden')) {
                $('.content-mode-off').removeClass('hidden').slideDown();
            }
        } else {
            sideNav.children('li.nav-item:not(.quick-search-item)').each(function (i, j) {
                var label = $(j).children('a').text();

                if (label.includes(text)) {
                    $(j).sideBarItemDisplayToggle(true);
                } else {
                    $(j).sideBarItemDisplayToggle(false);
                }
            });

            $('.content-mode-off:visible').addClass('hidden').slideUp();
        }

        update_side_bar_scroll_status();
    });

    var indexOfSharp = url.indexOf('#');
    if (indexOfSharp !== -1) {
        var permission = url.substring(indexOfSharp);

        $('.side-nav li a[href="' + permission + '"]').click();
    }

    if ($.validator) {
        $.extend($.validator.messages, {
            min: 'مقدار وارد شده باید بیشتر یا مساوی {0} باشد',
            max: 'مقدار وارد شده باید کمتر یا مساوی {0} باشد'
        });
        $.validator.defaults.ignore += ',.select2-search__field';
    }

    make_ajax({
        'GetRichTable': {
            success: function (data) {
                if (data.requestId && data.requestId === window.download_excel) {
                    var table = getRichTableFromAjaxResult(this, data);
                    var hiddenColumns = find_richtable_hidden_columns(table);
                    var instance = $(data.table).filter('table').tableExport({
                        formats: ['xlsx'],
                        exportButtons: false,
                        ignoreCols: hiddenColumns,
                        filename: table.attr('rich-table-name')
                    });
                    var exportData = instance.getExportData();
                    var xlsx = exportData[Object.keys(exportData)]['xlsx'];
                    instance.export2file(xlsx.data, xlsx.mimeType, xlsx.filename, xlsx.fileExtension);
                } else if (typeof data.count !== 'undefined') {
                    var richTable = $('table[rich-table-name=' + data.name + ']');
                    var propertyName = data.count_for.split('$')[0];
                    var itemValue = data.count_for.split('$')[1];
                    $('.filter-popover.show input[value="' + propertyName + '"]').siblings('ul').find('li input[value="' + itemValue + '"]').siblings('.picklist-row-count').html(data.count).hide().fadeIn();
                    var filter = $('thead th[name="' + propertyName + '"] i.filter-column[data-picklist-values]');
                    if ($(filter).attr("data-picklist-counts") == undefined) {
                        $(filter).attr("data-picklist-counts", ",".repeat($(filter).attr("data-picklist-values").split(",").length));
                    }
                    var counts = $(filter).attr("data-picklist-counts").split(",");
                    counts[itemValue - 1] = data.count;
                    $(filter).attr("data-picklist-counts", counts.join(","));
                } else if (typeof data.min !== 'undefined') {
                    var propertyName = data.analysis_for;
                    var elementToGetAnalysis = $('.rich-table-column-analysis[name="' + propertyName + '"]');

                    var tableBody = `<tr><td><span is-currency>${data.min}</span></td><td><span is-currency>${data.max}</span></td><td><span is-currency>${data.sum}</span></td><td><span is-currency>${data.avrg}</span></td></tr>`
                    var content = `<table class='table text-light table-striped'><thead><tr><th scope='col'>کمترین مقدار</th><th scope='col'>بیشترین مقدار</th><th scope='col'>مجموع</th><th scope='col'>میانگین</th></tr></thead><tbody>${tableBody}</tbody></table>`;

                    elementToGetAnalysis.data('column-analysis', content);
                    if ($(get_bootstrap_tooltip_element_from_target(elementToGetAnalysis)).is(':visible')) {

                        $(elementToGetAnalysis).tooltip('update');

                        var tooltip = $(get_bootstrap_tooltip_element_from_target(elementToGetAnalysis));
                        var container = tooltip.find('.rich-table-column-analysis-container');

                        container.hide();
                        container.html(content).fadeIn();
                    }
                    $(elementToGetAnalysis).addClass('has-analysis-data');
                } else if (data.showMore === true) {
                    appendMoreRows.call(this, data);
                } else if (data.cause == 'CheckUpdateNotify') {
                    processUpdateNotifyResult(data);
                } else {
                    renderRichTable.call(this, data.requestId, data);
                }
            }
        },

        'GetDetails': {
            success: function (data) {
                $('.body-content .modal.in-details').remove();
                $('.rich-table-details-container').html('');
                detailsPart = $('.rich-table-details-container[rich-table-name^="' + data.richTable + '"]');

                var newDetails = $(data.details);
                if (typeof initializeRichTableDetails === 'function') {
                    newDetails = initializeRichTableDetails(data, newDetails);
                }

                detailsPart.attr('data-id', data.id).data('id', data.id);

                detailsPart.html(newDetails);
                detailsPart.hide().slideDown(1000);

                if (typeof destroyImageViewer === 'function') {
                    destroyImageViewer();
                }

                $('.rich-table-details-container[rich-table-name^="' + data.richTable + '"] .modal').addClass('in-details');
                $('.rich-table-details-container[rich-table-name^="' + data.richTable + '"]').scan();

                render_content_items();

                if (window.autoReadingMode && $('.content-item:visible').length > 0) {
                    setTimeout(function () {
                        SidebarContentModeOn();
                    }, 1000);
                }

                GetHelpHints(true);
            }
        },

        'RichTable/ToggleRichTableColumn': {
            success: function (data) {
                var table = $('table[rich-table-name="' + data.richTableName + '"]');
                var changeColumn = table.find('[name=' + data.columnName + ']').closest('th');
                $(changeColumn).toggleClass("hidden-column");
                nthChild = $(changeColumn[0]).index() + 1;
                hiddenCells = table.find("tr td:nth-child(" + nthChild + ")");
                $(hiddenCells).toggleClass("hidden-column");
            }
        },

        'RichTable/ChangeRichTablePageSize': {
            success: function (data) {
                var query = get_query_from_url(window.location.href);
                query["rich_table"] = data.rich_table;
                query_string = query_to_query_string(query);
                trigger_richtable_ajaxs(null, $(document).find('.rich-table-settings-btn'), null, 'GetRichTable' + query_string, 'get', true, false, true, data.rich_table);
            }
        },

        'RichTable/ReorderRichTableColumns': {},

        'RichTable/GetEnumValues': {
            success: function (data) {
                initialMakeGroupBy(data);
            }
        },

        '/Users/ToggleSideBarMinimization': {},

        '/Users/ChangeFontSize': {},
        // TODO: if we want ro refresh page after change mode
        '/Users/ChangeThemeMode': {},
        '/Users/ChangeTableHeaderBackground': {},
        '/Users/ChangeSidebarBackground': {},
        '/Users/ChangeTopbarBackground': {},

        '/IntroductionTours/SaveGeneralHelpFileSeen': {
            success: function (data) {
                window.location.href = data.url;
            }
        },

        'OfficeAction': {
            success: function (data) {
                OnOfficeActionSuccess.call(this, data);
            },
            error: function (data) {
                var after_error_method_name = "after_" + data.actionName + "_error";
                if (typeof window[after_error_method_name] === 'function') {
                    window[after_error_method_name](data);
                }
            }
        },

        'Messages/MarkAsRead': {
            success: function (data) {
                $('[rich-table-name=Messages] tr[data-id="' + data.id + '"]').removeClass('bold bar');
                $('#message_menu li[data-id="' + data.id + '"]').addClass('clicked');

                if (data.worked) {
                    var count = parseInt($('#unread-messages-count').text(), 10);
                    count--;
                    if (count === 0) {
                        $('#unread-messages-count').hide();
                    } else {
                        $('#unread-messages-count').text(count);
                    }
                }
            }
        },

        '/Messages/ToggleIsMarked': {},

        'MakeDefaultGrouping': {},

        'UpdateDefaultSort': {},

        '/Documents/ToggleBookmard': {},

        '/ModifySparseModeSetting': {
            success: function (data) {
            }
        },

        'Smses/Details': {
            success: function (data) {
                $('#sms_details_modal .modal-body').html(data.details);
                $('#sms_details_modal').modal('toggle');
            }
        },

        'ChangeByteFileOrder': {},

        'Sidebar/GetSidebarBadge': {
            success: function (data, textStatus, jqXHR) {
                if (!data) {
                    return;
                }

                var badges = $('.sidebar-badge.place-holder[badge-id=' + data.id + '],.sidebar-badge.place-holder[same-as=' + data.id + ']');
                badges.text(data.text);
                badges.addClass('badge-' + senseNumberToCssClass(data.sense));
                badges.addClass(data.uiClass);

                if (data.link) {
                    badges.wrap('<a href="' + data.link + '"></a>');
                }

                badges.addClass('initialized');
            }
        }
    });

    if (typeof window.state !== 'undefined') {
        window.state.deserialze();
    }

    $(document).keydown(function (event) {
        if (event.altKey) {
            if (event.which === 82) { // r
                $('.rich-table-details-container').html('');
                $('table[rich-table-name] tr.table-success').click();
            }
            if (event.which === 67) { // c
                if ($('.search-box').val().length > 0) {
                    return;
                }

                if ($('.side-nav').is('.content-mode')) {
                    SidebarContentModeOff();
                } else {
                    SidebarContentModeOn();
                }
            }
        }

        if (event.keyCode === 65 && !window.altPressed) {
            window.altPressed = true;

            if (event.altKey && !is_full_mode()) {
                var query = get_query_from_url(window.location.href);
                query[fullModeKey] = 1;
                window.location.href = get_address(window.location.href) + query_to_query_string(query);
            }
        }
        if (event.keyCode === 88 && event.altKey) { // x
            $('.messages-container .alert-danger').remove();
        }
        if (event.keyCode === 17 && !window.ctrlPressed) {
            window.ctrlPressed = true;
        }
    });

    class SetSlider {
        constructor(options) {
            let self = this
            if (options.slider === undefined)
                throw "You must specify slider"
            self.items = options.items;
            self.slider = $(options.slider);
            self.slider.addClass("option-slider");
            self.slider.css("width", ((Object.keys(self.items).length - 1) * 35) + "%")
            self.currentValue = options.currentValue;
            self.changeFunction = options.changeFunction;
            self.slider
                .slider({
                    min: 0,
                    max: Object.keys(self.items).length - 1,
                    value: Object.values(self.items).indexOf(self.items[self.currentValue]),
                    animate: 300
                }).slider("pips", {
                    rest: "label",
                    labels: Object.values(self.items)
                }).on("slidechange", function (e, ui) {
                    self.changeFunction(e, Object.keys(self.items)[ui.value])
                })
        }
    }

    function setDict(array, key, value) {
        if (array == null) {
            return false;
        }
        let items = {};
        for (let v of array) {
            items[v[key]] = v[value]
        }
        return items;
    }

    if ($("#darkThemeSlider").length > 0) {
        new SetSlider({
            slider: "#darkThemeSlider",
            items: setDict($("#darkThemeSlider").parent().data('items'), "themeModes", "name"),
            currentValue: $('html').hasClass('dark-theme'),
            changeFunction: function (e, data) {
                let isDarkTheme = data;
                $('html').toggleClass('dark-theme');
                try_ajax_request(null, $(this), null, '/Users/ChangeThemeMode?IsDarkTheme=' + isDarkTheme, 'post', true, false, false, false, false);
            }
        });
    }

    if ($("#fontSizeSlider").length > 0) {
        new SetSlider({
            slider: $("#fontSizeSlider"),
            items: setDict($("#fontSizeSlider").parent().data('items').reverse(), "fontSize", "name"),
            currentValue: parseFloat($('body').css('font-size')),
            changeFunction: function (e, data) {
                let fontSize = data;
                $('html').css('font-size', fontSize + "px");
                try_ajax_request(null, $(this), null, '/Users/ChangeFontSize?fontSize=' + fontSize, 'post', true, false, false, false, false);
                fix_rich_tables_width();
            }
        });
    }


    window.addEventListener('popstate', function (event) {
        var visibleShowAllButton = $('.show-all-button:visible').first();
        visibleShowAllButton.click();
    }, false);

    $(document).on('click', function (event) {
        if (window.show_multiline_text_modal_is_open === true) {
            return;
        }
        $(".dropdown-menu").slideUp('fast');
    });

    $(document).on('click', '.dropdown-menu', function (e) {
        e.stopPropagation();
    });

    if (typeof window.state !== 'undefined') {
        $(document).on('click', '[rich-table-name] thead .sort', window.state.sortColumnOfRichTable);
    }

    $(document).on("click", "thead .calendar", function (e) {
        var table = $(this).parents('table');
        var column = window.state.findRichtablColumn(table.attr("rich-table-name"), $(this).parent().find('i.fa-filter').attr("name"));
        column.richTable.controller = $(table).attr('data-controller') || '';
        column.makeCalendar();
        column.update(e.currentTarget, "GoToRichCalendar");
    });

    $(document).on('click', '.pagination [number]', function (e) {
        var table = window.state.getRichTable(e.currentTarget);
        table.page = $(this).attr('number');
        table.update(e, 'ChangePage');
    });

    $(document).on('click', function (e) {
        if ($(e.target).closest('.popover').length === 0
            && $(e.target).closest('.tooltip').length === 0
            && $(e.target).closest('.datepicker-plot-area').length === 0
            && !$(e.target).is('.filter-column')
            && !$(e.target).is('.help-hint-pulse')
            && $(e.target).closest('.select2-container').length === 0) {
            close_all_popovers();
        }
    });

    window.onpopstate = function (event) {
        if (event && event.state) {
            location.reload();
        }
    }

    $(document).on('click', 'a', function (e) {
        if (window.altPressed) {
            e.preventDefault();
            openFullMode($(this).attr("href"))
        } else {
            setTimeout(function () {
                Offline.check();
            }, initialDelayForStartCheckOfflineInMiliseconds);
        }
    });

    $(document).on("keyup", function (e) {
        if (e.key === "Escape") {
            close_all_popovers();

            $('.modal.show:not(.dont-close)').modal('hide');
            $('.tooltip').tooltip('hide');
        }
        if (e.keyCode === 65 && window.altPressed) {
            window.altPressed = false;
        }
        if (e.keyCode === 17 && window.ctrlPressed) {
            window.ctrlPressed = false;
        }
    });

    $(document).on('click', '.for-rich-table-group a', function (e) {
        var title = $(this).attr('href').substring(1);
        var groupTitle = $('.rich-table-group-title[data-title="' + title + '"]');

        if (groupTitle.parent().hasClass('folded')) {
            groupTitle.click();
        }

        $('#page-wrapper').animate({
            scrollTop: groupTitle[0].offsetTop - 30
        }, 700);
    });

    $(document).on('click', 'form .popover-submit-button', function (e) {
        e.preventDefault();
        var target = e.originalEvent || e.originalTarget;
        if (typeof target === 'undefined') {
            var clicked_element = $(this).find('input[type=submit]');
            if (clicked_element.length === 0) {
                clicked_element = $(this);
            }
        } else {
            clicked_element = $(target.currentTarget.activeElement) || $(this).find('input[type=submit]');
        }

        if (window.selenium_clicked_element) {
            clicked_element = $(window.selenium_clicked_element).first();
            window.selenium_clicked_element = null;
        }

        var table = $(clicked_element).parents('.filter-popover');
        var tableName = $(table).attr('rich-table-name');
        var controller = $(table).attr('data-controller');
        if (clicked_element.parents('.filter-popover').length > 0) {
            var form = clicked_element.parents('.filter-popover').find('form');
            var filterQuery = get_query_from_url('?' + fixPickListFilterUrl(form.serialize()));
            var column = window.state.findRichtablColumn(filterQuery['rich_table'], filterQuery['filter_key']);
            column.richTable.controller = controller;
            column.setFilter(filterQuery);
            column.update(e.currentTarget, 'Filtering');
        }
    });

    $(document).on("click", 'thead .grouping', function (event) {
        var table = window.state.getRichTable(event.currentTarget);
        var columnName = $(this).closest('th').attr('name');
        var mainColumn = table.findColumn(columnName);
        mainColumn.richTable = table;
        mainColumn.makeGrouping(this);
    });

    $(document).on("click", 'thead .default-grouping', function (event) {
        var table = window.state.getRichTable(event.currentTarget);
        var columnName = $(this).closest('th').attr('name');
        var column = table.findColumn(columnName);
        table.makeDefaultGrouping(column);
    });

    $(document).on("click", 'thead .default-sort', function (event) {
        var table = window.state.getRichTable(event.currentTarget);
        var columnName = $(this).closest('th').attr('name');
        var column = table.findColumn(columnName);
        table.toggleDefaultSort(column);
    });

    $('.nav-item.show-ellipsised-btn').on("click", function (event) {
        var sideNavFullModeItems = $(this).closest('.side-nav').find('[data-is-sparse-mode-omitted="True"]');
        //sideNav.addClass('show-ellipsised');
        sideNavFullModeItems.fadeIn();
        $(this).fadeOut();
    });


    //hide popover on click outside
    $(document).on('click', function (e) {
        $('[data-toggle="popover"],[data-original-title]').not('[data-popover-no-auto-hide]').each(function () {
            if (!$(this).is(e.target) && $(this).has(e.target).length === 0 && $('.popover').has(e.target).length === 0
                && $(e.target).parents('.datepicker-container').length === 0) {
                //(($(this).popover('hide').data('bs.popover') || {}).inState || {}).click = false  // fix for BS 3.3.6
            }
        });
    });

    var changeDirection = function (dir, align) {
        // Wrap block tags.
        this.selection.save();
        this.html.wrap(true, true, true, true);
        this.selection.restore();

        // Get blocks.
        var elements = this.selection.blocks();

        // Save selection to restore it later.
        this.selection.save();

        for (var i = 0; i < elements.length; i++) {
            var element = elements[i];
            if (element !== this.$el.get(0)) {
                $(element)
                    .css('direction', dir)
                    .css('text-align', align)
                    .removeClass('fr-temp-div');
            }
        }

        // Unwrap temp divs.
        this.html.unwrap();

        // Restore selection.
        this.selection.restore();
    };

    if (typeof FroalaEditor !== 'undefined') {
        FroalaEditor.DefineIcon('rightToLeft', { NAME: 'long-arrow-right', template: 'font_awesome_5' });
        FroalaEditor.RegisterCommand('rightToLeft', {
            title: 'راست چین',
            focus: true,
            undo: true,
            refreshAfterCallback: true,
            callback: function () {
                changeDirection.apply(this, ['rtl', 'right']);
            }
        });

        FroalaEditor.DefineIcon('leftToRight', { NAME: 'long-arrow-left', template: 'font_awesome_5' });
        FroalaEditor.RegisterCommand('leftToRight', {
            title: 'چپ چین',
            focus: true,
            undo: true,
            refreshAfterCallback: true,
            callback: function () {
                changeDirection.apply(this, ['ltr', 'left']);
            }
        });

        FroalaEditor.LANGUAGE['fa'].translation["Characters"] = "تعداد کارکتر";

        FroalaEditor.LANGUAGE['fa'].translation["Word Paste Detected"] = "کپی از نرم افزار مایکروسافت ورد";
        FroalaEditor.LANGUAGE['fa'].translation["The pasted content is coming from a Microsoft Word document. Do you want to keep the format or clean it up?"] = "متن از نرم افزار مایکروسافت ورد کپی شده است. آیا می خواهید استایل را پاک کنید یا تبدیل کنید؟<br/><strong class='alarm alarm-warning'>توجه: به دلیل استایل های متفاوت نرم افزار مایکروسافت ورد ممکن است برخی از  تبدیلات استایل به درستی انجام نشود. از اینرو در صورت انتخاب تبدیل استایل لازم است صحت متن آورده شده را بررسی کنید.</strong>",
            FroalaEditor.LANGUAGE['fa'].translation["Keep"] = "تبدیل استایل";
        FroalaEditor.LANGUAGE['fa'].translation["Clean"] = "پاک کردن استایل";

        FroalaEditor.LANGUAGE['fa'].translation["More Misc"] = "بیشتر";
        FroalaEditor.LANGUAGE['fa'].translation["More Paragraph"] = "بیشتر";
        FroalaEditor.LANGUAGE['fa'].translation["More Rich"] = "بیشتر";
        FroalaEditor.LANGUAGE['fa'].translation["More Text"] = "بیشتر";
        FroalaEditor.LANGUAGE['fa'].translation["Misc"] = "متفرقه";

        FroalaEditor.DEFAULTS.htmlAllowedAttrs.push('is-currency');
    }

    $(window).resize(updateBodyContentHeight).trigger('change');

    $(document).on('mousemove', function (event) {
        var max_x = get_body_content_max_x();

        if (event.pageX < max_x) {
            $('#page-wrapper').css('pointer-events', 'auto');
        } else {
            $('#page-wrapper').css('pointer-events', 'none');
        }
    });

    $(document).on('touchstart', function (event) {
        var max_x = get_body_content_max_x();

        var hit_body = false;
        for (var i = 0; i < event.touches.length; i++) {
            if (event.touches[i].pageX < max_x) {
                hit_body = true;
                break;
            }
        }

        if (hit_body) {
            $('#page-wrapper').css('pointer-events', 'auto');
        } else {
            $('#page-wrapper').css('pointer-events', 'none');
        }
    });

    $(document).on('click', function (event) {
        $('.dropdown-menu').filter(function () {
            return !$(this).is(":hover");
        }).slideUp('fast');
        fix_rich_tables_width();
    });


    $(document).on('paste', '.paste-image', function (event) {
        var items = (event.clipboardData || event.originalEvent.clipboardData).items;
        var blob = null;
        for (var i = 0; i < items.length; i++) {
            if (items[i].type.indexOf("image") === 0) {
                blob = items[i].getAsFile();
            }
        }
        if (blob) {
            var reader = new FileReader();
            reader.onload = function (event) {
                $('#pasted-image .modal-body').empty();
                $('#pasted-image .modal-body').append('<img style="max-width: 700px;" src="' + event.target.result + '" />');
                $('#pasted-image input[type=file]')[0].files = dataURItoFile(event.target.result);
                $('#pasted-image').scan();
                $(".tooltip").tooltip("hide");
                $("#pasted-image").modal();
            };
            reader.readAsDataURL(blob);
        }
    });

    //dwt
    if (typeof pageload === 'function') {
        pageonload();
    }

    if (typeof TableExport === "function") {
        TableExport.prototype.typeConfig.date.assert = function (value) {
            return false;
        };
        TableExport.prototype.typeConfig.number.assert = function (value) {
            return false;
        };
    }
    if (window.hasAccessToSparseMode) {
        $.contextMenu({
            selector: '.office-action-btn,.card-header',
            callback: function (key, options) {
                if (key === "SparseModeSetting") {
                    let target = options.$trigger.closest('[name]');
                    let key = target.attr("name");
                    let workspace = options.$trigger.closest("[sparse-mode-workspace]").attr("sparse-mode-workspace");
                    let url = `/Documents/ModifySparseModeSetting?key=${key}&workspace=${workspace}`;
                    try_ajax_request(null, $(this), event, url, 'post');
                    if (window.isSparseMode) {
                        target.slide_up_and_remove();
                    }

                    target.attr('data-is-sparse-mode-omitted', target.attr("data-is-sparse-mode-omitted") === "True" ? "False" : "True");
                }
            },
            build: function ($trigger) {
                let items = {};
                let isSparseModeOmitted = $trigger.closest("[data-is-sparse-mode-omitted]").attr('data-is-sparse-mode-omitted');

                if (isSparseModeOmitted === "True")
                    items["SparseModeSetting"] = { name: "نمایش در حالت ساده", icon: "fal fa-alien" }
                else
                    items["SparseModeSetting"] = { name: "عدم نمایش در حالت ساده", icon: "fas fa-alien" }

                return { items };
            },
            zIndex: 1041
        });

        $.contextMenu({
            selector: '.side-nav .nav-item[intvalue]',
            callback: function (key, options) {
                if (key === "OpenInNewTab") {
                    window.open(options.$trigger.find('a').attr('href'));
                } else if (key === "SparseModeSetting") {
                    let key = options.$trigger.attr("name");
                    let workspace = options.$trigger.closest("[id]").attr("id");
                    let url = `/Documents/ModifySparseModeSetting?key=${key}&workspace=${workspace}`;
                    try_ajax_request(null, $(this), event, url, 'post');
                    if (window.isSparseMode && options.$trigger.attr("data-is-sparse-mode-omitted") === "False") {
                        $(this).slide_up_and_remove();
                    }

                    options.$trigger.attr('data-is-sparse-mode-omitted', options.$trigger.attr("data-is-sparse-mode-omitted") === "True" ? "False" : "True");
                }
            },
            build: function ($trigger, e) {
                let items = { "OpenInNewTab": { name: "باز شدن در تب جدید", icon: "fas fa-browser" } }
                let isSparseModeOmitted = $trigger.closest("[data-is-sparse-mode-omitted]").attr('data-is-sparse-mode-omitted');
                if (window.hasAccessToSparseMode) {
                    if (isSparseModeOmitted === "True")
                        items["SparseModeSetting"] = { name: "نمایش در حالت ساده", icon: "fal fa-alien" }
                    else
                        items["SparseModeSetting"] = { name: "عدم نمایش در حالت ساده", icon: "fas fa-alien" }
                }
                return { items }
            },
            zIndex: 1041
        });
    }

    fix_rich_tables_width();

    update_side_bar_tooltips();

    $('.sidebar-background-container span').on('click', function () {
        $(this).parent().find('span').removeClass('active');
        $(this).addClass('active');

        $('body').attr('data-side-bar-brightness-mode', $(this).attr('data-brightness-mode'));
        $('body').attr('data-side-bar-has-image', $(this).attr('data-has-image'));

        try_ajax_request(null, $(this), null, '/Users/ChangeSidebarBackground?SidebarBackground=' + $(this).data("enum"), 'post', true, false, false, false, false);

        $('ul.side-nav').css('background', $(this).data('background'));
    });

    $(document).scan();

    apply_auto_show_notifications();
    updateSidebarCompactMode();

    setInterval(function () {
        if (typeof introJs !== 'undefined') {
            if (introJs && introJs.instances) {
                for (var key in introJs.instances) {
                    if (introJs.instances[key] && introJs.instances[key]._currentStep != null) {
                        introJs.instances[key].refresh();
                    }
                }
            }
        }
    }, 1000);

    initialize_account_top_bar();

    if (typeof registerHelpHintFeatureNameProviders !== "undefined") {
        registerHelpHintFeatureNameProviders("inputs", function () {
            return [...new Set($('input,select,textarea').filter('[name]').toArray().map(x => 'input_' + $(x).attr('name')))];
        });
    }
});

function fix_rich_tables_width() {
    $('table[rich-table-name]:visible').each(function (i, table) {
        var $table = $(table);
        var row_width = $table.find('thead tr').width();

        if ($table.width() > row_width) {
            $table.css('display', 'table');
        } else if ($table.parent().width() + 10 < row_width) {
            $table.css('display', 'block');
        }
    });
}

function fold_icon_event_handler() {
    var isChildsCollapsed = $(this).hasClass('glyphicon-chevron-up-anm');
    var current = $(this).parents('li').next();

    var shouldScroll = false;
    var lastChild = current;
    while (current) {
        if (current.hasClass('sub-item') || current.hasClass('content-item')) {
            lastChild = current;
            if (isChildsCollapsed) {
                shouldScroll = true;
                current.sideBarItemDisplayToggle(true);
            } else {
                current.sideBarItemDisplayToggle(false);
            }
        } else {
            break;
        }

        current = current.next();
    }
    if (shouldScroll) {
        scrollSideBarToElement(lastChild[0]);
    }

    if (isChildsCollapsed) {
        $(this).removeClass('glyphicon-chevron-up-anm');
        $(this).addClass('glyphicon-chevron-down-anm');
    } else {
        $(this).removeClass('glyphicon-chevron-down-anm');
        $(this).addClass('glyphicon-chevron-up-anm');
    }

    update_side_bar_scroll_status();
}

function update_side_bar_scroll_status() {
    $('.side-nav').toggleClass('has-scroll-bar', $('.side-nav').has_scroll_bar());
    setTimeout(function () {
        $('.side-nav').toggleClass('has-scroll-bar', $('.side-nav').has_scroll_bar());
    }, 300);
}

function get_body_content_max_x() {
    var body_content = $('.body-content');
    if (body_content.length > 0) {
        var rect = $('.body-content')[0].getBoundingClientRect();

        if (typeof rect.x === 'undefined') {
            return rect.right;
        } else {
            return rect.x + rect.width;
        }
    }
    return window.innerWidth;
}

function trigger_richtable_ajaxs(form, clicked_element, event, form_url, form_method, is_async, ignore_form_data, replace_state, richtable_name, change_url, useBusyIndicator) {
    var request_id = generate_request_id();
    try_ajax_request(form, clicked_element, event, form_url + '&request_id=' + request_id, form_method, is_async, ignore_form_data, replace_state, change_url, useBusyIndicator);

    return request_id;
}

function try_ajax_request(form, clicked_element, event, form_url, form_method, is_async, ignore_form_data, replace_state, change_url, use_busy_indicator, custom_data, formData) {
    is_async = typeof is_async === 'undefined' ? true : is_async;
    form_method = typeof form_method === 'undefined' ? 'post' : form_method;
    ignore_form_data = typeof ignore_form_data === 'undefined' ? false : ignore_form_data;
    replace_state = typeof replace_state === 'undefined' ? false : replace_state;
    change_url = typeof change_url === 'undefined' ? true : change_url;
    use_busy_indicator = typeof use_busy_indicator === 'undefined' ? true : use_busy_indicator;
    window.ajaxs = typeof window.ajaxs === 'undefined' ? {} : ajaxs;

    var formaction = form_url || $(clicked_element).attr("formaction") || $(form).attr("action");
    var formmethod = $(clicked_element).attr("formmethod") || $(form).attr("method") || form_method;
    formmethod = formmethod.toLowerCase();

    var return_value = null;
    var ajax_matched = false;

    for (var url in window.ajaxs) {
        if (formaction.split('?')[0].endsWith(url) || formaction.split('?')[0].startsWith(url)) {
            ajax_matched = true;
            return_value = send_ajax(event, window.ajaxs[url].before, ignore_form_data, formmethod, form, use_busy_indicator, clicked_element, formaction, url, is_async, window.ajaxs[url].error
                , change_url, replace_state, window.ajaxs[url].success, {}, window.ajaxs[url].beforeSend, custom_data, window.ajaxs[url].showErrorAsGrowlMessage, formData);
            break;
        }
    }

    if (!ajax_matched && formmethod === 'post' && !$(form).hasClass("non-ajax")) {
        var before_method = null;
        var error_method = null;
        var beforeSend = null;
        var showErrorAsGrowlMessage = null;
        var success = null;

        for (url in window.ajax_posts) {
            if (formaction.split('?')[0].endsWith(url) || formaction.split('?')[0].startsWith(url)) {
                before_method = window.ajax_posts[url].before;
                error_method = window.ajax_posts[url].error;
                beforeSend = window.ajax_posts[url].beforeSend;
                success = window.ajax_posts[url].success;
                showErrorAsGrowlMessage = window.ajax_posts[url].showErrorAsGrowlMessage;

                break;
            }
        }

        success = success || default_ajax_post_success;

        return_value = send_ajax(event, before_method, ignore_form_data, formmethod, form, use_busy_indicator, clicked_element, formaction, formaction, is_async, error_method
            , false, false, success, { "ajax-post": "true" }, beforeSend, custom_data, showErrorAsGrowlMessage, formData);
    }

    return return_value;
}

window.request_progress_id = -1;
window.request_progress_initialized = false;

window.request_progress_forms = {}; // form_id -> progress_bar_holder
//TODO: remove from request_progress_forms

function initialize_request_progress() {
    if (typeof signalR === "undefined") {
        return;
    }

    if (request_progress_initialized) {
        return;

        //TODO: check if connection is not ready recreate it
    }
    request_progress_initialized = true;


    var connection = new signalR.HubConnectionBuilder().withUrl("/requestProgressHub")
        .withAutomaticReconnect({
            nextRetryDelayInMilliseconds: retryContext => {
                return Math.random() * 3000;
            }
        })
        .build();
    connection.on("UpdateProgress", function (formId, precentage) {
        var progress_bar_holder = window.request_progress_forms[formId];
        progress_bar_holder.css("--prog", precentage + "%");
    });

    connection.start().then(function () {

        window.request_progress_connection_id = connection.connectionId;
    }).catch(function (err) {
        return console.error(err.toString());
    });
}

function default_ajax_post_success(data) {
    window.location.href = data.destinationUrl;
}

var to_be_removed_params = [
    "rich_table",
    "cause",
    "request_id",
    "all_pages",
    "filter_picklist_count_for",
    "rich-table-column-analysis-for",
    "rich_table_current_to",
    "rich_table_show_all_more"
    //"rich_table_total_count"
];

function send_ajax(event, before_method, ignore_form_data, formmethod, form, use_busy_indicator, clicked_element, formaction, url, is_async, error_method, change_url, replace_state, success_method, additional_headers, beforeSend, custom_data, showErrorAsGrowlMessage, formData) {
    if (typeof profiling_init !== 'undefined') {
        var profilerProfile = profiling_init(arguments.callee.name);
    }

    var hasFrame = $(form).is('[target]');

    try {
        if (!hasFrame) {
            event && event.preventDefault();
        }

        if (before_method) {
            var before_result = before_method();

            if (before_result === false) {
                return false;
            }
        }

        if (typeof event !== 'undefined' && event && event.type === 'submit' && !clicked_element.is('[type=submit]:visible')) {
            var submit_buttons = clicked_element.closest('form').find('[type=submit]:visible');
            if (submit_buttons.length > 0) {
                clicked_element = submit_buttons.first();
            } else {
                submit_buttons = clicked_element.closest('form').find('button[type=button]:visible');
                if (submit_buttons.length > 0) {
                    clicked_element = submit_buttons.first();
                }
            }
        }

        formData = formData || (ignore_form_data || form === null ? '' : formmethod === 'get' ? $(form).serialize() : new FormData(form instanceof jQuery ? form.get(0) : form));
        var busy_indicator = null;
        var winker = null;

        if (use_busy_indicator && clicked_element) {
            if (clicked_element.is('.busy-indicator-winker, .card, .show-more-button, .change-font, .initial-is-folded') || url === "/ModifySparseModeSetting") {
                winker = clicked_element;
            } else {
                winker = clicked_element.is('tr') ? clicked_element : clicked_element.parents('.filter-popover').length > 0 ? $('') : clicked_element.closest('td,th');
            }

            if (winker.length > 0) {
                winker.addClass('busy');
            } else {
                var busy_indicator_holder = clicked_element.attr('data-busy-indicator-holder') || clicked_element.closest('[data-busy-indicator-holder]').attr('data-busy-indicator-holder');
                busy_indicator = get_busy_indicator().hide().fadeIn();
                if (busy_indicator_holder === undefined) {
                    busy_indicator.insertAfter(clicked_element.is('select.select2-hidden-accessible') ? clicked_element.next() : clicked_element);
                } else {
                    if (busy_indicator_holder.startsWith('after:')) {
                        busy_indicator.insertAfter(clicked_element.closest('[data-busy-indicator-holder]').find(busy_indicator_holder.substr(6)));
                    } else {
                        $('#' + busy_indicator_holder).prepend(busy_indicator).addClass('active');
                    }
                }
            }
            $(document.body).addClass('cursor-busy');
            $(clicked_element).addClass('cursor-busy');
        }

        $(clicked_element).addClass('ajax-busy');

        if (!window.last_offline_check || new Date() - window.last_offline_check > 500) {
            window.last_offline_check = new Date();
            setTimeout(function () {
                Offline.check();
            }, initialDelayForStartCheckOfflineInMiliseconds);
        }

        if (!$(clicked_element).hasClass('dont-make-disable')) {
            $(clicked_element).prop('disabled', true);
        }

        var hasProgress = false;

        if (formmethod === 'post' && clicked_element) {
            initialize_request_progress();

            if (window.request_progress_connection_id) {
                hasProgress = true;
                $(clicked_element).css("--prog", "0%");

                var formId = Math.floor(Math.random() * 100000);
                window.request_progress_forms = {};
                window.request_progress_forms[formId] = clicked_element;
                var connectionId = window.request_progress_connection_id;
                additional_headers["X-fi-rpci"] = formId + "connectionId" + connectionId;
                setTimeout(function () {
                    if ($(clicked_element).css("--prog") === '0%') {
                        $(clicked_element).css("--prog", "5%");
                    }
                }, 10);
            }
        }

        if (hasFrame) {
            var frame = $(`iframe[name=${$(form).attr('target')}]`);

            if (frame.length > 0) {
                var frameDoc = frame[0].contentDocument || frame[0].contentWindow.document;
                frameDoc.removeChild(frameDoc.documentElement);

                frame.on('load', function () {
                    remove_busy_indicator(use_busy_indicator, busy_indicator, winker, busy_indicator_holder, clicked_element);
                });
            }
        } else {
            var jqXHR = $.ajax({
                url: formaction,
                matched_url: url,
                beforeSend: function (request, settings) {
                    for (var key in additional_headers) {
                        request.setRequestHeader(key, additional_headers[key]);
                    }
                    beforeSend && beforeSend(request, settings);
                },
                type: formmethod,
                data: formData,
                dataType: "json",
                async: is_async,
                cache: false,
                processData: false,
                contentType: false,
                error_method: error_method,
                clicked_element: clicked_element,
                busy_indicator: busy_indicator,
                winker: winker,
                use_busy_indicator: use_busy_indicator,
                busy_indicator_holder: busy_indicator_holder,
                form: form,
                original_event: event,
                custom_data: custom_data,
                showErrorAsGrowlMessage: showErrorAsGrowlMessage
            }).always(function (data, textStatus, jqXHR) {
                if (textStatus === 'error' && data.status === 0) {
                    if (hasProgress) {
                        $(clicked_element).css("--prog", "0%");
                    }
                    return;
                }

                if (window.bypass_ajax_post_action) {
                    // debug purposes
                    return;
                }

                remove_busy_indicator(this.use_busy_indicator, this.busy_indicator, this.winker, this.busy_indicator_holder, clicked_element);

                if (formmethod === 'get' && change_url) {
                    var query = get_query_from_url(window.location.href);
                    var query2 = get_query_from_url(formaction);
                    var query3 = get_query_from_url('?' + formData);

                    to_be_removed_params.forEach(function (entry) {
                        delete query2[entry];
                    });

                    update_dict(query, query2);
                    update_dict(query, query3);
                    query_string = query_to_query_string(query);

                    if (replace_state) {
                        history.replaceState('', '', get_address(window.location.href) + query_string);
                    } else {
                        history.pushState({}, '', get_address(window.location.href) + query_string);
                    }
                }

                if (textStatus === 'success') {
                    if (hasProgress) {
                        $(clicked_element).css("--prog", "95%");
                    }

                    if (typeof success_method !== 'undefined') {
                        success_method.call(this, data, textStatus, jqXHR);
                    }

                    if (data && data.GrowlMessages) {
                        var growlMessage = JSON.parse(data.GrowlMessages);

                        growlMessage.forEach(function (growlMessage, i) {
                            show_message(growlMessage["Content"], {
                                type: senseNumberToCssClass(growlMessage["Sense"]),
                                delay: growlMessage["Delay"]
                            });
                        });
                    }

                    if (data && data.OpenInNewTabUrl) {
                        tryOpenInNewTab(data.OpenInNewTabUrl);
                    }

                    if (hasProgress) {
                        setTimeout(function () {
                            $(clicked_element).css("--prog", "100%");
                        }, 10);
                    }

                } else if (textStatus !== 'abort') {
                    if (hasProgress) {
                        $(clicked_element).css("--prog", "0%");
                    }

                    jqXHR = data;
                    data = jqXHR.responseJSON;

                    handle_ajax_error.call(this, data, jqXHR.status, jqXHR.statusCode(), jqXHR.responseText);
                }
            });

            if (is_async) {
                return jqXHR;
            } else {
                is_ok = jqXHR.status === 200;
                return is_ok;
            }
        }
    } finally {
        if (typeof profiling_init !== 'undefined') {
            profiling_end(profilerProfile);
        }
    }
}

function remove_busy_indicator(use_busy_indicator, busy_indicator, winker, busy_indicator_holder, clicked_element) {
    if (use_busy_indicator && !window.dont_remove_bs) {
        if (typeof winker !== 'undefined' && winker && winker.length > 0) {
            winker.removeClass('busy');
        } else {
            if (typeof busy_indicator !== 'undefined' && busy_indicator) {
                busy_indicator.remove();
            }
        }
        if (typeof busy_indicator_holder !== 'undefined' && !busy_indicator_holder.startsWith('after:')) {
            $('#' + busy_indicator_holder).removeClass('active');
        }

        $(document.body).removeClass('cursor-busy');
        $(clicked_element).removeClass('cursor-busy');
    }

    $(clicked_element).removeClass('ajax-busy').prop('disabled', false);
}

function get_busy_indicator() {
    return $(
        '<svg viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg" class="busy-indicator">                                         ' +
        '    <g>                                                                                                                       ' +
        '        <circle cx="250" cy="250" r="30" />                                                                                   ' +
        '        <circle cx="250" cy="250" r="30" />                                                                                   ' +
        '        <circle cx="250" cy="250" r="30" />                                                                                   ' +
        '        <circle cx="250" cy="250" r="30" />                                                                                   ' +
        '        <circle cx="250" cy="250" r="30" />                                                                                   ' +
        '        <circle cx="250" cy="250" r="30" />                                                                                   ' +
        '        <circle cx="250" cy="250" r="30" />                                                                                   ' +
        '        <circle cx="250" cy="250" r="30" />                                                                                   ' +
        '    </g>                                                                                                                      ' +
        '    <defs>                                                                                                                    ' +
        '        <filter id="shadowed-goo">                                                                                            ' +
        '            <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="10" />                                             ' +
        '            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />      ' +
        '            <feGaussianBlur in="goo" stdDeviation="3" result="shadow" />                                                      ' +
        '            <feColorMatrix in="shadow" mode="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 -0.2" result="shadow" />' +
        '            <feOffset in="shadow" dx="1" dy="1" result="shadow" />                                                            ' +
        '            <feComposite in2="shadow" in="goo" result="goo" />                                                                ' +
        '            <feComposite in2="goo" in="SourceGraphic" result="mix" />                                                         ' +
        '        </filter>                                                                                                             ' +
        '        <filter id="goo">                                                                                                     ' +
        '            <feGaussianBlur in="SourceGraphic" result="blur" stdDeviation="10" />                                             ' +
        '            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />      ' +
        '            <feComposite in2="goo" in="SourceGraphic" result="mix" />                                                         ' +
        '        </filter>                                                                                                             ' +
        '    </defs>                                                                                                                   ' +
        '</svg>'
    );
}

function tryOpenInNewTab(url) {
    var newTab = window.open(url, '_blank');

    if (!newTab || newTab.closed || typeof newTab.closed === 'undefined') {
        location.href = url;
    }
}

function go_back() {
    window.history.back();
}

function get_parameter_by_name(name, default_value, url) {
    default_value = typeof default_value === 'undefined' ? null : default_value;

    if (!url) url = window.location.href;
    name = name.replace(/[\[\]]/g, "\\$&");
    var regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
        results = regex.exec(url);
    if (!results) return default_value;
    if (!results[2]) return '';
    return decodeURIComponent(results[2].replace(/\+/g, " "));
}

function handle_ajax_error(data, status, statusCode, responseText) {
    var message = "";
    var message_is_error = true;

    if (data) {
        if (data.type === "ModelError") {
            message = jQuery.map(data.errors, function (e, i) {
                var message = e.message.join(", ").replaceAll('\\\\n', '<br/>');
                if (e.key) {
                    add_validation_error([{
                        key: e.key,
                        message: message
                    }]);
                    return message;
                } else {
                    return message;
                }
            }).join("<br/><br/>");

            if (this.error_method) {
                this.error_method(data);
            }
        } else if (data.type === "UnhandledException") {
            message = (data.message === '' ? '' : data.message + "\n\nDetails:\n") + data.details;
        } else if (data.type === "Unauthorized") {
            message = data.message;
        } else {
            message = "Unknown Ajax error type";
        }

        message_is_error = !(data.isWarning === true);
    } else {
        if (statusCode === 403) {
            message = "شما اجازه دسترسی به این بخش را ندارید";
        } else if (statusCode === 401) {
            message = "شما از سیستم خارج شده اید. در حال انتقال به صفحه ورود...";

            setTimeout(function () {
                window.location.replace(window.autoRedirectToLoginLink + "?ReturnUrl=" + window.location.pathname);
            }, 4000);
        } else if (statusCode === 429) {
            message = "تعداد درخواست های ارسالی بیش از حد مجاز شده است. لطفا پس از 15 دقیقه دوباره امتحان کنید";
        } else {
            message = responseText || "Unknown error";
        }
    }

    $(this.form).find('[name=dntCaptchaRefreshButton]').click();

    console.log("error while getting " + this.url);
    console.log("status: " + status);
    console.log("responseText: " + responseText);
    console.log("message: " + message);

    if (this.showErrorAsGrowlMessage) {
        show_message(message, { type: 'danger', delay: 10000 });
    } else {
        add_message_to_message_container(message, message_is_error ? 'danger' : 'warning', $(this.clicked_element));
    }
}

function add_message_to_message_container(message, messageClass, clicked_element, doScroll) {
    doScroll = typeof doScroll === 'undefined' ? true : doScroll;

    if (clicked_element.length > 0) {
        messagesContainer = clicked_element.parents('form,.ajax-messages-container').first().find('.messages-container:first');
    } else {
        return;
    }

    if (messagesContainer.length === 0) {
        messagesContainer = $('#messagesContainer');
        if (messagesContainer.length === 0) {
            var parent_modal = clicked_element.parents('.modal');
            if (parent_modal.length > 0) {
                messagesContainer = $('<div class="messages-container"></div>');
                parent_modal.find('.modal-body').prepend(messagesContainer);
            } else {
                messagesContainer = $('<div class="messages-container"></div>');
                $('.body-content>hr:first').after(messagesContainer);
            }
        }
    }

    var message_container = $('<div class="alert alert-' + messageClass + ' in"><button type="button" class="close" aria-label="close">&times;</button>' + message.replaceAll('\n', '<br/>') + '</div>');

    if (!window.no_animation) {
        message_container.hide().appendTo(messagesContainer).fadeIn()
    } else {
        message_container.appendTo(messagesContainer);
    }

    message_container.on("click", "button.close", function () {
        if (!window.no_animation) {
            $(this).parent().animate({ opacity: 0 }, window.no_animation ? 0 : 400).slideUp('slow');
        } else {
            $(this).parent().remove();
        }
    });

    if (doScroll) {
        if (clicked_element.parents('.modal').length === 0) {
            if ($('#page-wrapper').length > 0) {
                var scrollTarrget = $('#page-wrapper');
            } else {
                scrollTarrget = $('.container.box');
            }

        } else {
            scrollTarrget = clicked_element.parents('.modal');
        }
        scrollTarrget.animate({
            scrollTop: scrollTarrget[0].scrollTop + message_container[0].getBoundingClientRect().top - 70
        }, window.no_animation ? 0 : 700);
    }
}

$.expr[':'].attrCaseInsensitive = function (node, stackIndex, properties) {
    var args = properties[3].split(',').map(function (arg) {
        return arg.replace(/^\s*["']|["']\s*$/g, '');
    });
    return typeof $(node).attr(args[0]) !== 'undefined' && $(node).attr(args[0]).toLowerCase() === args[1].toLowerCase();
};

function add_validation_error(errors) {
    for (var i = 0; i < errors.length; i++) {
        var element = $('span:attrCaseInsensitive(data-valmsg-for, "' + errors[i].key + '")');

        if (element.length == 0) {
            element = $('span:attrCaseInsensitive(data-valmsg-for, "' + errors[i].key + 'UI")')
        }

        element.html('');
        element.append($('<span>' + errors[i].message + '</span>'));
    }
}

function GetFilterPickListCount(dis, value) {
    var table = $(dis).parents('table');
    var richTableName = table.attr('rich-table-name');
    var controllerName = table.attr('data-controller');
    var propertyName = $(dis).attr('name');
    var column = window.state.findRichtablColumn(richTableName, propertyName);
    var saved_filter = column.filter;
    column.filter = value;
    var picklistCountFor = propertyName + "$" + value;
    sendAjaxRequest(controllerName, dis, richTableName, 'GetFilterPickListCount', picklistCountFor, false, false);
    column.filter = saved_filter;
}

function GetCoulmnAnalysis(dis, clickedElement) {
    if ($(dis).hasClass('has-analysis-data')) {
        return false;
    } else {
        var table = $(dis).parents('table');
        var richTableName = table.attr('rich-table-name');
        var controllerName = table.attr('data-controller');
        var propertyName = $(dis).attr('name');
        var column = window.state.findRichtablColumn(richTableName, propertyName);
        var saved_filter = column.filter;
        sendAjaxRequest(controllerName, clickedElement, richTableName, 'GetColumnAnalysis', "", false, true, undefined, propertyName);
        column.filter = saved_filter;
    }
}

function attachScanner(jTarget) {
    detachScanner();
    jTarget.children('button').fadeOut()
        .promise().done(function () {
            $('#scanner-wrapper').appendTo(jTarget);
        });
}

function detachScanner() {
    var placeholder = $('#scanner-wrapper').parent('.scanner-placeholder');
    if (placeholder.length === 0) {

        var scannerWrapper = $('#scanner-wrapper').closest('.form-group').find('input[type=file]');
        if (scannerWrapper.length > 0) {
            scannerWrapper[0].files = getImagesInBuffer();
        }
        $('#scanner-wrapper').parent().children('button').fadeIn();
        if (typeof (DWObject) != "undefined") {
            DWObject.RemoveAllImages();
        }
        $('#scanner-wrapper').detach().appendTo('.scanner-placeholder');
    }
}

(function ($) {
    //fix select2 in modal in firefox not typeable bug
    var oldSelect2 = jQuery.fn.select2;
    jQuery.fn.select2 = function () {
        if (arguments.length === 1 && typeof arguments[0] === 'object' && typeof arguments[0].dropdownParent === 'undefined') {
            var modalParent = jQuery(this).parents('.modal').first();
            if (modalParent.length > 0) {
                arguments[0].dropdownParent = modalParent;
            }
        }
        return oldSelect2.apply(this, arguments);
    };

    $.fn.deepestChild = function () {
        if ($(this).children().length === 0)
            return $(this);

        var $target = $(this).children(),
            $next = $target;

        while ($next.length) {
            $target = $next;
            $next = $next.children();
        }

        return $target;
    };

    $.fn.make_scrollable = function (duration, padding) {
        $(this).find('a.scrollable').pageScroll({
            scroller: '#page-wrapper',
            speed: window.no_animation ? 0 : 500,
            offset: -80,
            willScroll: function (opts) {
                var clickable = opts.target.find('.clickable');
                if (clickable && clickable.hasClass('card-collapsed')) {
                    clickable.trigger('click');
                } else {
                    window.scroll_state = 1;
                }
            },
            didScroll: function (opts) {
                scroll_to_card_if_need(opts.target.get(0));
                $('.content-item').removeClass('active');
                $('.side-nav li a[href="#' + opts.target.get(0).id + '"]').parents('li').first().addClass('active');
            }
        });
    };


    $.fn.slide_down_row = function (duration, padding) {
        padding = typeof padding === 'undefined' ? 5 : padding;
        duration = typeof duration === 'undefined' ? 600 : duration;

        if ($(this).find('td>div,th>div').length === 0) {
            $(this).find('td,th').wrapInner('<div />');
        }

        $(this).hide()
            .children('td,th')
            .css('padding', 0)
            .css('border-width', 0)
            .children('div')
            .slideUp(0)
            .parent().parent()
            .css('display', '')
            .children()
            .css('border-width', 1)
            .animate({ padding: padding }, { duration: duration, queue: false })
            .children()
            .slideDown(duration - 200);

        $(this).find('.card-header').slideDown();
        $(this).find('.card-header.card-collapsed').click();

        return this;
    };

    $.fn.slide_up_row = function (remove, duration) {
        remove = typeof remove === 'undefined' ? false : remove;
        duration = typeof duration === 'undefined' ? 400 : duration;

        if ($(this).find('td>div,th>div').length === 0) {
            $(this).find('td,th').wrapInner('<div />');
        }

        $(this).children('td,th')
            .css('border-width', 0)
            .animate({
                padding: 0
            }, { duration: duration, queue: true })
            .children()
            .slideUp(duration, function () {
                remove ? $(this).parents('tr').first().remove() :
                    $(this).parents('tr').first().hide();
            });

        $(this).find('.card-header').slideUp().not('.card-collapsed').click();

        return this;
    };

    $.fn.slide_toggle_row = function (duration, padding) {
        if ($(this).css('display') === 'none') {
            $(this).slide_down_row(duration, padding);
        } else {
            $(this).slide_up_row(duration);
        }

        return this;
    };

    $.fn.nextNot = function (selector) {
        var next = $(this).next();
        while (next.length > 0) {
            if (!next.is(selector)) {
                return next;
            }
            next = next.next();
        }
        return $('');
    };

    $.fn.apply_clickable = function () {
        $(this).find('.clickable').off('click').click(function (event) {
            if ($(this).hasClass('clickable') && !$(event.target).hasClass('not-clickable') && !$(event.target).parents().hasClass('not-clickable')) {
                clickOnClickable(this, event);
            }
        });
    };

    $.fn.make_filter_column = function () {
        $(this).find('.filter-column').popover({
            html: true,
            placement: function () {
                var icon = this.$element;
                return $(icon).attr('is-enum') === "true" ? 'bottom' : 'top';
            },
            offset: 10,
            template: '<div class="popover filter-popover" role="tooltip"><div class="arrow"></div><h3 class="popover-header"></h3><div class="popover-body"></div></div>',
            content: function () {
                var name = $(this).attr('name');
                var type = $(this).attr('data-type');

                var pickList = "";
                var newOption = "";
                if (type === 'datetime') {
                    var show_time = $(this).attr('data-show-time');

                    if (show_time && show_time !== false) {
                        popover_type = 'date';
                    } else {
                        popover_type = 'datetime';
                    }
                } else if (type === "boolean") {
                    if (typeof $(this).attr('true-translate') !== typeof undefined) {
                        $(document).find('.true-label').text($(this).attr('true-translate'));
                    }
                    if (typeof $(this).attr('false-translate') !== typeof undefined) {
                        $(document).find('.false-label').text($(this).attr('false-translate'));
                    }
                    if ($(this).attr('nullable-boolean') !== "true") {
                        $(document).find('.null-input').css('cssText', 'display:none !important');
                        $(document).find('.null-input').prop('disabled', true);
                        $(document).find('.null-label').css('display', 'none');
                    }
                    popover_type = 'boolean';
                } else if (type === "int32" || type === "uint32" || type === "double" || type === "decimal" || type === "int64" || type === "uint64") {
                    popover_type = 'int';
                } else if (type === "object") {
                    popover_type = 'object';

                    var currentFilter = $(this).attr('data-filter-value');
                    if (currentFilter) {
                        var parts = currentFilter.split('#');
                        newOption = "<option selected='selected' value='" + parts[0] + "'>" + parts[1] + "</option>";
                    }
                } else if (type === "object-multiple") {
                    popover_type = 'object-multiple';
                } else if ($(this).attr('is-picklist')) {
                    popover_type = 'picklist';
                    var values = $(this).attr('data-picklist-values').split(',');
                    var counts = $(this).attr('data-picklist-counts') != undefined ? $(this).attr('data-picklist-counts').split(',') : [];

                    var dataAttr = $(this).attr('data-filter-value');
                    var data = [''];
                    if (dataAttr)
                        data = dataAttr.split('_');
                    for (var i = 0; i < values.length; i++) {
                        item = values[i];
                        Count = counts[i];
                        itemValue = item.includes('#') ? item.split('#')[1] : item;
                        itemName = item.includes('#') ? item.split('#')[0] : item;
                        isChecked = jQuery.inArray(itemValue, data) !== -1 ? 'checked="checked"' : '';
                        itemList = '<li class="list-group-item filter-popover-list"> ' +
                            '<input name="filter_value_checkbox" class="checkbox li-input" type="checkbox" value="" ' + isChecked + ' style="width:auto !important;" /> ' +
                            '<label class="control-label">item-name</label> ' +
                            '<div class="picklist-row-count"></div> ' +
                            '</li>';
                        itemList = itemList.replace('item-name', itemName);
                        itemList = itemList.replace('value=""', 'value="' + itemValue + '"');
                        if (Count == undefined)
                            GetFilterPickListCount($(this), itemValue);
                        else
                            itemList = itemList.replace('<div class="picklist-row-count"></div>', '<div class="picklist-row-count">' + Count + '</div>');
                        pickList += itemList;
                    }
                } else {
                    popover_type = 'string';
                }

                var popover = $($(this).data('bs.popover').tip);
                popover.css('z-index', 1040 + window.popover_counter);
                popover.attr('data-busy-indicator-holder', 'after:[type=submit]');
                window.popover_counter += 1;

                var rich_table_name = $(this).closest('[rich-table-name]').attr('rich-table-name');
                popover.attr('rich-table-name', rich_table_name);

                switch (popover_type) {
                    case "string":
                        PlaceFilterPopoverStringType();
                        break;
                    case "boolean":
                        PlaceFilterPopoverBooleanType();
                        break;
                    case "int":
                        PlaceFilterPopoverIntType();
                        break;
                    case "date":
                        PlaceFilterPopoverDateType();
                        break;
                    case "datetime":
                        PlaceFilterPopoverDatetimeType();
                        break;
                    case "picklist":
                        PlaceFilterPopoverPicklistType();
                        break;
                    case "object":
                        PlaceFilterPopoverObjectType();
                        break;
                    case "object-multiple":
                        PlaceFilterPopoverObjectMultipleType();
                        break;
                    default:
                    // code block
                }

                var result = $($("#filter-popover-body-" + popover_type).html()
                    .replace('<li></li>', pickList).replace('<option></option>', newOption).replace('class-name=""', 'class-name="' + $(this).attr('class-name') + '"'));

                result.addClass('popover-' + popover_type);

                result.find('[name=rich_table]').val($(this).parents('[rich-table-name]').first().attr('rich-table-name'));
                result.find('[name=filter_key]').val(name).attr('name', 'filter_key');
                result.find('[name=filter_value]').val($(this).attr('data-filter-value') || '').attr('name', 'filter_value');
                result.find('[name=filter_fromUI]').attr('id', 'filter_from_' + name).val($(this).attr('data-filter-from') || '').attr('value', result.find('[name=filter_fromUI]').val()).removeClass('initialized');
                result.find('[name=filter_toUI]').attr('id', 'filter_to_' + name).val($(this).attr('data-filter-to') || '').attr('value', result.find('[name=filter_toUI]').val()).removeClass('initialized');
                result.find('[name=filter_from]').val($(this).attr('data-filter-from-alt') || result.find('[name=filter_from]').val()).attr('name', 'filter_from');
                result.find('[name=filter_to]').val($(this).attr('data-filter-to-alt') || result.find('[name=filter_to]').val()).attr('name', 'filter_to');
                result.find('[name=filter_value_checkbox]').attr('name', 'filter_value');

                return result;
            }
        }).on('shown.bs.popover', function () {
            var popover = $($(this).data('bs.popover').tip);

            popover.addClass('popover-' + $(this).attr('data-type'));

            if (popover.find('.search-box-filter-popover').length === 0) {
                popover.find('[name^=filter_value]').focus().select();
                popover.find('[name^=filter_fromUI]').focus().select();
            }
            if ($(this).attr('data-type') === "int32") {
                var value = $(this).attr('data-filter-value');
                var from = $(this).attr('data-filter-from');
                var to = $(this).attr('data-filter-to');
                if (value !== undefined) {
                    $(this).parent().find('.filter-popover').find('.slider').prop('checked', false);
                    $(this).parent().find('.value-input').val(value);
                } else if (from !== undefined || to !== undefined) {
                    $(this).parent().find('.filter-popover').find('.slider').find('input').prop('checked', true);
                    $(this).parent().find('.from-input').val(from);
                    $(this).parent().find('.toward-input').val(to);
                }
            }
            if ($(this).attr('data-type') === "boolean") {
                popover.find('.false-input').val('0');
                popover.find('.true-input').val('1');
                popover.find('.null-input').val('-1');
                if ($(this).attr('data-filter-value') !== undefined) {
                    var values = $(this).attr('data-filter-value').split('_');
                    if (values.includes("0")) {
                        popover.find('.false-input').prop('checked', true);
                    }
                    if (values.includes("1")) {
                        popover.find('.true-input').prop('checked', true);
                    }
                    if (values.includes("-1")) {
                        popover.find('.null-input').prop('checked', true);
                    }
                }
            }
            if ($(this).attr('data-type') === "object" || $(this).attr('data-type') === "object-multiple") {
                var select = popover.find('select');

                var rich_table_name = $(this).closest('[rich-table-name]').attr('rich-table-name');
                popover.attr('rich-table-name', rich_table_name);

                var query = get_query_from_url();
                query["rich_table"] = rich_table_name;
                query["request_id"] = generate_request_id();
                query["cause"] = 'GetFilterObjectList';
                query["columnName"] = select.closest('form').find('[name=filter_key]').val();

                var controller = $(this).closest('table[rich-table-name]').data('controller');
                form_url = get_address_without_controller() + '/' + controller + '/GetRichTable' + query_to_query_string(query);

                select.select2({
                    ajax: {
                        delay: 250,
                        url: form_url,
                        data: function (params) {
                            return {
                                textToSearch: params.term,
                            };
                        }
                    },
                    minimumInputLength: 0,
                    dir: "rtl",
                    dropdownCssClass: 'filter-object-select-dropdown',
                    language: {
                        noResults: function () {
                            return "موردی یافت نشد";
                        },
                        searching: function () {
                            return 'در حال جستجو ...';
                        },
                        inputTooShort: function () {
                            return 'لطفا حروف بیشتری وارد کنید';
                        },

                        //TODO: remove after updating to 4.0.6
                        errorLoading: function () {
                            return 'در حال جستجو ...';
                        }
                    }
                }).apply_select_animation().select2('open');

                if ($(this).attr('data-type') === "object") {
                    select.val(select.find('option').attr('value'));
                } else {
                    var init_value = $(this).data('filter-value');
                    if (init_value) {
                        init_value.split(',').forEach(function (v, i) {
                            var parts = v.split('#');
                            select.append(new Option(parts[1], parts[0], true, true));
                        });
                    }
                }
            }

            popover.find('.search-box-filter-popover').focus().select();
            popover.scan();
        });

        $('.rich-table-column-analysis.has-analysis-data').each(function (i, element) {
            $(element).removeClass('has-analysis-data');
        })
    };

    $.fn.make_rich_table = function () {
        $(this).find('table[rich-table-name]').not('.initialized, [disable-initial-load="true"]').each(function (i, element) {
            var table = window.state.getRichTable(this);
            table.initialize(this, element);
        });
    };

    $.fn.make_filter_by = function (master) {

        var normalizeFilterByName = function (name) {
            return name.replace(".", "_").replace("[", "_").replace("]", "_");
        }

        var slave = $(this);
        $(master).change(function () {
            var masterValue = $(master).is('select') ? (this.selectedOptions[0] ? this.selectedOptions[0].value : null) : $(master).val();
            var slaveValue = slave.find(":selected")[0] ? slave.find(":selected")[0].value : null;


            if (slave.is('select[data-ajax-url]')) {
                slaveFilterByValue = slave.attr('filter-by-' + normalizeFilterByName(master.attr('name')));
                if (slaveFilterByValue == masterValue) {
                    return;
                }
            }

            slave.find('option').each(function (i, j) {
                if (j.getAttribute('group') === masterValue || j.getAttribute('group') === '') {
                    $(j).show().removeClass('hide').removeAttr('hidden');
                } else {
                    if (j.getAttribute('value') === slaveValue) {
                        slave.val('').trigger('change');
                    }
                    $(j).hide().addClass('hide');
                }
            });
            if (slave.find('option[group="' + masterValue + '"][value="' + slaveValue + '"]').length > 0) {
                slave.val(slaveValue).trigger('change');
            }

            var available_options = slave.find('option').not('.hide').not('[value=""]');
            if (available_options.length === 1 && slave.data("val-required")) {
                slave.val(available_options.get(0).value).trigger('change');
            }

            if ($(this).attr('name')) {
                slave.attr("filter-by-" + normalizeFilterByName($(this).attr('name')), masterValue);
            }
        }).trigger("change");
    };

    $.fn.remove_filter = function (master) {
        $(this).find('option').each(function (i, j) {
            $(j).show().removeClass('hide');
        });
    };

    $.fn.show_popover = function (text, type) {
        type = typeof type === 'undefined' ? 'default' : type;

        $(this).popover({
            placement: 'top',
            trigger: 'manual',
            html: true,
            title: ''
        });
        var popover = $(this).data('bs.popover');
        popover.options.content = '<button type="button" id="close" class="close" onclick="close_popover(event)">&times;</button><span class="text-' + type + '">' + text + '</span>';
        $(this).popover('show');
    };

    $.fn.has_scroll_bar = function () {
        return this.length > 0 && this.get(0).scrollHeight > this.innerHeight();
    };

    $.fn.off_and_on = function (event_name, handler) {
        return this.off(event_name).on(event_name, handler);
    };

    $.fn.off_and_on_and_trigger = function (event_name, handler) {
        return this.off(event_name).on(event_name, handler).trigger(event_name);
    };

    $.fn.off_and_on = function (event_name, selector, handler) {
        return this.off(event_name).on(event_name, selector, handler);
    };

    $.fn.intro_on = function (event_name, handler) {
        window.intro_on.push({
            key: this,
            value: event_name
        });
        return $(this).on(event_name, handler);
    }

    $.fn.scan = scan;

    function scan() {
        if (typeof Chart !== 'undefined') {
            Chart.defaults.font.family = "Yekan";
        }

        if (typeof profiling_init !== 'undefined') {
            var profilerProfile = profiling_init(arguments.callee.name);
        }
        try {
            set_url_params();

            $(this).apply_clickable();
            $(this).make_filter_column();
            $(this).make_rich_table();

            $(this).find("[name-force]").attr("name", function () {
                return $(this).attr('name-force');
            });

            $(this).find('.rich-table-group>i,.rich-table-group-title').off('click').on('click', function () {
                var group = $(this).closest('.rich-table-group');
                group.toggleClass('folded');
                var table_container = group.find('.rich-table-container');
                table_container.find('tr').each(function () {
                    $(this).slide_toggle_row();
                });
                table_container.find('.pagination-container,.rich-table-settings-card').slideToggle();

                $('.for-rich-table-group').removeClass('active');
                if (!group.hasClass('folded')) {
                    $('.for-rich-table-group a[href="#' + group.find('.rich-table-group-title').attr('data-title') + '"]').parent().addClass('active');
                }
            });

            $('[rich-table-name] th .rich-table-column-analysis').each(function (index, element) {
                $(element).tooltip({
                    container: 'body',
                    html: true,
                    title: '<div class="rich-table-column-analysis-container"></div>',
                    template: '<div class="tooltip column-analysis" role="tooltip"><div class="arrow"></div><div class="tooltip-inner"></div></div>',
                    trigger: 'hover click'
                }).on('inserted.bs.tooltip', function () {
                    var $this = $(this);

                    var tooltip = $(get_bootstrap_tooltip_element_from_target(this));
                    var container = tooltip.find('.rich-table-column-analysis-container');

                    if (!$this.data('column-analysis')) {
                        GetCoulmnAnalysis($(element), container);
                    } else {
                        var content = $this.data('column-analysis');
                        container.html(content);
                    }
                });
                ;
            });

            if (typeof initCards !== 'undefined') {
                initCards(this);
            }

            $(this).findSelf('.add-currency-separetor').off_and_on_and_trigger('keyup.add-currency-separetor change.add-currency-separetor', function (e) {
                this.value = add_currency_separator(this.value);
            });

            $(this).find('.workflow-row .entity-change-log').each(function () {
                var oldText = $(this).attr('old') || '',
                    newText = $(this).attr('new') || '';

                if ($(this).hasClass('string')) {
                    var diff = Diff.diffChars(oldText, newText);

                    var oldValueSpan = $('<span class="old"></span>');
                    for (var i = 0; i < diff.length; i++) {
                        part = diff[i];
                        if (part.added) {
                            continue;
                        }

                        var span = $('<span>' + part.value + '</span>').addClass(part.removed ? 'removed' : '');
                        $(oldValueSpan).append(span);
                    }

                    var newValueSpan = $('<span class="new"></span>');
                    for (i = 0; i < diff.length; i++) {
                        part = diff[i];
                        if (part.removed) {
                            continue;
                        }

                        span = $('<span>' + part.value + '</span>').addClass(part.added ? 'added' : '');
                        $(newValueSpan).append(span);
                    }

                    $(this).append(oldValueSpan).append('<i class="fal fa-arrow-left"></i>').append(newValueSpan);
                }
            });

            $(this).find('input[data-select-time]').not('.initialized').not('[disabled]').not('[readonly]').each(function () {
                $(this).addClass('initialized');
                var id = $(this).attr('id');
                var selectTime = $(this).attr('data-select-time') === "true";
                var selectSecond = $(this).attr('data-select-second') === "true";
                var timeOnly = $(this).attr('data-time-only') === "true";
                var defaultValue = $(this).val();

                var uniuqId = $(this).attr('unique-id');
                var altSelector = '[unique-id=' + uniuqId + '].date-time-alt';
                var alt = $(altSelector);
                var alt_default_value = alt.val();
                if (defaultValue) {
                    var date = new Date(parseInt(alt_default_value));
                    var isoGregorgian = date.toISOString();
                    $(this).val(isoGregorgian);
                }
                var calendarTypeValue = 'persian';
                if (!window.usePersianCalendar) {
                    calendarTypeValue = 'gregorian';
                }

                $(this).persianDatepicker({
                    calendarType: calendarTypeValue,
                    timePicker: {
                        enabled: selectTime
                    },
                    altField: altSelector,
                    altFormat: 'u',
                    altFieldFormatter: function (unixDate) {
                        if (unixDate < 1679430600000) { // 1402/1/2 00:01:01
                            return unixDate;
                        } else {
                            // -210 is correct
                            var offset = new Date().getTimezoneOffset();

                            return unixDate - ((offset + 210) * 60000);
                        }
                    },
                    observer: false,
                    autoClose: true,
                    initialValueType: calendarTypeValue,
                    inputDelay: 0,
                    calendar: {
                        "persian": {
                            "locale": "fa",
                            "showHint": true,
                            "leapYearMode": "algorithmic"
                        },
                        "gregorian": {
                            "locale": "en",
                            "showHint": true
                        }
                    },
                    onlyTimePicker: timeOnly,
                    format: timeOnly ? ("HH:mm" + (selectSecond ? ':ss' : '')) : (selectTime ? 'YYYY/MM/DD HH:mm' + (selectSecond ? ':ss' : '') : 'YYYY/MM/DD'),
                    responsive: true,
                    openDelay: 0,
                    onSelect: function () {
                        // we dont trigger 'change' event on altField or UI field here as it start a circular chain
                        $(this.model.options.altField).trigger('date-change');
                    }, onSet: function () {
                        $(this.model.options.altField).trigger('change');
                    }
                });

                $(this).on("change", function () {
                    var val = $(this).val().trim();
                    if (val === '') {
                        alt.val('');
                        return;
                    }
                    var parts = val.split(' ');
                    var dateParts = [];
                    var timeParts = [];

                    if (parts.length === 2) {
                        dateParts = parseDate(parts[0]);
                        timeParts = parseTime(parts[1]);
                    } else if (parts.length === 1) {
                        dateParts = parseDate(parts[0]);
                        timeParts = [12, 0, 0];
                    } else {
                        return;
                    }

                    if (dateParts.length !== 3 || timeParts.length !== 3) {
                        return;
                    }

                    $(this).data('datepicker')["setDate"](dateParts.concat(timeParts));
                    //$(this).data('datepicker')["hide"]();
                });

                $(this).on("focusout", function () {
                    if (this.tabPressed) {
                        $(this).data('datepicker')["hide"]();
                    }
                });

                $(this).keydown(function (e) {
                    var keyCode = e.keyCode || e.which;
                    this.tabPressed = keyCode === 9 ? true : false;
                }).focus(function () {
                    this.tabPressed = false;
                });

                if (defaultValue === '') {
                    $(this).val('');
                    alt.val('');
                }

                //fix bug of datepicker when time is presents
                if (defaultValue.includes(" ")) {
                    var pd = $(this).data('datepicker');
                    pd.setDate(parseInt(alt_default_value));
                }
            });

            $(this).find('input[data-max-allowed-size]').change(function () {
                var sum = 0;
                for (var i = 0; i < this.files.length; i++) {
                    sum += this.files[i].size;
                }

                var isOk = true;
                var message = "";
                var element = $(this);

                var containsTiff = false;
                var containsPdf = false;
                var allowedExtensions = element.attr('accept').split(',');
                var isRequired = element.attr('data-val-required') !== undefined;

                for (i = 0; i < this.files.length; i++) {
                    var fileName = this.files[i].name;
                    var extension = getExtensionFromFileName(fileName);

                    if (!allowedExtensions.includes(extension)) {
                        isOk = false;
                        message = "فرمت فایل انتخاب شده مجاز نیست";
                        break;
                    }

                    if (extension === '.tiff' || extension === '.tif') {
                        containsTiff = true;
                    }
                    if (extension === '.pdf') {
                        containsPdf = true;
                    }
                }

                if (isOk) {
                    if (sum === 0 && element.is(':visible') && isRequired) {
                        isOk = false;
                        message = element.attr('data-empty-error');
                    }
                }

                if (isOk) {
                    var maxAllowedSize = element.attr('data-max-allowed-size');
                    if (sum > maxAllowedSize) {
                        isOk = false;
                        message = element.attr('data-excced-error');
                    }
                }

                if (isOk) {
                    var maxAllowedSizeForAPage = element.attr('data-max-allowed-size-for-a-page');
                    for (i = 0; i < this.files.length; i++) {
                        fileName = this.files[i].name;
                        extension = getExtensionFromFileName(fileName);
                        if (extension === '.tiff' || extension === '.tif' || extension === '.pdf') {
                            continue;
                        }

                        if (this.files[i].size >= maxAllowedSizeForAPage) {
                            isOk = false;
                            message = element.attr('data-excced-error-for-a-page') + ": " + fileName;

                            break;
                        }
                    }

                }

                if (isOk) {
                    var filePagesCount = {};
                    element.data('file-pages-count', filePagesCount);

                    if (containsTiff || containsPdf) {
                        for (i = 0; i < this.files.length; i++) {
                            fileName = this.files[i].name;
                            extension = getExtensionFromFileName(fileName);

                            if (extension === '.tiff' || extension === '.tif') {
                                filePagesCount[fileName] = -1;
                                countTiffPages(element, i, sum);
                            } else if (extension === '.pdf') {
                                filePagesCount[fileName] = -1;
                                countPdfPages(element, i, sum);
                            } else {
                                filePagesCount[fileName] = 1;
                            }
                        }

                        updateFileInputErrorStatus(element, false);
                    } else {
                        for (i = 0; i < this.files.length; i++) {
                            fileName = this.files[i].name;
                            filePagesCount[fileName] = 1;
                        }

                        checkFileInputMaxAllowedSizePerPage(element, this.files.length, sum);
                    }

                    return;
                }

                updateFileInputErrorStatus(element, isOk, message);
            });

            $(this).find('select[filter-by],select[filter-by-exact]').each(function () {
                var filter_exact = $(this).attr('filter-by-exact');
                if (filter_exact) {
                    var filter_by = $(this).closest('.filter-by-context,html').find('[name="' + filter_exact + '"]');
                } else {
                    var filter = $(this).attr('filter-by');

                    var name = $(this).attr('name');
                    var namePrefixEndIndex = name.lastIndexOf('.');
                    var namePrefix = namePrefixEndIndex === -1 ? "" : name.substr(0, namePrefixEndIndex) + '.';

                    filter_by = $(this).closest('.filter-by-context,html').find('[name="' + namePrefix + filter + '"]');
                }

                $(this).make_filter_by(filter_by);
            });

            $(this).find('.fold-icon').off('click').on('click', fold_icon_event_handler);

            $(this).find('[data-bind-from]').each(function (index, element) {
                var target = $(element).attr('data-bind-from');

                $('[Name="' + target + '"]').on('change', function () {
                    $(element).val($(this).val());
                });
            });

            $(this).find('.detail-part,.details-row').slide_up_row(false, 0);

            $(this).find('.btn-square-text').textfill({
                maxFontPixels: 14
            });

            $(this).find('.select-all-items').on('click', function () {
                var isSelectAllChecked = $(this)[0].checked;
                $(this).closest('form').find('input[type="checkbox"]').not('.select-all-items').each(function (index, element) {
                    $(element)[0].checked = isSelectAllChecked;
                    $(element).toggleClass('is-checked');
                });
            });

            $(this).find('.select-all-items').closest('form').find('input[type="checkbox"]').not('.select-all-items').each(function (index, element) {
                $(element).on('click', function (e) {
                    $(element).toggleClass('is-checked');
                    var isChecked = $(this)[0].checked,
                        selectAllItem = $(this).closest('form').find('.select-all-items');

                    if (isChecked) {
                        if ($(this).closest('form').find('input[type="checkbox"]').not('.select-all-items').length === $(this).closest('form').find('input[type="checkbox"].is-checked').not('.select-all-items').length) {
                            $(selectAllItem)[0].indeterminate = false;
                            $(selectAllItem)[0].checked = true;
                        } else {
                            $(selectAllItem)[0].indeterminate = true;
                        }
                    } else {
                        if ($(this).closest('form').find('input[type="checkbox"].is-checked').not('.select-all-items').length === 0) {
                            $(selectAllItem)[0].indeterminate = false;
                            $(selectAllItem)[0].checked = false;
                        } else {
                            $(selectAllItem)[0].indeterminate = true;
                        }
                    }
                });
            });

            $(document).on('click', '.toggle-list-data', function (e) {
                e.stopPropagation();
                var td_list = $(this).parent().find('.hidden-list-data');
                $(td_list).fadeIn(400, function () {
                    $(this).removeClass('hidden-list-data');
                });
                $(this).hide();
                addDragulaFunctionality($(this).parent().get());
            });

            $(this).find('a').off('click').on('click', function (e) {
                var href = $(this).attr('href');
                if (typeof href !== 'undefined') {
                    var query = get_query_from_url(window.location.href);
                    var query2 = get_query_from_url(href);
                    //Todo delete this line
                    delete query2["request_id"];
                    update_dict(query, query2);

                    form_url = get_address(href) + query_to_query_string(query);
                    var table = "";

                    if ($(this).parents('[rich-table-name]').length > 0) {
                        if ($(this).hasClass('tr-link')) {
                            if (/*!$(this).closest('tr').hasClass('clickable') &&*/ !e.ctrlKey) {
                                e.preventDefault();
                            }
                        }

                        table = $(this).parents('[rich-table-name]');

                        var controller = table.data("controller");
                        if (controller) {
                            form_url = get_address_without_controller() + '/' + controller + '/' + form_url;
                        }
                    }
                    if (href.startsWith("GetRichTable")) {
                        trigger_richtable_ajaxs(null, $(this), e, form_url, 'get', undefined, undefined, undefined, table.attr('rich-table-name'));
                    } else {
                        try_ajax_request(null, $(this), e, form_url, 'get');
                    }
                } else {
                    var next_fold_icon = $(this).next('.fold-icon');
                    if (next_fold_icon.length !== 0)
                        next_fold_icon.click();
                }

                $(this).blur();
            });

            $(this).findSelf('.show-more-button').on('click', function (e) {
                var query = get_query_from_url(window.location.href);

                var name = $(this).attr('rich-table-name');
                query["rich_table"] = name;
                query["rich_table_current_to"] = $(this).attr('current-to');
                query["rich_table_show_all_more"] = e.ctrlKey;

                form_url = 'GetRichTable' + query_to_query_string(query);

                trigger_richtable_ajaxs(null, $(this), e, form_url, 'get', undefined, undefined, true, name);
            });

            $(this).findSelf('.dynamic-list-form-group:not(.no-border):not(.fold-btn-added)').each(function (i, v) {
                var btn = $('<i class="dynamic-list-fold-btn glyphicon glyphicon-chevron-down-anm" onclick="toggle_form_group_fold(this)">');
                $(v).prepend(btn);

                $(v).addClass('fold-btn-added');
            });

            $(this).find('[data-show-when]').each(function (e) {
                var slave = $(this);
                var attribute_value = $(this).attr('data-show-when');
                var show_whens = attribute_value.split(',');

                $.each(show_whens, function (index, show_when) {
                    var parts = show_when.split(':');
                    var masterElementName = parts[0].split('@');
                    var masterSelector = '.card,form,.popover,.show-when-context,.dynamic-list-item';
                    if (slave.parents('.show-when-context') !== undefined && slave.parents('.show-when-context').length > 0) {
                        masterSelector = '.show-when-context';
                    }

                    var master = slave.closest(masterSelector).find('[name="' + masterElementName[0] + '"]').not('[type=hidden][value=false]');
                    var relatedMasters = [];
                    if (show_whens.length > 1) {
                        $.each(show_whens, function (index, show_when) {
                            var relatedParts = show_when.split(':');
                            var relatedMaster = slave.parents('.card,form,.popover')
                                .find('[name="' + relatedParts[0] + '"]');
                            relatedMasters.push(relatedMaster);
                        });
                    }

                    var conditionForSelect = parts[1].split('|');
                    var makeDisabale = $(slave).attr('make-disable') !== undefined;
                    var useAnimation = $(slave).attr('use-animation') != 'false';

                    if (master.attr('type') === 'radio') {
                        master.change(function () {
                            if (this.checked) {
                                if (this.value === parts[1]) {
                                    if (slave.is('.scanner')) {
                                        attachScanner(slave);
                                    }
                                    animatableToggle(slave, true, useAnimation);
                                    if (makeDisabale) {
                                        $(slave).findSelf('[name]').prop('disabled', false);
                                    }
                                } else {
                                    animatableToggle(slave, false, useAnimation);
                                    if (makeDisabale) {
                                        $(slave).findSelf('[name]').prop('disabled', true);
                                    }

                                    if (slave.is('.scanner')) {
                                        if (slave.has('#scanner-wrapper').length > 0) {
                                            detachScanner();
                                        }

                                        slave.closest('.form-group')
                                            .find('input[type=file]')[0].files = getADataTransfer().files;
                                    }
                                }
                            }
                        }).trigger('change');
                    }
                    if (master.is('select')) {
                        master[0].continueTriggeringRelatedMasters = true;
                        master[0].relatedSlaves = [];
                        master.change(function (e) {
                            var selectCondition = false;
                            $.each(conditionForSelect, function (index, condition) {
                                var not = condition[0] === '!';
                                var itemToCheck = master.val();
                                if (masterElementName.length !== 1) {
                                    itemToCheck = master[0].selectedOptions[0].attributes.item(masterElementName[1]).value;
                                }
                                selectCondition = selectCondition ||
                                    (not ? itemToCheck !== condition.slice(1) : itemToCheck === condition);
                            });

                            var commonSlave = $.grep(slave,
                                function (el) {
                                    return $.inArray(el, e.target.relatedSlaves) !== -1;
                                });

                            var nonCommonSlave = $.grep(slave,
                                function (el) {
                                    return $.inArray(el, e.target.relatedSlaves) === -1;
                                });

                            if (selectCondition) {
                                animatableToggle($(nonCommonSlave), true, useAnimation);
                                if (makeDisabale) {
                                    $(slave).findSelf('[name]').prop('disabled', false);
                                }
                            } else {
                                animatableToggle($(nonCommonSlave), false, useAnimation);
                                if (makeDisabale) {
                                    $(slave).findSelf('[name]').prop('disabled', true);
                                }
                            }

                            if (selectCondition) {
                                $.each(commonSlave, function (index, commonSlaveElement) {
                                    if ($(commonSlaveElement).is(":hidden")) {
                                        animatableToggle($(nonCommonSlave), true, useAnimation);
                                        if (makeDisabale) {
                                            $(slave).findSelf('[name]').prop('disabled', false);
                                        }
                                    }
                                });
                            }

                            $.each(relatedMasters, function (index, relatedMaster) {
                                if (relatedMaster.length > 0 && relatedMaster[0] !== e.target && e.target.continueTriggeringRelatedMasters) {
                                    relatedMaster[0].relatedSlaves = slave;
                                    relatedMaster[0].continueTriggeringRelatedMasters = false;
                                    relatedMaster.change();
                                    relatedMaster[0].relatedSlaves = [];
                                    relatedMaster[0].continueTriggeringRelatedMasters = true;
                                }
                            });

                        }).trigger('change');
                    }
                    if (master.attr('type') === 'checkbox') {
                        master.filter('[type=checkbox]').change(function () {
                            if ($(this).prop("checked") == true) {
                                if (parts[1] === 'checked') {
                                    $(slave).removeClass('hide-by-show-when-' + this.name);
                                    if (!($(slave).attr('class') || '').split(' ').some(function (c) {
                                        return c.startsWith('hide-by-show-when-');
                                    })) {
                                        animatableToggle($(slave), true, useAnimation);
                                    }
                                } else {
                                    if (!($(slave).attr('class') || '').split(' ').some(function (c) {
                                        return c.startsWith('hide-by-show-when-');
                                    })) {
                                        animatableToggle($(slave), false, useAnimation);
                                    }
                                    $(slave).addClass('hide-by-show-when-' + this.name);
                                }
                            } else {
                                if (parts[1] === 'checked') {
                                    if (!($(slave).attr('class') || '').split(' ').some(function (c) {
                                        return c.startsWith('hide-by-show-when-');
                                    })) {
                                        animatableToggle($(slave), false, useAnimation);
                                    }
                                    $(slave).addClass('hide-by-show-when-' + this.name);
                                } else {
                                    $(slave).removeClass('hide-by-show-when-' + this.name);
                                    if (!($(slave).attr('class') || '').split(' ').some(function (c) {
                                        return c.startsWith('hide-by-show-when-');
                                    })) {
                                        animatableToggle($(slave), true, useAnimation);
                                    }
                                }
                            }
                            $(slave).find('input').trigger('change');
                        });
                        // Suppress animation on the initial trigger to prevent FOUC
                        var _prevNoAnimation = window.no_animation;
                        window.no_animation = true;
                        master.filter('[type=checkbox]').trigger('change');
                        window.no_animation = _prevNoAnimation;

                        if (makeDisabale) {
                            master.change(function () {
                                if (this.checked) {
                                    if (parts[1] === 'checked') {
                                        $(slave).findSelf('[name]').prop('disabled', false);
                                    } else {
                                        $(slave).findSelf('[name]').prop('disabled', true);
                                    }
                                } else {
                                    if (parts[1] === 'checked') {
                                        $(slave).findSelf('[name]').prop('disabled', true);
                                    } else {
                                        $(slave).findSelf('[name]').prop('disabled', false);
                                    }
                                }
                            }).trigger('change');
                        }
                    }
                });
            });

            $(this).find('.required-mark[inif]').each(function (e) {
                var inif = new InifContext($(this), $(this).attr('inif'));

                inif.bindClassToTarget("active");
            });

            $(this).find('.scanner button').on('click', function () {
                attachScanner($(this).parent());
            });

            if ($(this).scan_app) {
                $(this).scan_app();
            }

            $(this).findSelf('.slider').off('click').on('click', function (e) {
                var checkBoxes = $(this).find('input[type=checkbox]');
                if (checkBoxes.prop('disabled') !== true) {
                    checkBoxes.prop("checked", !checkBoxes.prop("checked")).trigger('change');
                }

                e.preventDefault();
            });

            $(this).findSelf('.slider').keypress(function (e) {
                if (e.keyCode === 0 || e.keyCode === 32) {
                    e.preventDefault();
                    $(this).click();
                }
            });

            $('[calendar-item-detail-mode=Modal] .item-in-calendar [data-toggle]').on('click', function () {
                if (!$("body").find("#show_calendar_item_details_modal").length) {
                    var modal = $('<div class="modal fade" id="show_calendar_item_details_modal" role="dialog">' +
                        '<div class="modal-dialog default modal-lg">' +
                        '<div class="modal-content">' +
                        '<div class="modal-body">' +
                        '</div>' +
                        '<div class="modal-footer">' +
                        '<button type="button" class="btn btn-light" data-dismiss="modal">بستن</button>' +
                        '</div>' +
                        '</div>' +
                        '</div >' +
                        '</div >');
                    modal.scan();
                }

                var title = $(this).attr('data-title');
                $("#show_calendar_item_details_modal .modal-body").html(title).scan();

                $("#show_calendar_item_details_modal").modal();

                event.stopPropagation();
            });

            initializeSelect2s(this);

            if (typeof intializeDefaultImageViewer === 'function') {
                intializeDefaultImageViewer(this);
            }

            $.uniqueSort($(this).find('.orderable').parent(':not(:has(.toggle-list-data))').get()).forEach(function (element) {
                addDragulaFunctionality($(element).get());
            });

            $(this).find("[data-max-char-show]").each(function () {
                var maxTextLength = $(this).data("max-char-show");
                if ($(this).text().length <= maxTextLength) {
                    return;
                }

                var linkToSeeMore = '<button class="button-like-link" onclick="open_show_multiline_text_modal(this, event)" data-html="true" data-toggle="tooltip" data-title="' + $(this).text() + '">...</button>';
                $(this).html($(this).text().substring(0, maxTextLength) + linkToSeeMore);
            });

            $(this).find("[data-show-multi-line-text]").on('click', function (event) {
                open_show_multiline_text_modal(this, event);
            });

            $(this).find("[data-show-sms-details]").on('click', function (event) {
                open_sms_details_modal(this, event);
            });

            if ($.validator && $.validator.unobtrusive) {
                var forms = $(this).find("form");

                forms.each(function (i, form) {
                    $.validator.unobtrusive.parse(form);
                });
            }

            if ($(this).find('#dwt_wrapper').length > 0 && typeof Dynamsoft !== 'undefined') {
                Dynamsoft.R();
            }

            //$(this).find('#dntCaptchaImg').each(function (index, element) {
            //    if (window.location.href.startsWith("https") && $(element).attr("src").startsWith("http:")) {
            //        $(element).attr("src", $(element).attr("src").replace("http", "https"));
            //    }
            //});

            if (typeof FroalaEditor !== 'undefined') {
                $.each($(this).find('textarea[data-rich-text=true]').not('[readonly],.initialized'), function (index, element) {
                    $(this).addClass('initialized');

                    var toolbarButtons = $(element).data('rich-text-toolbar-icons').split(',');
                    if ($(element).data('rich-text-add-insert-image-button') === true) {
                        toolbarButtons = toolbarButtons.push('|', 'insertImage');
                    }

                    if ($(element).attr('disable')) {
                        $(element).parent().css('pointer-events', 'none').css('opacity', '0.5');
                    }

                    var canKeepMSWordFormat = $(element).data('can-keep-msword-format');
                    var canKeepMSWordFontFamily = $(element).data('can-keep-msword-font-family');

                    var buttons = {
                        moreText: {
                            buttons: ['bold', 'italic', 'underline', 'strikeThrough', 'fontSize', 'subscript', 'superscript', 'inlineClass', 'inlineStyle', 'clearFormatting'],
                            align: 'left',
                            buttonsVisible: 5
                        },

                        moreParagraph: {
                            buttons: ['alignLeft', 'alignCenter', 'alignRight', 'alignJustify', 'formatOLSimple', 'formatOL', 'formatUL', 'leftToRight', 'rightToLeft', 'paragraphFormat', 'paragraphStyle', 'outdent', 'indent', 'quote'],
                            align: 'left',
                            buttonsVisible: 5
                        },

                        moreRich: {
                            buttons: ['insertTable', 'insertImage', 'specialCharacters', 'insertFile', 'insertVideo'],
                            align: 'left',
                            buttonsVisible: 2
                        },

                        moreMisc: {
                            buttons: ['undo', 'redo', 'fullscreen', 'selectAll', 'help', 'html'],
                            align: 'right',
                            buttonsVisible: 3
                        }
                    };

                    function removeButtonsIfShouldNotPresent(inputArray) {
                        for (var i = 0; i < inputArray.buttons.length; i++) {
                            var found = false;

                            for (var j = 0; j < toolbarButtons.length; j++) {
                                if (inputArray.buttons[i] === toolbarButtons[j]) {
                                    found = true;
                                    break;
                                }
                            }

                            if (!found) {
                                inputArray.buttons.splice(i, 1);
                                i--;
                            }
                        }
                    }

                    removeButtonsIfShouldNotPresent(buttons.moreText);
                    removeButtonsIfShouldNotPresent(buttons.moreParagraph);
                    removeButtonsIfShouldNotPresent(buttons.moreRich);
                    removeButtonsIfShouldNotPresent(buttons.moreMisc);

                    var wordStyleProps = ['font-family', 'font-size', 'background', 'color', 'width', 'text-align', 'vertical-align', 'background-color', 'padding', 'margin', 'height', 'margin-top', 'margin-left', 'margin-right', 'margin-bottom', 'text-decoration', 'font-weight', 'font-style', 'text-indent', 'border', 'border-.*'];

                    new FroalaEditor(element, {
                        imageUploadURL: '/FroalaApi/UploadImage',
                        imageMaxSize: window.maxAllowdedSizeForImageInRichText,
                        imageAllowedTypes: ['jpeg', 'jpg', 'png', 'gif', 'webp'],
                        language: 'fa',
                        placeholderText: $(element).attr('placeholder'),
                        toolbarButtons: buttons,
                        theme: 'dark',
                        pasteAllowedStyleProps: ['font-size', 'color', 'text-align', 'text-decoration'],
                        fileUploadURL: '/FroalaApi/UploadImage',
                        videoInsertButtons: ['videoBack', '|', 'videoByURL', 'videoEmbed'],
                        quickInsertButtons: ['embedly', 'table', 'ul', 'ol', 'hr'],


                        wordAllowedStyleProps: !canKeepMSWordFormat ? [] : canKeepMSWordFontFamily ? wordStyleProps : wordStyleProps.splice(1),
                        wordPasteModal: canKeepMSWordFormat,
                        wordPasteKeepFormatting: canKeepMSWordFormat
                    }, function (i, v) {
                        add_fr_element_name(this.$box);
                        $(this.$oel).data('froala', this);

                        var init_content = $(this.$oel).data('froala-init-content');
                        if (init_content) {
                            this.html.set(init_content);
                        }
                        $(this.$oel).trigger('richtext-load');
                    });

                    $(element).on('froalaEditor.image.error', function (e, editor, error, response) {
                        var $popup = editor.popups.get('image.insert');
                        var $layer = $popup.find('.fr-image-progress-bar-layer');
                        if (error.code === 5) {
                            $layer.find('h3').text('حجم تصویر بیش از حد مجاز (' + parseInt(window.maxAllowdedSizeForImageInRichText / 1024, 10) + ' کیلو بایت) می باشد.');
                        } else if (error.code === 6) {
                            $layer.find('h3').text('فرمت تصویر غیرمجاز می باشد. (فرمت های مجاز : ' + 'jpeg, jpg, png, gif, webp' + ')');
                        } else {
                            $layer.find('h3').text('خطایی رخ داده است');
                        }
                    });
                });

                $.each($(this).find('textarea[data-rich-text=true][readonly]').not('.initialized'), function (index, element) {
                    $(this).addClass('initialized');
                    new FroalaEditor(this, {
                        language: 'fa',
                        charCounterCount: false,
                        toolbarButtons: []
                    }, function (i, v) {
                        $(this.$oel).data('froala', this);
                        add_fr_element_name(this.$box);

                        var init_content = $(this.$oel).data('froala-init-content');
                        if (init_content) {
                            this.html.set('<div contenteditable="false">' + init_content + '</div>');
                        }
                        this.$box.addClass('readonly');
                        this.toolbar.hide();
                        this.edit.off();

                        $(this.$oel).trigger('richtext-load');
                    });
                });

                $(this).find('.fr-element.fr-disabled').css('user-select', 'text');

                $(this).find('.fr-toolbar [data-cmd="fullscreen"]').off('click').on('click', function (c) {
                    //$(this).parents('.modal').toggleClass('modal-fullscreen');
                });

                $(this).find('.fr-wrapper').click('a', function (event) {
                    if (event.target.tagName.toLowerCase() !== 'a')
                        return;
                    window.location.href = $(event.target).attr('href');
                });
            }

            $(this).find('.modal .file-input-source-selector[value=Scanner]').on('change', function (e) {
                if (this.checked) {
                    if (!$(this).closest('.modal-dialog').is('.modal-scanner')) {
                        $(this).closest('.modal-dialog').addClass('modal-scanner')
                            .closest('.modal').on('hidden.bs.modal', function () {
                                if ($(this).find('#scanner-wrapper').length > 0) {
                                    detachScanner();
                                }
                            });
                    }
                } else {
                    if ($(this).closest('.modal-dialog').is('.modal-scanner')) {
                        $(this).closest('.modal-dialog').removeClass('modal-scanner')
                            .closest('.modal').off('hidden.bs.modal');
                    }
                }
            }).trigger('change');

            $(this).findSelf('.office-action-modal [type=submit]').on('click', function () {
                var query_string = get_query_string();
                var form = $(this).closest('form');
                var action = get_url_without_query_string(form.attr('action')) + query_string;
                form.attr('action', action);
            });

            $(this).find('.scanner').closest('form').find('[type=submit]').on('click', function () {
                var form = $(this).closest('form');
                var populatedScanner = form.find('.file-input-source-selector[value=Scanner]:checked')
                    .closest('.form-group').find('.scanner').find('#scanner-wrapper');
                if (populatedScanner.length > 0) {
                    populatedScanner.closest('.form-group').find('input[type=file]')[0].files = getImagesInBuffer();
                }
            });

            $(this).find('input[type=file]').not("input[data-ignore-thumbnail=True]").not(".input-file-thumbnail-initialized").on('change', function (e) {
                var parent = $(this).parent();
                parent.find('.input-file-thumbnail').remove();
                parent.find('.preview-pdftype').remove();
                if (this.files) {
                    let sources = []
                    let self = this
                    $.each(this.files, function (index, value) {
                        if (value.type === 'image/jpeg' || value.type === 'image/jpg' || value.type === 'image/png' || value.type === 'image/bmp' || value.type === 'image/webp') {
                            var reader = new FileReader();
                            reader.addEventListener('load', function (e) {
                                var icon = document.createElement("img");
                                icon.setAttribute('class', 'input-file-thumbnail');
                                icon.setAttribute('src', e.target.result);
                                sources.push(e.target.result.toString());
                                icon.setAttribute('onclick', 'open_file_preview_modal(this)');
                                icon.setAttribute("data-index", `${index}`);
                                parent[0].append(icon);
                            });

                            reader.readAsDataURL(value);
                            if ($(self).data("files") === undefined) {
                                $(self).data("files", [...self.files]);
                                $(self).data("sources", sources);
                            }
                        }

                        if (value.type === 'application/pdf') {
                            pdfjsLib.GlobalWorkerOptions.workerSrc = '~' + url_prefix_auto_replace + '/lib/adel-static/lib/pdf.js/pdf.worker.js';
                            var reader = new FileReader();
                            reader.onload = async (result) => {
                                var icon = $("<canvas style='direction:ltr'></canvas>")[0];
                                icon.className = "preview-pdftype";
                                //icon.setAttribute('onclick', 'large_preview_pdftype(this)');
                                parent[0].append(icon);
                                var typeArray = new Uint8Array(result.target.result);
                                var loadingTask = pdfjsLib.getDocument(typeArray);
                                loadingTask.promise.then(function (pdf) {
                                    var pageNumber = 1;
                                    pdf.getPage(pageNumber).then(function (page) {
                                        var scale = 1.5;
                                        var viewport = page.getViewport({ scale: scale });
                                        icon.height = viewport.height;
                                        icon.width = viewport.width;
                                        page.render({
                                            canvasContext: icon.getContext('2d'),
                                            viewport: viewport
                                        });
                                    });

                                });
                            };

                            reader.readAsArrayBuffer(value);
                        }
                    });
                }
            }).addClass('input-file-thumbnail-initialized');

            $(this).findSelf('.dynamic-list-container:not(.initialized)').each(function (i, container) {
                container = $(container);

                container.on('click', '>.form-group .add-dynamic-list-item:not(.disabled)', function () {
                    add_dynamic_list_item(container, true);
                });

                container.on('click', '>.dynamic-list-items>.dynamic-list-item>.form-group>div>.remove-dynamic-list-item:not(.disabled)', function () {
                    remove_dynamic_list_item($(this), true);
                });

                first_item_to_remove = container.find('>.dynamic-list-items>.dynamic-list-item[make-disable-on-initialize]');
                if (first_item_to_remove.length === 1) {
                    remove_dynamic_list_item(first_item_to_remove, true);
                }

                container.addClass('initialized');

                container.find('>.dynamic-list-items>.dynamic-list-item').each(function (index, item) {
                    $(item).prepend('<span class="dynamic-list-index">' + (index + 1) + '</span>').attr('data-index', index);

                    container.trigger('dynamic-list:init-add', [$(item), null, false]);
                });

                container.trigger('dynamic-list:init');
            });

            for (var index in window.initializeHandlers) {
                window.initializeHandlers[index].call(this);
            }

            $(this).findSelf('.modal').each(function (i, v) {
                var id = $(this).attr('id');
                if (typeof id !== 'undefined') {
                    $('body>#' + id).remove();
                }
                $(this).appendTo('body');
            });

            var isAlreadyAdded = $('body>.scanner-placeholder').length > 0;
            if (isAlreadyAdded) {
                $(this).findSelf('.scanner-placeholder').not('body>.scanner-placeholder').remove();
            } else {
                $(this).findSelf('.scanner-placeholder').detach().appendTo('body');
            }

            $('.modal#show_calendar_item_details_modal').insertBefore('body .modal:first');

            $(this).find('[data-toggle=tooltip]').on('click', function () {
                setTimeout(function () {
                    $('.tooltip').scan();
                }, 500);
            });

            $(this).find('.nav .dropdown-menu').each(function (i, v) {
                $(this).appendTo('#wrapper');
            });

            $(this).find('input[number-string-length],[name=DNTCaptchaInputText]').on("keypress", function (event) {
                if (event.which < 48 || event.which > 57) {
                    if (event.which !== 13) {
                        //TODO:add message
                        $(this).tooltip({
                            title: 'فقط وارد کردن عدد مجاز است',
                            placement: 'top',
                            container: 'body',
                            delay: { "show": 250, "hide": 100 }
                        }).trigger('focus');
                        event.preventDefault();
                    }
                } else {
                    $(this).tooltip('dispose');
                }
            });

            $(this).find('input[ignore-english-alphabet]').on("keypress", function (event) {
                var regex = new RegExp("^[a-zA-Z]");
                var key = String.fromCharCode(!event.charCode ? event.which : event.charCode);
                if (regex.test(key)) {
                    $(this).tooltip({
                        title: 'حروف فارسی وارد کنید',
                        container: 'body'
                    }).trigger('focus');

                    event.preventDefault();
                } else {
                    $(this).tooltip('dispose');
                }
            });

            $(this).find('input[show-persian-letters]').on("keyup change", function (event) {
                var val = $(this).val();
                var persianLetters = val == '' ? '' : val.toPersianLetter();
                var element = $(this).parent().find('.persianLetters');
                if (element.length == 0) {
                    $(this).siblings().last().after('<br /><span class="persianLetters">' + persianLetters + '</span>');
                } else {
                    element.text(persianLetters);
                }
            });

            $(this).find('.dropdown-toggle').off('click').on('click', function () {
                var target = $(this).data('target');

                $('#' + target).slideToggle('fast');
            });

            $(this).find(".text-area-dynamic-height").each(function () {
                $(this).off_and_on('keydown.text-area-dynamic-height', function () {
                    var max_height = $(this).attr('max-height');
                    fitToContent($(this), max_height);
                });
            });

            $(this).find("ul.PCollapse li>div").click(function () {
                if ($(this).next().css("display") === "none") {
                    $(".divType").next().hide("normal");
                    $(".divType").children(".mark_arrow").removeClass("expanded");
                    $(".divType").children(".mark_arrow").addClass("collapsed");
                    $(this).next().show("normal");
                    $(this).children(".mark_arrow").removeClass("collapsed");
                    $(this).children(".mark_arrow").addClass("expanded");
                }
            });

            $(this).find("[data-html-from]").each(function (i, v) {
                var source = $('#' + $(v).data('html-from'));
                source.on('change', function () {
                    $(v).html($(this).html());
                });
            });

            $('[data-toggle="tooltip"]').not('[calendar-item-detail-mode=Modal] .item-in-calendar [data-toggle]').tooltip({
                animation: !window.no_animation,
                container: 'body',
                trigger: 'click hover'
            });

            $('[data-toggle="permission-delegation-tooltip"]').tooltip({
                animation: !window.no_animation,
                container: 'body',
                html: true,
                trigger: 'click hover',
                title: function () {
                    return decodeURIComponent($(this).data('title'));
                },
                // just added 'permission-delegation' class to default template
                template: '<div class="tooltip permission-delegation" role="tooltip"><div class="arrow"></div><div class="tooltip-inner"></div></div>',
            });

            $('[property-tooltip=true]').tooltip({ trigger: 'click hover' });

            $('[data-toggle="text-tooltip"]').tooltip({
                animation: !window.no_animation,
                title: function () {
                    return decodeURIComponent($(this).data('text'));
                },
                container: 'body'
            });

            $(this).findSelf('[rich-table-name][selectable=true] tbody tr a').not('[href],.not-clickable,.tr-link').each(function (i, v) {
                var id = $(this).parents('tr').first().data('id');
                var query = get_query_from_url(window.location.href);
                query["id"] = id;
                $(this).attr('href', query_to_query_string(query));
                $(this).addClass('tr-link');
            }).on('click', function (e) {
                if (e.ctrlKey) {
                    //e.stopPropagation();
                } else {
                    if ($(this).parents('tr.success').length > 0) {
                        e.preventDefault();
                    }
                }
            });

            $(this).find('.no-validation').on('click', function (e) {
                var parentForm = $(this).parents('form');
                if (parentForm.length > 0) {
                    parentForm.validate().cancelSubmit = true;
                }
            });

            $(".popover-picklist .select-all-li").click(function () {
                if ($(this).attr('state') === '0') {
                    $(this).parent().parent().find('input').prop('checked', true);
                    $(this).attr('state', '1');
                } else if ($(this).attr('state') === '1') {
                    $(this).parent().parent().find('input').prop('checked', false);
                    $(this).attr('state', '0');
                } else {
                    $(this).attr('state', '0');
                    $(this).parent().parent().find('.select-all-li').prop('checked', false);
                }
            });

            $('.popover-picklist .li-input').click(function () {
                var allCheck = true;
                var allUnCheck = true;
                liInputs = $(this).parent().parent().find('.li-input');
                if ($(this).attr('checked') === 'checked') {
                    $(this).removeAttr('checked');
                }
                for (var i = 0; i < liInputs.length; i++) {
                    if ($(liInputs[i]).prop('checked') === false) {
                        allCheck = false;
                        break;
                    }
                }
                for (i = 0; i < liInputs.length; i++) {
                    if ($(liInputs[i]).prop('checked') === true) {
                        allUnCheck = false;
                        break;
                    }
                }
                if (allCheck === true) {
                    $(this).parent().parent().find('.select-all-li').attr('state', "1");
                    $(this).parent().parent().find('.select-all-li').prop('checked', true);
                    $(this).parent().parent().find('.select-all-li').prop('indeterminate', false);
                } else if (allUnCheck === true) {
                    $(this).parent().parent().find('.select-all-li').attr('state', "0");
                    $(this).parent().parent().find('.select-all-li').prop('checked', false);
                    $(this).parent().parent().find('.select-all-li').prop('indeterminate', false);
                } else {
                    $(this).parent().parent().find('.select-all-li').attr('state', "2");
                    $(this).parent().parent().find('.select-all-li').prop('indeterminate', true);
                }
            });

            $('.popover-picklist .search-box-filter-popover').on('input', function (e) {
                var text = $(this).val();
                var list = $(this).parent();

                list.find('.filter-popover-list').each(function () {
                    var label = $(this).find('label').text();
                    if (label !== "" && label.includes(text)) {
                        $(this).slideDown();
                    } else {
                        $(this).slideUp();
                    }
                });

            });

            $(this).find('.dynamic-list-item[to-be-removed-on-initial]').each(function () {
                var item = $(this);
                remove_dynamic_list_item(item, false);
                item.removeAttr('to-be-removed-on-initial');
            });

            $(this).parent().find(".tableexport-excel-btn").off('click').click(function () {
                var rich_table_name = $(this).parent().attr('rich-table-name');
                var request_id = generate_request_id();
                window.download_excel = request_id;

                var query = get_query_from_url(window.location.href);
                query["rich_table"] = rich_table_name;
                query["request_id"] = request_id;
                query["all_pages"] = 'true';
                query["cause"] = 'ExportToExcel';
                //query["rich_table_total_count"] = $("#" + rich_table_name + "_total_count")[0].innerText;

                try_ajax_request(null, $(this), null, 'GetRichTable' + query_to_query_string(query), 'get');
            });

            $(this).findSelf('table[rich-table-name][selectable=true] tbody tr').on('click', function (event) {
                if (event.ctrlKey) {
                    return;
                }
                if ($(event.target).closest('button').length > 0 || $(event.target).closest('.not-clickable').length > 0 || $(event.target).closest('a[href]').not('.tr-link').length > 0) {
                    return;
                }
                if ($(this).closest('table').hasClass('bulk-office-action-mode')) {
                    return;
                }

                if (typeof onRichTableRowClick === "function") {
                    var result = onRichTableRowClick($(this), event);

                    if (result === false) {
                        return;
                    }
                }

                var table = $(this).closest('table');
                var name = table.attr('rich-table-name');
                var foldable = table.hasClass('foldable');

                var detailsContainer = $('.rich-table-details-container[rich-table-name="' + name + '"]');

                if ($(this).hasClass('table-success') && detailsContainer.html() !== '') {
                    return;
                }

                table.find('tr').removeClass('table-success').addClass('clickable');
                $(this).addClass('table-success').removeClass('clickable');

                detailsContainer.html('');

                var id = $(this).attr('data-id');
                set_url_param("id", id);

                if (foldable) {
                    table.find('tbody tr[data-id!=' + id + ']').slide_up_row();

                    $('.pagination-container[rich-table-name^="' + name + '"]').slideUp();
                    $('.show-all-button[rich-table-name^="' + name + '"]').slideDown();

                    show_all_ellipsised_items($(this));
                }

                fix_rich_tables_width();

                var query = get_query_from_url();
                query["rts"] = 1;
                //TODO: add state for handling multi richtable case
                history.pushState('', '', get_address() + query_to_query_string(query));

                if (table.attr('has-details') === 'true') {
                    query["rich_table"] = name;
                    query["id"] = id;
                    window.history.replaceState('', '', get_address(window.location.href) + query_to_query_string(query));

                    try_ajax_request(null, detailsContainer, null, 'GetDetails' + query_to_query_string(query), 'get', true, false, false, false, true);
                }
            });


            $(this).parent().find(".rich-table-settings-btn").off('click').click(function () {
                var rich_table_name = $(this).parent().attr('rich-table-name');
                var elements = $('[rich-table-name="' + rich_table_name + '"]');
                var table = elements.filter('table');

                var size_slider = elements.find('.size-slider');
                var page_size = size_slider.slider('value');
                elements.toggleClass('settings-mode');
                var isSettingsMode = table.hasClass('settings-mode');

                table.removeClass('sindu_origin_table');
                table.find('th').removeClass('sindu_handle');
                if (isSettingsMode) {
                    tableDragger.default(table.get(0)).on('drop', function (from, to, el, mode) {
                        var headers = $(el).find('th');
                        var columns = "";
                        for (var i = 0; i < headers.length; i++) {
                            columns += $(headers[i]).find('label').attr('for') + ',';
                        }
                        try_ajax_request(null, $(el), null, '/RichTable/ReorderRichTableColumns?rich_table=' + rich_table_name + '&columns=' + columns, 'get', true, false, false, false, true);
                    });
                }

                if (size_slider.length > 0 && !isSettingsMode && table.attr('page_size') !== page_size.toString()) {
                    elements.toggleClass('settings-mode');
                    try_ajax_request(null, $(this), null, '/RichTable/ChangeRichTablePageSize?rich_table=' + rich_table_name + '&pageSize=' + page_size, 'get');
                }

                table.find("thead .hide-button").off('click').click(function () {
                    var columnName = $(this).closest('th').attr('name');
                    try_ajax_request(null, $(this), null, '/RichTable/ToggleRichTableColumn?rich_table=' + rich_table_name + '&column=' + columnName, 'get');
                });

                fix_rich_tables_width();
            });

            $(this).find('.btn-square .btn-square-text').each(function () {
                if ($(this).text().length > 12) {
                    $(this).closest('.btn-square').addClass('long-text');
                }
            });

            $(document).find('td .show-more-calendar-item').on('click', function () {
                $(this).slideUp('slow');
                $(this).parent().find('.more-calendar-item').slideDown('slow');
            });

            $(this).find('.office-action-btn').on('click', function (event) {
                AfterOfficeActionButtonClick($(this), event);
            });

            $('#show_multiline_text_modal').on('shown.bs.modal', function (e) {
                window.show_multiline_text_modal_is_open = true;
            }).on('hidden.bs.modal', function (e) {
                window.show_multiline_text_modal_is_open = false;
            });

            $(this).find('.append-return-url').each(function (index, item) {
                var href = $(item).attr('href');

                if (typeof href !== 'undefined') {
                    var query = get_query_from_url(href);
                    query['return_url'] = window.location.href;

                    var query_string = query_to_query_string(query);
                    var new_href = get_address(href) + query_string;

                    $(item).attr('href', new_href);
                }
            });

            //bulk office action
            $('.toggle-bulk-office-action-mode-btn').on('click', function () {
                var name = $(this).closest('[rich-table-name]').attr('rich-table-name');
                var elements = $('[rich-table-name="' + name + '"]');

                var showAll = $('.show-all-button[rich-table-name^="' + name + '"]');
                if (!showAll.is(':hidden')) {
                    showAll.click();
                }

                var detailsContainer = $('.rich-table-details-container[rich-table-name="' + name + '"]');
                detailsContainer.html('');

                elements.find('tr').removeClass('table-success');

                elements.toggleClass('bulk-office-action-mode');
                var bulkMode = elements.hasClass('bulk-office-action-mode');

                elements.find('.bulk-office-action-col input[type=checkbox]').prop('checked', false);

                $('.bulk-office-action-card button').prop('disabled', true);
            });

            $('.office-action-modal button[type=submit]').on('click', function (e) {
                if ($(this).parents('.office-action-modal').hasClass('bulk-office-action-modal')) {
                    var isSingleRequest = $(this).parents('.office-action-modal').attr('is-single-request');

                    $('<input>').attr({
                        type: 'hidden',
                        id: 'IsBulkOfficeAction',
                        name: 'IsBulkOfficeAction',
                        value: 'true'
                    }).appendTo('form');

                    var form = $(this).closest('form');

                    if (isSingleRequest) {
                        var bulkTargetIds = '';
                        $('.bulk-office-action-col input:checkbox:checked').each(function (i, v) {
                            var rowId = $(this).parents('tr').data('id');
                            bulkTargetIds = bulkTargetIds + rowId + ',';
                        });
                        bulkTargetIds = bulkTargetIds.slice(0, -1);

                        $('<input>').attr({
                            type: 'hidden',
                            name: 'BulkTargetIds',
                            value: bulkTargetIds
                        }).appendTo('form');
                        try_ajax_request(form.get(0), form.find('[type=submit]'), null, null, 'post', true, false, false, false, true);
                    } else {
                        $('.bulk-office-action-col input:checkbox:checked').each(function (i, v) {
                            var rowId = $(this).parents('tr').data('id');
                            form.find('input[name=StringId]').val(rowId);
                            try_ajax_request(form.get(0), form.find('[type=submit]'), null, null, 'post', true, false, false, false, true);
                        });
                    }

                    e.preventDefault();
                }
            });

            $('.bulk-office-action-col input:checkbox').on('change', function () {
                $('.bulk-office-action-card button').prop('disabled', $('.bulk-office-action-col input:checkbox:checked').length <= 0);
            });

            //render_content_items();

            this.make_scrollable();

            $(this).find('.text-ellipsise').on('click', function (e) {
                var $this = $(this);
                if ($this.hasClass('showed')) {
                    return;
                }

                if (e.ctrlKey) {
                    $('.text-ellipsise').not('.showed').each(function (i, v) {
                        show_ellipsised_text($(v));
                    });
                } else {
                    show_ellipsised_text($this);
                }

                e.stopPropagation();
                e.preventDefault();
            });

            $(this).find('iframe.auto-size').each(function () {
                var iframe = $(this);

                if (!iframe.data('init-height')) {
                    iframe.data('init-height', iframe.height());
                }

                iframe.on('load', function () {
                    set_iframe_auto_size(iframe, true);
                });

                iframe.closest('.card').find('.card-header').on('click', function () {
                    set_iframe_auto_size(iframe, true);
                });
            });

            $('.modal').removeClass('fade');

            $('.modal').on('show.bs.modal', function (e) {
                if (!window.no_animation) {
                    $('.modal .modal-dialog').removeClass('fadeOut modal-fade-out-duration').addClass('fadeIn modal-fade-in-duration');
                }
            }).on('shown.bs.modal', function (e) {
                //back-drop element is added between show and shown event
                $('.modal-backdrop.show').css('opacity', '0.5');
                //to fix show-when nested mode
                //TODO: improve selector
                $('.modal.show [data-show-when] input, .modal.show .slider input').not('[type=file]').trigger('change');

                var first_input = $('.modal.show [name]:visible').first();
                if (first_input.is('.pwt-datepicker-input-element')) {
                    setTimeout(function () {
                        first_input.focus();
                    }, 400);
                } else {
                    first_input.focus();
                }
            });

            $('.modal').on('hide.bs.modal', function (e) {
                var $this = $(this);
                var dialog = $this.find('.modal-dialog');

                if (dialog.hasClass('fadeIn')) {
                    e.preventDefault();

                    dialog.removeClass('fadeIn modal-fade-in-duration').addClass('fadeOut modal-fade-out-duration');
                    $('.modal-backdrop.show').css('opacity', 0);

                    setTimeout(function () {
                        //runs all the on hide events again
                        $this.modal('hide');
                    }, 300);
                }
            });

            $('form').each(function () {
                $(this).keydown(function (e) {
                    if ((e.keyCode === 10 || e.keyCode === 13) && e.ctrlKey) {
                        $(this).find('[type=submit]').trigger('click');
                    }
                });
            });

            $(this).findSelf('.date-time-seprated-inputs select').on('change', function () {
                var container = $(this).closest('.date-time-seprated-inputs');
                var forName = container.attr('for');
                var day = $(".day option:selected").index() + 1;
                var month = $(".month option:selected").index();
                var year = $(".year option:selected").text();
                $('[name = "' + forName + 'UI"]').val(year + "/" + month + "/" + day + " 12:00").trigger('change');
            });

            $(this).findSelf('.sidebar-badge.place-holder').not('.initialized,[same-as],.need-trigger').each(function (i, badge) {
                load_sidebar_badge($(badge));
            });

            $(this).findSelf('.sidebar-badge.place-holder.badge-load-trigger').not('.initialized').on('click', function () {
                var main_badge = $(this);

                var sameAs = $(this).attr('same-as');
                if (sameAs) {
                    main_badge = $('.badge[badge-id=' + sameAs + ']');
                }

                main_badge.closest('.sidebar-badge-container').find('.badge.place-holder.need-trigger').not('.initialized').each(function (i, badge) {
                    load_sidebar_badge($(badge));
                });
            });

            $(this).find('.hide-by-default.persist').on('click', function (event) {
                $(this).addClass('show');

                event.preventDefault();
            });

            $(this).find('#message_menu ul.menu li').on('click', function () {
                $(this).find('.clickable').click();
            });

            $(this).find('.image-thumbnail').on('load', function () {
                $(this).css('background', 'unset');
            });

            $(this).find('input[type=password].has-show-password-button').each(function (i, e) {
                var passwordShowButton = $('<span class="password-show-btn"><i class="fa fa-eye" aria-hidden="true"></i></span>');

                passwordShowButton.on('click', function (e) {
                    var passwordInput = $(this).parent().find('input.has-show-password-button');
                    var isShow = passwordInput.attr('type') === 'text';

                    passwordInput.attr('type', isShow ? 'password' : 'text');
                    $(this).find('i').attr('class', 'fa fa-eye' + (isShow ? '' : '-slash'));
                });

                $(e).after(passwordShowButton);
            });

            $(this).findSelf("[data-val-sheba-number]").on("input", function () { $(this).val("IR" + $(this).val().replace(/\D/g, '')) })
                .on("change", function () { $(this).val("IR" + $(this).val().replace(/\D/g, '')) })
                .val("IR");

            return $(this);
        } finally {
            if (typeof profiling_init !== 'undefined') {
                profiling_end(profilerProfile);
            }
        }
    }

    $.fn.findSelf = function (selector) {
        return $(this).find('*').addBack().filter(selector);
    };

    $.fn.slide_up_and_remove = function (callBackFunction, duration) {
        if (duration === 0) {
            $(this).remove();
            if (callBackFunction) callBackFunction(this);
        } else {
            return $(this).slideUp(duration, function () {
                $(this).remove();
                if (callBackFunction) callBackFunction(this);
            });
        }
    };

    $.fn.fade_out_and_remove = function (callBackFunction, duration) {
        return $(this).fadeOut(duration || "normal", function () {
            if (callBackFunction) callBackFunction(this);
            $(this).remove();
        });
    };

    $.fn.reverse = function () {
        return this.pushStack(this.get().reverse(), arguments);
    };

    $.fn.slideUpAndFade = function (duration) {
        return this.animate({
            height: 0,
            opacity: 0,
            margin: 0,
            padding: 0
        }, duration, function () {
            $(this).hide();
        });
    };

    $.fn.apply_select_animation = function () {
        if (window.no_animation) {
            return this;
        }

        $(this).on('select2:open', function (e) {
            $(this).data('closing_state', 0);
            jQuery('.select2-dropdown').hide();
            setTimeout(function () {
                $('.select2-dropdown').slideDown({ duration: 500, easing: 'easeOutQuint' });
            }, 20);
            if ($(this).attr("multiple") !== "multiple") {
                setTimeout(function () {
                    $('.select2-search__field:visible').focus();
                }, 200);
            }
        });
        $(this).on('select2:closing', function (e) {
            var $this = $(this);

            if ($this.data('closing_state') !== 1) {
                e.preventDefault();
                $('.select2-dropdown').slideUp({
                    duration: 500, easing: 'easeOutQuint', complete: function () {
                        $this.data('closing_state', 1);
                        $this.select2("close");
                    }
                });
            }
        });

        return this;
    };

    $.fn.moveChildToIndex = function (index, child) {
        var lastIndex = this.children().length;
        if (index < 0) {
            index = Math.max(0, lastIndex + 1 + index);
        }
        if (index < lastIndex) {
            this.children().eq(index).before(child);
        }
        return this;
    };

    $.fn.setTime = function (hour, minute, second) {
        var datePicker = $(this).data('datepicker');
        var currentDate = datePicker.model.state.view;

        var newUnix = currentDate.unixDate - (currentDate.hour - hour) * 3600000 - (currentDate.minute - minute) * 60000 - (currentDate.second - second) * 1000;

        datePicker["setDate"](newUnix);

        return this;
    };

    $.fn.scrollTo = function (duration, offset) {
        if ($(this).length === 0) {
            return;
        }

        duration = typeof duration === 'undefined' ? 500 : duration;
        offset = typeof offset === 'undefined' ? 50 : offset;

        var container = $(this).closest('.modal,#page-wrapper');

        container.animate({
            scrollTop: $(this).offset().top - 50 - offset + container.scrollTop()
        }, window.no_animation ? 0 : duration);

        return this;
    };

    $.fn.sideBarItemDisplayToggle = function (show) {
        show ? this.children().slideDown() : this.children().slideUp();
        this.toggleClass('folded', !show);
        return this;
    };
})(jQuery);

function clickOnClickable(element, event) {
    var href = $(element).attr("href");
    if (href) {
        event = event === undefined ? null : event;
        var clicked_element = $(element);
        var query = get_query_from_url(window.location.href);
        var query2 = get_query_from_url(href);
        update_dict(query, query2);

        query_string = query_to_query_string(query);
        var url = get_address(href) + query_string;
        var result = try_ajax_request(null, clicked_element, event, url, clicked_element.attr('method') || 'get');
        if (event && event.isDefaultPrevented() !== true) {
            window.location = url;
        }
    }
}

function validate_input_and_add_feedback(element, force) {
    force = typeof force === 'undefined' ? false : force;

    var type = element.attr('type');
    if (type === "hidden" || type === "submit" || type === "radio" || type === "checkbox" || type === "button" || element.attr("data-no-feedback-for-stage") === "true" || element.attr("data-no-feedback") === "true"
        || element.is('[readonly]') || element.parents('.popover').length > 0) {
        return true;
    }

    try {
        if (element.valid()) {
            return true;
        }
    } catch (ex) {
        console.log(ex);
        throw ex;
    }

    return false;
}

function scroll_to_first_invalid_input() {
    if ($('[aria-invalid=true]').length > 0) {
        $('#page-wrapper').animate({
            scrollTop: $('[aria-invalid=true]').first().offset().top + $('#page-wrapper').first().scrollTop() - 100
        }, window.no_animation ? 0 : 1000);
    }
}

function validate_elements_and_add_feedback(elements) {
    var validation_result = elements.map(function () {
        return validate_input_and_add_feedback($(this));
    });

    return validation_result.toArray().every(function (i) {
        return i;
    });
}

function validate_form(form) {
    return validate_elements_and_add_feedback($(form).find('input,select,textarea'));
}

function render_content_items() {
    if ($('#stages').length > 0) {
        return;
    }

    var current_items = $('.nav-item.content-item');
    var i = 0;
    var items = $('.card:visible,.rich-table-group-title').not('.modal .card').filter(function (i, v) {
        return !$(v).hasClass('elite-card') || $(v).hasClass('initialized');
    });

    for (var j = 0; j < items.length; j++) {
        var item = items.get(j);
        var isCard = $(item).is('.card');

        var title = isCard ? $(item).find('.card-header label').text().trim() : $(item).attr('data-title').trim();
        var icon = isCard && $(item).find('.card-header .card-icon').length > 0 ? $(item).find('.card-header .card-icon')[0].outerHTML : '';
        var id = isCard ? $(item).attr('id') : $(item).attr('data-title');
        if (title) {
            if (current_items.length > i) {
                if ($(current_items.get(i)).find('a').attr('href') !== '#' + id) {
                    $(current_items.get(i)).slide_up_and_remove();
                    j--;
                }
                i++;
            } else {
                add_side_bar_content_item(title, icon, isCard ? "for-card" : "for-rich-table-group", '#' + id, true);
            }
        }
    }

    for (j = 0; j < current_items.length; j++) {
        item = current_items.get(j);
        id = $(item).find('a').attr('href').substring(1);

        if ($('.card:visible,.rich-table-group-title').filter('[id="' + id + '"],[data-title="' + id + '"]').length === 0) {
            $(item).slide_up_and_remove();
        }
    }

    show_side_bar_content_items();

    update_side_bar_scroll_status();
}

function add_side_bar_content_item(title, icon, klass, href, dont_show) {
    klass = typeof klass === 'undefined' ? '' : klass;
    href = typeof href === 'undefined' ? '' : href;
    dont_show = typeof dont_show === 'undefined' ? false : dont_show;

    var wasEllipsised = false;
    var fullTitle = title;
    if (title.length > 35) {
        title = title.substring(0, 23) + '...';
        wasEllipsised = true;
    }

    var new_item = $('<li class="nav-item content-item ' + klass + '"><span></span><a class="scrollable"' + (href ? (' href="' + href + '")') : '') + '>' + icon + '<span class="content-item-title">' + title + '</span></a></li>').hide();
    if (wasEllipsised) {
        new_item.attr('title', fullTitle).tooltip({
            placement: 'right'
        });
    }

    new_item.find('.content-item>a').on('click', function () {
        window.scroll_state = 0;
    });

    new_item.make_scrollable();

    var last_active = $('.nav-item.active').last();
    last_active.nextNot('.content-item').before(new_item);

    if (!dont_show) {
        show_side_bar_content_items();
    }
}

function show_side_bar_content_items() {
    $('.content-item').slideDown(400, function () {
        textfillSidebarItems();
    });
}

jQuery.fn.select_with_filter = function (options) {
    if ($(this).hasClass('select2-hidden-accessible')) {
        try {
            $(this).select2('destroy');
        } catch (e) {
            var dummy = 0;
        }
    }

    var $this = $(this);
    var filter_by = $this.attr('filter-by');

    var default_options = {
        dir: "rtl",
        language: {
            noResults: function (params) {
                if (filter_by) {
                    if ($('[name="' + filter_by + '"]').find(":selected").length === 0 || $('[name="' + filter_by + '"]').find(":selected").val() === '') {
                        //For supporting x.Id cases
                        filter_by = filter_by.split('.')[0];

                        var name = $this.closest('form,body').find('label[for$="' + filter_by + '"]').first().text();
                        return "لطفا ابتدا " + name + " را انتخاب کنید";
                    }
                }

                return "موردی یافت نشد";
            },
            searching: function () {
                return 'در حال جستجو ...';
            },
            inputTooShort: function () {
                return 'لطفا حروف بیشتری وارد کنید';
            },

            //TODO: remove after updating to 4.0.6
            errorLoading: function () {
                return 'در حال جستجو ...';
            }
        },

        matcher: function (params, data) {
            if (data.id === undefined) {
                return null;
            }
            if ($(data.element).hasClass('hide')) {
                return null;
            }
            if (params.term === undefined) {
                return data;
            }
            return data.text.indexOf(params.term) !== -1 ? data : null;
        },

        allowClear: true

        , placeholder: options.tags ? 'لطفا انتخاب یا وارد کنید' : 'لطفا انتخاب کنید'
    };

    jQuery.extend(default_options, options);

    var result = this.select2(default_options);

    $this.apply_select_animation();

    $this.nextAll('.select2-container').css('width', '100%');
    $this.nextAll('.select2-container').css('min-width', $this.css('min-width'));
    $this.nextAll('.select2-container').css('max-width', $this.css('max-width'));

    return result;
};

function toggle_detail_part(event) {
    if (!$(event.target).hasClass('not-clickable')) {
        var detail = $(event.target).parents('tr').first().next();
        detail.slide_toggle_row(undefined, 5);
    }
}

function toggle_detail_rows(event) {
    if (!$(event.target).hasClass('not-clickable')) {
        var row = $(event.target).closest('tr');
        while (true) {
            var row = row.next();
            if (!row.is('.details-row')) {
                break;
            }
            row.slide_toggle_row(undefined, 3);
        }
    }
}

function stop_propagation_event(e) {
    e.stopPropagation();
}

$.fn.modal.Constructor.prototype.enforceFocus = function () {
};

function scroll_to_card_if_need(card) {
    if (typeof card === 'undefined') {
        return;
    }

    var pageScrollPosition = $('#page-wrapper').scrollTop();
    var pageOffset = $('#page-wrapper').offset().top;
    var pageHeight = $('#page-wrapper').height();
    var cardOffset = $(card).offset().top;
    var cardHeight = $(card).height();

    if (cardOffset >= pageHeight || cardOffset <= 0 || cardOffset + cardHeight > pageHeight) {
        window.update_content_item_active = false;
        $('#page-wrapper').animate({
            scrollTop: pageScrollPosition + cardOffset - pageOffset - 30
        }, window.no_animation ? 0 : 700, function () {
            window.update_content_item_active = true;
        });
    }
}

$('#page-wrapper').scroll(function () {
    if (!window.update_content_item_active) {
        return;
    }

    var cards = $('.card:visible');
    for (var i = 0; i < cards.length; i++) {
        var card = cards.get(i);
        var top = $(card).offset().top;

        if (top > 30) {
            $('.content-item').removeClass('active');
            $('.side-nav li a[href="#' + card.id + '"]').parents('li').first().addClass('active');
            break;
        }
    }
});

$.fn.extend({
    animateCss: function (animationName) {
        var animationEnd = 'webkitAnimationEnd mozAnimationEnd MSAnimationEnd oanimationend animationend';
        this.addClass('animated ' + animationName).one(animationEnd, function () {
            $(this).removeClass('animated ' + animationName);
        });
        return this;
    }
});


function open_in_new_tab(url) {
    var win = window.open(url, '_blank');
    win.focus();
}

function toDataUrl(url, callback) {
    var xhr = new XMLHttpRequest();
    xhr.onload = function () {
        var reader = new FileReader();
        reader.onloadend = function () {
            callback(reader.result);
        };
        reader.readAsDataURL(xhr.response);
    };
    xhr.open('GET', url);
    xhr.responseType = 'blob';
    xhr.send();
}

function update_dict(source, new_data) {
    for (var key in new_data) {
        if (!new_data.hasOwnProperty(key)) {
            continue;
        }
        source[key] = new_data[key];
    }
    return source;
}

function make_ajax(requests) {
    window.ajaxs = typeof window.ajaxs === 'undefined' ? {} : window.ajaxs;
    update_dict(window.ajaxs, requests);
}

function make_ajax_post(requests) {
    window.ajax_posts = typeof window.ajax_posts === 'undefined' ? {} : window.ajax_posts;
    update_dict(window.ajax_posts, requests);
}


function add_rich_table_event(rich_table_event) {
    window.rich_table_event = typeof window.rich_table_event === 'undefined' ? {} : window.rich_table_event;

    update_dict(window.rich_table_event, rich_table_event);
}

function get_query_string_from_url(url) {
    url = typeof url === 'undefined' ? window.location.href : url;

    var q_mark = url.indexOf('?');
    if (q_mark === -1) {
        return '';
    }
    return url.substring(q_mark + 1);
}

function get_query_from_url(url) {
    var queryString = get_query_string_from_url(url);

    var match,
        pl = /\+/g,  // Regex for replacing addition symbol with a space
        search = /([^&=]+)=?([^&]*)/g,
        decode = function (s) {
            return decodeURIComponent(s.replace(pl, " "));
        };

    var query = {};
    while ((match = search.exec(queryString)) !== null) {
        var key = decode(match[1]);
        if (query[key] !== undefined) {
            var count = Object.keys(filter_dict(query, function (k, v) {
                return k.startsWith(key + '$') || k === key;
            })).length + 1;

            key = key + '$' + count;
        }

        query[key] = decode(match[2]);
    }

    return query;
}

let fullModeKey = "_full_m";

function is_full_mode() {
    var query = get_query_from_url(window.location.href);

    return fullModeKey in query;
}

function openFullMode(url, open_in_new_tab) {
    url = typeof url === 'undefined' ? window.location.href : url;
    open_in_new_tab = typeof uopen_in_new_tabrl === 'undefined' ? true : open_in_new_tab;

    var query = get_query_from_url(url);

    query[fullModeKey] = 1;
    var new_url = form_url = get_address(url) + query_to_query_string(query);
    window.open(new_url, open_in_new_tab ? '_blank' : '_self');
}

function filter_dict(dict, condition) {
    var result = {};

    for (var key in dict) {
        var value = dict[key];
        if (condition(key, value)) {
            result[key] = value;
        }
    }

    return result;
}

function get_address(url) {
    url = typeof url === 'undefined' ? window.location.href : url;

    var q_mark = url.indexOf('?');
    if (q_mark === -1) {
        return url;
    }
    return url.substring(0, q_mark);
}

function get_address_without_controller(url) {
    url = typeof url === 'undefined' ? window.location.href : url;
    url = get_address(url).trim('/');

    var parts = url.split('/');

    return parts.splice(0, parts.length - 2).join('/');
}

function get_controller(url) {
    url = typeof url === 'undefined' ? window.location.href : url;
    url = get_address(url).trim('/');

    var parts = url.split('/');

    return parts[parts.length >= 2 ? parts.length - 2 : 0];
}

function get_action(url) {
    url = typeof url === 'undefined' ? window.location.href : url;
    url = get_address(url).trim('/');

    var parts = url.split('/');

    return parts.length >= 2 ? parts[parts.length - 1] : "";
}

function query_to_query_string(query) {
    var str = [];
    for (var p in query) {
        if (query.hasOwnProperty(p)) {
            var key = p.replace(/\$\d+$/i, '');
            str.push(encodeURIComponent(key) + "=" + encodeURIComponent(query[p]));
        }
    }
    return str.length > 0 ? '?' + str.join("&") : "";
}

function get_query_string(url) {
    url = typeof url === 'undefined' ? window.location.href : url;

    var q_mark = url.indexOf('?');
    if (q_mark === -1) {
        return '';
    } else {
        return url.substring(q_mark);
    }
}

function get_url_without_query_string(url) {
    url = typeof url === 'undefined' ? window.location.href : url;

    var q_mark = url.indexOf('?');
    if (q_mark === -1) {
        return url;
    } else {
        return url.substring(0, q_mark);
    }
}


function show_message(message_content, options) {
    $.bootstrapGrowl(message_content, update_dict({
        type: 'info',
        offset: { from: 'top', amount: 60 },
        align: 'center',
        delay: 4000,
        width: 'auto',
        allow_dismiss: true,
        stackup_spacing: 10
    }, options));
}

String.prototype.replaceAll = function (search, replacement) {
    var target = this;
    return target.replace(new RegExp(search, 'g'), replacement);
};

function close_popover(event) {
    $(event.target).parents('.popover').first().prev().data('bs.popover').destroy();
}

function fitToContent(element, maxHeight) {
    if (element.style !== undefined) {
        checkForFit(element, maxHeight);
    } else {
        element.each(function (index) {
            checkForFit(element[index], maxHeight);
        });
    }
}

function checkForFit(element, maxHeight) {
    if (!element)
        return;

    var adjustedHeight = element.clientHeight;
    if (!maxHeight || maxHeight > adjustedHeight) {
        adjustedHeight = Math.max(element.scrollHeight, adjustedHeight);
        if (maxHeight)
            adjustedHeight = Math.min(maxHeight, adjustedHeight + 2);
        if (adjustedHeight > element.clientHeight)
            element.style.height = adjustedHeight + "px";
    }
}

function getADataTransfer() {
    var dT = new ClipboardEvent('').clipboardData || // Firefox bug?
        new DataTransfer();                 // specs compliant
    return dT;
}

function getImagesInBuffer() {
    var dT = getADataTransfer();

    if (!DWObject) {
        return dT.files;
    }

    DWObject.SelectedImagesCount = 1;
    for (var i = 0; i < DWObject.HowManyImagesInBuffer; i++) {
        DWObject.SetSelectedImageIndex(0, i);
        DWObject.GetSelectedImagesSize(3);
        var dataURL = DWObject.SaveSelectedImagesToBase64Binary();
        var byteString = atob(dataURL);

        // write the bytes of the string to a typed array
        var ia = new Uint8Array(byteString.length);
        for (var j = 0; j < byteString.length; j++) {
            ia[j] = byteString.charCodeAt(j);
        }

        dT.items.add(new File([new Blob([ia], { type: 'image/png' })], 'img_' + (i + 1) + '.png'));
    }

    return dT.files;
}

function isChrome() {
    return /Chrome/.test(navigator.userAgent) && /Google Inc/.test(navigator.vendor);
}

String.prototype.toEnglishDigits = function () {
    var charCodeZero = '۰'.charCodeAt(0);
    return this.replace(/[۰-۹]/g, function (w) {
        return w.charCodeAt(0) - charCodeZero;
    });
};

function open_sms_details_modal(element, event) {
    var bodyElement = $("body");

    if (!bodyElement.find("#sms_details_modal").length) {
        var modal = $('<div class="modal fade" id="sms_details_modal" role="dialog">' +
            '<div class="modal-dialog default modal-p80">' +
            '<div class="modal-content">' +
            '<div class="modal-header">' +
            '<h3 class="modal-title">' +
            '<h3/>' +
            '</div>' +
            '<div class="modal-body">' +
            '</div>' +
            '<div class="modal-footer">' +
            '<button type="button" class="btn btn-light" data-dismiss="modal">بستن</button>' +
            '</div>' +
            '</div>' +
            '</div >' +
            '</div >');

        modal.scan();
    }

    var id = $(element).data('id');
    var title = $(element).data('title');
    $('#sms_details_modal .modal-title').html(title);
    try_ajax_request(null, $(element), event, '/Smses/Details?id=' + id, 'get', true, false, false, false);
}

function open_show_multiline_text_modal(element, event, text, extra_content, modal_size_class) {
    var bodyElement = $("body");
    var insertedNow = false;

    if (!bodyElement.find("#show_multiline_text_modal").length) {
        var modal = $('<div class="modal fade" id="show_multiline_text_modal" role="dialog">' +
            '<div class="modal-dialog default">' +
            '<div class="modal-content">' +
            '<div class="modal-body">' +
            '<textarea data-rich-text="true" readonly></textarea>' +
            '<p id="multiline_text_content"></p>' +
            '<div class="extra-content"></div>' +
            '</div>' +
            '<div class="modal-footer">' +
            '<button type="button" class="btn btn-light" data-dismiss="modal">بستن</button>' +
            '</div>' +
            '</div>' +
            '</div >' +
            '</div >');
        modal.scan();
        insertedNow = true;
    }

    text = text || get_multiline_text_content($(element));
    extra_content = extra_content || $(element).data("extra-content");
    $("#show_multiline_text_modal .extra-content").html(extra_content || '');

    modal_size_class = modal_size_class || $(element).data("modal-size") || '';
    $("#show_multiline_text_modal .modal-dialog").addClass(modal_size_class);

    if (FroalaEditor) {
        setRichTextContent($("#show_multiline_text_modal textarea"), text);

        if (insertedNow) {
            setTimeout(function () {
                highlight_multiline_text_content();
            }, 500);
        } else {
            highlight_multiline_text_content();
        }
    } else {
        $("#show_multiline_text_modal #multiline_text_content").text(text);
    }
    $(".tooltip").tooltip("hide");

    $("#show_multiline_text_modal").modal();

    if (event)
        event.stopPropagation();
}

function highlight_multiline_text_content() {
    var query = get_query_from_url(window.location.href);
    highLightSelectedElementText(query["highlightWords"], $("#show_multiline_text_modal div.modal-body div.fr-box"));
}

function get_multiline_text_content(element) {
    var text = decodeURIComponent(element.data("original-title") || element.data("text") || element.data("title"));
    if (FroalaEditor) {
        text = text.replaceAll('\n', '<br/>');
    }

    return text || '';
}

function highLightSelectedElementText(words, element) {
    if (words !== undefined && words !== '') {
        words = decodeURIComponent(words);
        if (element.length > 0) {
            var instance = new Mark(element[0]);
            var wordsWithQuote = words.match(/"(([\u0600-\u06FF]| )*)"/g);
            words = words.replace(/"(([\u0600-\u06FF]| )*)"/g, '');

            if (words.length > 0) {
                instance.mark(words);
            }

            if (wordsWithQuote && wordsWithQuote !== '') {
                var options = {
                    "accuracy": "exactly",
                    "separateWordSearch": false
                };

                $.each(wordsWithQuote, function (index, value) {
                    var valueToHighlight = value.replaceAll('"', '');
                    instance.mark(valueToHighlight, options);
                });
            }
        }
    }
}

function find_richtable_hidden_columns(table) {
    var columns = table.find('th');
    var hiddenColumns = [];
    for (var i = 0; i < columns.length; i++) {
        if ($(columns[i]).attr('class') === 'hidden-column') {
            hiddenColumns.push(i);
        }
    }
    return hiddenColumns;
}

function update_side_bar_tooltips() {
    $('.side-nav li').tooltip('dispose');
    $('.side-nav li').each(function (index, item) {
        $(item).tooltip({
            title: $(item).closest('li').find('.action-title').text(),
            placement: 'top',
            container: 'body',
            delay: { "show": 250, "hide": 100 }
        });
    });
    $('.side-nav li').tooltip($('#wrapper').hasClass('minimized') ? 'enable' : 'disable');
}

function toggle_sidebar_minimization(button, save) {
    save = typeof save === 'undefined' ? true : save;

    $('#wrapper').toggleClass('minimized');
    var isMinimized = $('#wrapper').hasClass('minimized');

    $('.side-nav li').tooltip(isMinimized ? 'enable' : 'disable');
    $('.sidebar-home-link').hide().fadeIn();

    update_side_bar_scroll_status();

    if (window.userName !== "" && save) {
        try_ajax_request(null, $(button), null, '/Users/ToggleSideBarMinimization?newStatus=' + isMinimized, 'post', true, false, false, false, false);
    }
}

function makeSideBarUnminimized(save) {
    if ($('#wrapper').hasClass('minimized')) {
        toggle_sidebar_minimization(null, save);
    }
}

function makeSideBarMinimized(save) {
    if (!$('#wrapper').hasClass('minimized')) {
        toggle_sidebar_minimization(null, save);
    }
}

$('#side-bar .search-group .search-box').on('click', function () {
    makeSideBarUnminimized();
});

function show_all_rows(button) {
    var richTableName = $(button).attr('rich-table-name');

    var container = $('table[rich-table-name="' + richTableName + '"]').parent().parent().parent();
    container.find('[rich-table-name="' + richTableName + '"]').not('script').not('.bulk-office-action-card').slideDown();
    container.find('.rich-table-group-title').slideDown();

    container.find('.show-all-button[rich-table-name="' + richTableName + '"]').slideUp();
    container.find('.pagination-container[rich-table-name="' + richTableName + '"]').slideDown();
    container.find('.rich-table-group-title').slideDown();
    container.find('[rich-table-name="' + richTableName + '"] tbody tr').slide_down_row();

    $('.rich-table-details-container[rich-table-name="' + richTableName + '"]').fadeOut(function () {
        $(this).html('').show();
    });

    fix_rich_tables_width();
    render_content_items();

    remove_url_param("id");

    setTimeout(function () {
        SidebarContentModeOff();
    }, 1000);
}

function after_scan(name) {
    var selectedId = get_parameter_by_name('id');
    var selectedRow = $('[rich-table-name^=' + name + '] tbody  tr[data-id=' + selectedId + ']');
    if (selectedRow.length === 0) {
        selectedRow.toggleClass('table-success', 'clickable');
        window.filter_has_detail = true;
    }
    if ($('[rich-table-name^=' + name + '] tbody tr:visible').length === 1 && $('.busy-indicator').length === 0) {
        var selector = $('[rich-table-name^=' + name + '] tbody  tr[data-id!=' + selectedId + ']');
        if (selector.length === 1) {
            window.filter_has_detail = true;
            selector.addClass('clickable');
            selector.parent().scan();
            selector.click();
            selector.removeClass('clickable');
        }
        if (selector.length > 1) {
            $('.show-all-button[rich-table-name^=' + name + ']').click();
        }
    }
}

function remove_url_param(key) {
    var query = get_query_from_url(window.location.href);
    delete query[key];
    window.history.replaceState('', '', get_address(window.location.href) + query_to_query_string(query));

}

function set_url_param(key, value) {
    var query = get_query_from_url(window.location.href);
    query[key] = value;
    window.history.replaceState('', '', get_address(window.location.href) + query_to_query_string(query));

}

function set_url_params() {
    for (var key in window.toBeSetInUrl || {}) {
        set_url_param(key, decodeURIComponent(window.toBeSetInUrl[key]));
    }

    window.toBeSetInUrl = {};
}

function OnOfficeActionSuccess(data) {
    if (data.redirectToAfterOfficeAction !== '' && data.redirectToAfterOfficeAction) {
        window.location.href = data.redirectToAfterOfficeAction;
        return;
    }
    var table = $('table[rich-table-name*=' + data.table.name);
    var oldRow = $(table).find('tr[data-id=' + data.id + ']');
    table = oldRow.closest('table');
    var dontUpdate = data.dontUpdatePageAfterSuccess == true;

    var detailsPart = $('.rich-table-details-container[rich-table-name*=' + data.details.richTable + '][data-id="' + data.details.id + '"]');

    var newRow = $(data.table.table).find('tr[data-id=' + data.id + ']');

    if (!dontUpdate) {
        if (data.ids === null) {
            if (newRow.length === 0) {
                if (detailsPart.length === 0) {
                    // this is the scenario where we have nested officeaction inside details
                    // for now we refresh the whole page
                    location.reload();
                }

                detachScanner();
                detailsPart.html('');
                oldRow.remove();
                table.parent().find('.show-all-button').trigger('click');
            } else {
                oldRow.replaceWith(newRow);

                if (!data.isBulkOfficeAction) {
                    detachScanner();
                    detailsPart.html(data.details.details);
                }

                if (typeof initializeRichTableDetails === 'function') {
                    initializeRichTableDetails(data, detailsPart);
                }
            }
        } else {
            $(data.ids.split(',')).each(function (i, v) {
                var bulkOldRow = $(table).find('tr[data-id=' + v + ']');
                var bulkNewRow = $(data.table.table).find('tr[data-id=' + v + ']');

                if (bulkNewRow.length === 0) {
                    detachScanner();
                    bulkOldRow.remove();
                } else {
                    bulkOldRow.replaceWith(bulkNewRow);

                    if (typeof initializeRichTableDetails === 'function') {
                        initializeRichTableDetails(data, detailsPart);
                    }
                }
            });

            detailsPart.html('');
            $(table).parent().find('.show-all-button').trigger('click');
        }
    }

    jQuery("input#IsBulkOfficeAction").remove();
    $('.modal.show').removeClass('bulk-office-action-modal');
    $('.bulk-office-action-card button').prop('disabled', true);

    if (!newRow.is('[class*="table-"]')) {
        newRow.addClass('table-success');
    }

    var dontCloseModal = data.dontCloseModal === true;

    $('.body-content .modal.in-details').remove();
    var modalName = $('.modal.show').attr('id');

    if (!dontCloseModal) {
        $('.modal.show').modal('hide');
        $('.modal-backdrop.show').fadeOut();
    }

    if (typeof destroyImageViewer === 'function') {
        destroyImageViewer();
    }

    setTimeout(function () {
        detailsPart.scan();

        var row = $(table).find('tr[data-id=' + data.id + ']');
        row.scan();
        show_all_ellipsised_items(row, false);
    }, 200);

    if (data.additionalResult && data.additionalResult !== '') {
        data.additionalResult = JSON.parse(data.additionalResult);
    }

    setTimeout(function () {
        if (dontCloseModal) {
            $('.modal-backdrop').remove();
            $('.modal#' + modalName).removeClass('fade');
            $('.modal#' + modalName).modal();

            setTimeout(function () {
                $('.modal.show').addClass('fade');
            }, 500);

            AfterOfficeActionButtonClick();
        }

        var after_success_method_name = "after_" + data.actionName + "_success";
        if (typeof window[after_success_method_name] === 'function') {
            window[after_success_method_name](data);
        }

    }, 500);

    if (data.scrollToCard !== '') {
        scroll_to_card_if_need($(".card#" + data.scrollToCard)[0]);
    }

    var afterSuccessMethod = window[`after_${data.actionName}_success`];
    if (afterSuccessMethod) {
        afterSuccessMethod(data, this);
    }
}

function show_entity_change_log_text_modal(dis, event) {
    var bodyElement = $(dis).parents("body");

    bodyElement.find("#show_entity_change_log_text_modal").remove();

    if (!bodyElement.find("#show_entity_change_log_text_modal").length) {
        var modal = $('<div class="modal fade" id="show_entity_change_log_text_modal" role="dialog">' +
            '<div class="modal-dialog default">' +
            '<div class="modal-content">' +
            '<div class="modal-body">' +
            '<div class="modal-footer">' +
            '<button type="button" class="btn btn-light" data-dismiss="modal">بستن</button>' +
            '</div>' +
            '</div>' +
            '</div >'
        );
        bodyElement.append(modal);
        modal.scan();
    }
    var modalBody = $(modal).find('.modal-body');
    var fragment = document.createDocumentFragment();

    var newText = $(dis).attr('new').replaceAll('<p>', '').replaceAll('</p>', '\r\n');
    var oldText = $(dis).attr('old').replaceAll('<p>', '').replaceAll('</p>', '\r\n');

    var diff = Diff.diffChars(oldText, newText);

    diff.forEach(function (part) {
        color = part.added ? 'green' :
            part.removed ? 'red' : 'grey';
        span = document.createElement('span');
        span.style.color = color;
        span.appendChild(document
            .createTextNode(part.value));
        $(fragment).append($(span));
    });

    modalBody.append(fragment);

    $('#show_entity_change_log_text_modal').modal();
}


function showChatSession(chatSession) {
    $('.chat-sessions-list').toggleClass('hide');
    $('.chat-sessions-history').hide();

    $('.live-chat').append(chatSession);
    $('.live-chat').scan();

    $('.chat-history').toggleClass('hide');
    var chatHistory = $('.live-chat .chat-history');
    chatHistory.scrollTop(chatHistory.prop('scrollHeight'));
}

function officeActionOnButtonUpdateElement(actionName, name, value) {
    value = decodeURIComponent(value);
    var inputElement = $('#' + actionName + '.modal .col-form-label[for="' + name + '"]');
    var formGroup = inputElement.closest('.form-group');

    var newElement = $(value);
    formGroup.replaceWith(newElement);
    newElement.scan();
}

function officeActionOnButtonClickSetAdditionalValue(modal, name, value) {
    try {
        value = decodeURIComponent(value);
    } catch (exp) {
        if (exp.name !== 'URIError') {
            throw exp;
        }
    }

    var isAjaxSelectDefaultValue = false;
    if (name.endsWith('_AjaxSelectDefaultValue')) {
        name = name.substr(0, name.length - 23);
        isAjaxSelectDefaultValue = true;
    }

    var inputElement = modal.find('[name="' + name + '"]');

    if (inputElement.is('input.date-time-alt')) {
        var uniqueId = inputElement.attr('unique-id');
        inputElement = modal.find('input[unique-id=' + uniqueId + '].form-control');
    }

    if (inputElement.is('select')) {
        if (!inputElement.is('select.select2-hidden-accessible') && inputElement.find('option[value="' + value + '"]').length === 0) {
            value = "";
        }
    }

    if (inputElement.is('textarea[data-rich-text=true]')) {
        setRichTextContent(inputElement, value);

        var froala = inputElement.data('froala');
        froala.undo.saveStep();
    } else if (inputElement.is('[type=checkbox]')) {
        inputElement.prop('checked', value === "True").trigger('change');
    } else {
        inputElement.val(value).trigger('change');
    }

    if (inputElement.is('select')) {
        if (isAjaxSelectDefaultValue) {
            value_parts = value.split('@', 2);

            select_an_option_in_dropdown(inputElement, value_parts[0], value_parts[1]);
        } else {
            if (inputElement.is('[data-ajax-url]')) {
                fill_select2_init_value(inputElement, value);
            } else {
                select_an_option_in_dropdown(inputElement, value);
            }
        }
    }
}

function fill_select2_init_value(element, value) {
    element.attr('init-value', value);
    set_select2_initial_value(element);
}

function redirect_to_home() {
    window.location.href = "/" + window.urlPrefix;
}

function senseNumberToCssClass(input) {
    switch (input) {
        case 0:
            return 'notset';
        case 1:
            return 'default';
        case 2:
            return 'success';
        case 3:
            return 'danger';
        case 4:
            return 'warning';
        case 5:
            return 'primary';
        case 6:
            return 'secondary';
        case 7:
            return 'info';
    }
}

function ResetUnobtrusiveValidation($element) {
    var $currForm = $element.closest("form");
    $currForm.removeData("validator");
    $currForm.removeData("unobtrusiveValidation");
    $.validator.unobtrusive.parse($currForm);
    $currForm.validate();
}

function toggle_message_is_marked(element, event) {
    var isMarked = $(element).find('i.fas').length > 0;

    isMarked = !isMarked;

    var id = $(element).data('id');
    $('.message-is-marked[data-id=' + id + ']').find('i').removeClass('fas').removeClass('far').addClass(isMarked ? 'fas' : 'far');

    try_ajax_request(null, $(element), null, '/Messages/ToggleIsMarked?id=' + id, 'post');

    event.stopPropagation();
}

function dwt_after_initialize() {
    window.dwt_initialized = true;
    DWObject.RegisterEvent('OnBitmapChanged', function () {
        $('.scanner-input-container').closest('form').find('input[type=submit]').prop('disabled', false);
    });
}

function select_an_option_in_dropdown(element, value, text, trigger_change, data) {
    text = typeof text === 'undefined' ? value : text;
    trigger_change = typeof trigger_change === 'undefined' ? true : trigger_change;

    if (typeof element.attr('data-ajax-url') !== "undefined") {
        if (element.attr('multiple')) {
            var newOption = new Option(text, value, true, true);
            element.append(newOption);
        } else {
            element.find('option').remove();

            if (data) {
                const select2Instance = element.data('select2');
                const $option = select2Instance.dataAdapter.convertToOptions([data]);
                select2Instance.dataAdapter.addOptions($option);
            } else {
                var newOption = $("<option></option>").val(value).text(text);
                element.append(newOption);
            }
        }
    } else {
        element.val(value);
    }

    if (trigger_change) {
        element.trigger('change');
    }
}

function onOfficeActionButtonClick(element, event) {
    window.is_in_office_action_button_click = true;
    initialize_request_progress(element);

    var actionName = $(element).attr("name");

    if ($(element).closest('.bulk-office-action-card').length > 0) {
        $('#' + $(element).attr("name")).addClass('bulk-office-action-modal');
    }

    var elements = getOfficeActionJsonValue(element, 'elements');
    for (var key in elements) {

        officeActionOnButtonUpdateElement(actionName, key, elements[key]);
    }

    var viewModel = getOfficeActionViewModel(element);
    var modal = $(".modal#" + actionName);
    officeActionOnButtonClickSetViewModel(viewModel, modal);

    var parentRichTableName = $(element).closest('table[rich-table-name][office-action-container="true"]').attr('rich-table-name');
    if (parentRichTableName) {
        set_url_param("rich_table", parentRichTableName);
    }

    modal.find('.messages-container .view-model-message').remove();
    if (viewModel !== undefined && viewModel.modalMessages !== undefined) {
        var decodedString = decodeURIComponent(viewModel.modalMessages);
        if (decodedString !== '') {
            var messages = JSON.parse(decodedString);
            messages.forEach(function (v) {
                if (v.Content !== '') {
                    add_message_to_message_container(v.Content, v.SenseCSSClass + ' view-model-message', modal.find('[type="submit"]'));
                }
            });
        }
    }

    var modalMessages = getOfficeActionJsonValue(element, 'model-messages');
    modal.find('.messages-container .model-message').remove();
    if (modalMessages) {
        modalMessages.forEach(function (v) {
            if (v.Content !== '') {
                add_message_to_message_container(v.Content, senseNumberToCssClass(v.Sense) + ' model-message', modal.find('[type="submit"]'));
            }
        });
    }

    window.is_in_office_action_button_click = false;
}

function officeActionOnButtonClickSetViewModel(viewModel, modal) {
    modal.find('select[data-ajax-url]').removeClass('init-value-set');
    modal.find('select[multiple]').val([]).trigger('change');

    officeActionOnButtonClickSetAdditionalValueRecursive(viewModel, modal, '');
}

function officeActionOnButtonClickSetAdditionalValueRecursive(viewModel, modal, prefix) {
    for (var key in viewModel) {
        var value = viewModel[key];

        if (value.startsWith('select-list:')) {
            var jsonValue = JSON.parse(value.substr(12));
            var selectedValue = jsonValue["SelectedValue"];

            const regex = /\((.+)\,(.+)\)/;
            const match = selectedValue ? selectedValue.match(regex) : "";

            var selectElement = modal.find('select[name="' + prefix + key.slice(0, -1) + '"]');

            if (match) {
                // ajax mode
                if (selectElement.length > 0) {
                    select_an_option_in_dropdown(selectElement, match[1], match[2]);
                }
            } else {
                selectElement.find('option').remove();
                for (const item of jsonValue["Items"]) {
                    selectElement.append(`<option value='${item.Id}' group='${item.Group}'>${item.Text}</option>`);
                }

                select_an_option_in_dropdown(selectElement, selectedValue);
            }

            continue;
        }
        if (value.startsWith('object:')) {
            var nestedValue = JSON.parse(value.substr(7));
            officeActionOnButtonClickSetAdditionalValueRecursive(nestedValue, modal, prefix + key + '.');

            continue;
        }
        if (value.startsWith('list:')) {
            var listValue = JSON.parse(value.substr(5));

            var selectElement = modal.find('select[name="' + prefix + key + '"]');
            if (selectElement.length > 0) {
                selectElement.attr('init-value', listValue.toString());
                set_select2_initial_value(selectElement);

                continue;
            }

            var dynamicListContainer = modal.find('[name="' + prefix + key + '"].dynamic-list-container');

            dynamicListContainer.each(function (_, v) {
                clean_dynamic_list_items(v);
            });

            for (var i = 0; i < listValue.length; i++) {
                if (dynamicListContainer.length > 0) {
                    add_dynamic_list_item(dynamicListContainer, false);
                }
                var listValueItem = JSON.parse(listValue[i]);
                officeActionOnButtonClickSetAdditionalValueRecursive(listValueItem, modal, prefix + key + '[' + i + '].');
            }

            continue;
        }

        officeActionOnButtonClickSetAdditionalValue(modal, prefix + key, value);
    }
}

function open_office_action_modal(element, event) {
    var actionName = $(element).attr("name");
    if (event !== 'undefined' && typeof event !== typeof undefined && event.ctrlKey && $('#' + actionName + '.modal [data-val-required][type!=hidden]').length === 0) {
        $('#' + actionName + '.modal button[type=submit]').trigger('click');
        return;
    }

    $('#' + actionName + '.modal').modal();
}

function getOfficeActionJsonValue(button, name) {
    button = typeof button === 'undefined' ? window.clicked_office_action_btn : button;

    return JSON.parse($(button).attr(name));
}

function getOfficeActionViewModel(button) {
    return getOfficeActionJsonValue(button, 'view-model');
}

function close_all_popovers() {
    $('.filter-column').popover('hide');
    $('.help-hint-pulse').popover('hide');
    $('[data-toggle=tooltip]').tooltip('hide');
}

function dataURItoFile(dataURI) {

    var dT = new ClipboardEvent('').clipboardData || // Firefox bug?
        new DataTransfer();                 // specs compliant

    var byteString = atob(dataURI.split(',')[1]);
    var ia = new Uint8Array(byteString.length);
    for (var j = 0; j < byteString.length; j++) {
        ia[j] = byteString.charCodeAt(j);
    }

    dT.items.add(new File([new Blob([ia], { type: 'image/png' })], 'img_1.png'));

    return dT.files;
}

function AfterOfficeActionButtonClick(btn, event) {
    setTimeout(function () {
        var first_input = $('.modal.show [name]:visible').first();
        if (first_input.is('.pwt-datepicker-input-element')) {
            setTimeout(function () {
                first_input.focus();
            }, 400);
        } else {
            first_input.focus();
        }

        if (typeof btn !== 'undefined') {
            window.clicked_office_action_btn = btn.clone();
        }
    }, 200);
}

function countTiffPages(element, fileIndex, sum) {
    var file = element[0].files[fileIndex];

    var reader = new FileReader();
    reader.onload = (function () {
        return function (e) {
            var buffer = e.target.result;
            var tiff = new Tiff({ buffer: buffer });
            var count = tiff.countDirectory();

            var filePagesCount = element.data('file-pages-count');
            filePagesCount[file.name] = count;

            tryCheckFileInputMaxAllowedSizePerPage(element, sum);
        };
    })(file);
    reader.readAsArrayBuffer(file);
}

function countPdfPages(element, fileIndex, sum) {
    var file = element[0].files[fileIndex];

    var fileReader = new FileReader();
    fileReader.onload = function (e) {
        var pdf = new Uint8Array(e.target.result);
        pdfjsLib.getDocument({ data: pdf }).promise.then(function (pdf) {
            var count = pdf._pdfInfo.numPages;

            var filePagesCount = element.data('file-pages-count');
            filePagesCount[file.name] = count;

            tryCheckFileInputMaxAllowedSizePerPage(element, sum);
        });
    };
    fileReader.readAsArrayBuffer(file);
}

function updateFileInputErrorStatus(element, isOk, message) {
    if (typeof message !== 'undefined') {
        var name = element.attr('name');
        element.closest('form').find('[data-valmsg-for="' + name + '"]').text(message).trigger('change');
    }

    element.closest('form').find('[type=submit]').prop('disabled', !isOk);
}

function tryCheckFileInputMaxAllowedSizePerPage(element, sum) {
    var filePagesCount = element.data('file-pages-count');
    var filePagesCountSum = 0;

    for (var name in filePagesCount) {
        if (filePagesCount[name] === -1) {
            return;
        }

        filePagesCountSum += filePagesCount[name];
    }

    checkFileInputMaxAllowedSizePerPage(element, filePagesCountSum);
}

function checkFileInputMaxAllowedSizePerPage(element, filePagesCount, sum) {
    var isOk = true;
    var message = "";

    var maxAllowedSizePerPage = element.attr('data-max-allowed-size-per-page');
    if (sum > maxAllowedSizePerPage * filePagesCount) {
        isOk = false;
        message = element.attr('data-excced-error-per-page');
    }

    updateFileInputErrorStatus(element, isOk, message);
}

function getExtensionFromFileName(fileName) {
    var extensionPartIndex = fileName.lastIndexOf('.');
    var extension = fileName.substr(extensionPartIndex).toLowerCase();

    return extension;
}

function showTextDiff(oldText, newText) {
    var diff = Diff.diffWordsWithSpace(oldText, newText);

    var old_text_diff = $('<pre class="old-text-diff col"></pre>');
    var new_text_diff = $('<pre class="new-text-diff col"></pre>');

    for (var i = 0; i < diff.length; i++) {
        part = diff[i];

        var old_span = $('<span>' + part.value + '</span>').addClass(part.removed ? 'removed' : '');
        var new_span = $('<span>' + part.value + '</span>').addClass(part.added ? 'added' : '');
        if (part.added) {
            new_text_diff.append(new_span);
        } else if (part.removed) {
            old_text_diff.append(old_span);
        } else {
            old_text_diff.append(old_span);
            new_text_diff.append(new_span);
        }
    }

    if (!$("body").find("#show_text_diff_modal").length) {
        var modal = $('<div class="modal fade" id="show_text_diff_modal" role="dialog">' +
            '<div class="modal-dialog default">' +
            '<div class="modal-content">' +
            '<div class="modal-body">' +
            '</div>' +
            '<div class="modal-footer">' +
            '<button type="button" class="btn btn-light" data-dismiss="modal">بستن</button>' +
            '</div>' +
            '</div>' +
            '</div>' +
            '</div>');
        modal.scan();
    }
    $("#show_text_diff_modal .modal-dialog").addClass('modal-p90');

    var textDiffDiv = $('<div class="text-diff row"></div>');
    textDiffDiv.append(old_text_diff).append(new_text_diff);

    $('#show_text_diff_modal .modal-body').html(textDiffDiv);

    $("#show_text_diff_modal").modal();
}

function stripHtml(html) {
    var temporalDivElement = document.createElement("div");
    temporalDivElement.innerHTML = html;
    return temporalDivElement.textContent || temporalDivElement.innerText || "";
}

function showRichTextDiff(oldRichText, newRichText) {
    var oldText = stripHtml(decodeURIComponent(oldRichText));
    var newText = stripHtml(decodeURIComponent(newRichText));
    showTextDiff(oldText, newText);
}

function apply_auto_show_notifications() {
    if (!window.skipAutoShowNotifications) {
        $('#message_menu ul [auto-show=true]').first().click();
    }
}

function generate_request_id() {
    return Math.floor(Math.random() * 100000).toString();
}

function hex_color(colorval) {
    var parts = colorval.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
    delete parts[0];
    for (var i = 1; i <= 3; ++i) {
        parts[i] = parseInt(parts[i]).toString(16);
        if (parts[i].length === 1) parts[i] = '0' + parts[i];
    }
    return color = '#' + parts.join('');
}

function show_ellipsised_text(element, use_animation) {
    use_animation = typeof use_animation === 'undefined' ? true : use_animation;
    if (window.no_animation) {
        use_animation = false;
    }

    if (element.hasClass('showed')) {
        return;
    }

    element.html(decodeURIComponent(element.data('text')));
    if (use_animation) {
        element.hide().fadeIn();
    }

    setTimeout(function () {
        element.tooltip('dispose');
        element.tooltip('disable');
    }, 600);

    element.addClass('showed');
}

function show_ellipsised_list(element, use_animation) {
    use_animation = typeof use_animation === 'undefined' ? true : use_animation;
    if (window.no_animation) {
        use_animation = false;
    }

    var td_list = element.parent().find('.hidden-list-data');
    if (use_animation) {
        $(td_list).fadeIn(400, function () {
            $(this).removeClass('hidden-list-data');
        });
    } else {
        $(td_list).show().removeClass('hidden-list-data');
    }
    element.hide();
    addDragulaFunctionality(element.parent().get());
}

function show_all_ellipsised_items(element, use_animation) {
    element.find('.toggle-list-data').each(function (i, v) {
        show_ellipsised_list($(v), use_animation);
    });
    element.find('.text-ellipsise').each(function (i, v) {
        show_ellipsised_text($(v), use_animation);
    });
}

function set_iframe_auto_size(iframe, force) {
    force = typeof force === 'undefined' ? false : force;

    if (!force && iframe.hasClass('size-set')) {
        return;
    }

    var height = iframe.contents().height();
    var width = iframe.contents().width();
    if (height == 0 || width == 0) {
        setTimeout(function () {
            set_iframe_auto_size(iframe, force);
        }, 1000);

        return;
    }

    iframe.height(height * 1.07);
    iframe.width(width);

    setTimeout(function () {
        set_iframe_auto_size(iframe, false);

        const initHeight = iframe.data('init-height');
        if (typeof initHeight === 'undefined' || initHeight < height) {
            iframe.addClass('size-set');
        }

    }, 1000);
}

function scrollSideBarToElement(element) {
    setTimeout(function () {
        var top = element.getBoundingClientRect().top;
        if (top > $('.side-nav').height()) {
            $('.side-nav').animate({
                scrollTop: top
            }, window.no_animation ? 0 : 1000);
        }
    }, 300);
}

function addDragulaFunctionality(elementArray) {
    if (typeof dragula === 'undefined')
        return;

    if ($(elementArray).hasClass('drake'))
        return;

    dragula(elementArray, {
        direction: 'horizontal'
    }).on('dragend', function (el) {
        var ids = $(el).parent().find('img').map(function () {
            var src = this.getAttribute('src');
            return 'ids=' + new URLSearchParams(src.substring(src.indexOf('?') + 1)).get('id');
        }).get();

        clearTimeout(window.changeByteFileOrderTimeout);
        window.changeByteFileOrderTimeout = setTimeout(function () {
            var extraParams = typeof window["GetExtraChangeByteFileOrderParameters"] !== 'undefined'
                ? window["GetExtraChangeByteFileOrderParameters"]($(el).parent())
                : '';
            if (extraParams && extraParams[0] !== '&') {
                extraParams = '&' + extraParams;
            }

            try_ajax_request(null, $(el).parent(), null, '/Documents/ChangeByteFileOrder?' + ids.join('&') + extraParams, 'post', true, true, false, false, true);
        }, 2000);
    });

    $(elementArray).addClass('drake');
}

function LightenDarkenColor(col, amt) {
    var usePound = false;
    if (col[0] === "#") {
        col = col.slice(1);
        usePound = true;
    }
    var num = parseInt(col, 16);

    var r = (num >> 16) + amt;
    if (r > 255) r = 255;
    else if (r < 0) r = 0;

    var g = (num >> 8 & 0x00FF) + amt;
    if (g > 255) g = 255;
    else if (g < 0) g = 0;

    var b = (num & 0x0000FF) + amt;
    if (b > 255) b = 255;
    else if (b < 0) b = 0;

    var strColor = (b | g << 8 | r << 16).toString(16);
    while (strColor.length < 6) {
        strColor = "0" + strColor;
    }

    return (usePound ? "#" : "") + strColor;
}

function SidebarContentModeOn() {
    if ($('.side-nav .content-item').length === 0) {
        return;
    }
    if ($('.side-nav').is('.content-mode')) {
        return;
    }

    if ($('.side-nav .content-mode-off').length === 0) {
        $('.side-nav .search-group').closest('li').after('<li class="content-mode-off" onclick="SidebarContentModeOff()"><i class="far fa-arrow-right"></i></li>');
    }
    $('.side-nav .content-mode-off').hide();

    var duration400 = !window.no_animation ? 400 : 0;
    var duration500 = !window.no_animation ? 500 : 0;

    $('.side-nav .nav-item').not(':first').fadeOut(duration400, 'easeOutSine');
    $('.side-nav .nav-item').first().fadeOut(duration400, 'easeOutSine', function () {
        $('.side-nav').addClass('content-mode');
        $('.side-nav .content-mode-off,.side-nav .content-item').fadeIn(duration500, 'easeInQuint', function () {
            textfillSidebarItems();
        });
    });
}

function textfillSidebarItems() {
    setTimeout(function () {
        var rootFontSize = parseFloat($('html').css('font-size'));

        $('.side-nav .content-item:visible').textfill({
            minFontPixels: 11,
            maxFontPixels: Math.floor(rootFontSize * 1.2),
            changeLineHeight: true,
            allowOverflow: true
        });
    }, 1500);
}

function SidebarContentModeOff() {
    if (!$('.side-nav').is('.content-mode')) {
        return;
    }

    var duration400 = !window.no_animation ? 400 : 0;
    var duration500 = !window.no_animation ? 500 : 0;

    $('.side-nav .content-mode-off').fadeOut(duration400, 'easeOutSine');
    $('.side-nav .content-item').not(':first').fadeOut(duration400, 'easeOutSine');
    $('.side-nav .content-item').first().fadeOut(duration400, 'easeOutSine', function () {
        $('.side-nav').removeClass('content-mode');
        $('.side-nav .nav-item').fadeIn(duration500, 'easeInQuint');
    });

    if ($('.side-nav .content-item').length === 0) {
        $('.side-nav').removeClass('content-mode');
        $('.side-nav .nav-item').fadeIn(duration500, 'easeInQuint');
    }
}


function forceCheckOneOf(first, second) {
    var $first = $(first);
    var $second = $(second);

    $first.on('change', function (e) {
        if ($first.is(':checked')) {
            $second.prop('checked', false);
        }
    });
    $second.on('change', function (e) {
        if ($second.is(':checked')) {
            $first.prop('checked', false);
        }
    });
}


function updateSelectAllCheckBoxStatus(container) {
    var allCheckboxes = container.find('input[type="checkbox"]');
    var chooseableItem = allCheckboxes.not('.select-all');
    var totalChecked = container.find('input[type="checkbox"]:checked').not('.select-all').length;
    var totalItems = chooseableItem.length;
    var selectAllItem = container.find('input[type="checkbox"]').first();

    if (totalChecked === totalItems) {
        selectAllItem.prop('indeterminate', false);
        selectAllItem.first().prop('checked', true);
    } else if (totalChecked === 0) {
        selectAllItem.prop('indeterminate', false);
        selectAllItem.prop('checked', false);
    } else {
        selectAllItem.prop('indeterminate', true);
    }
}

function forceImgReload(src) {
    let iframe = window.document.createElement("iframe");
    iframe.style.display = "none";
    document.body.appendChild(iframe);
    let img = document.createElement('img');
    img.src = src;
    iframe.contentDocument.body.appendChild(img);

    function cleanup() {
        if (!img.complete) {
            setTimeout(cleanup, 250);
            return;
        }

        document.querySelectorAll(`img[src="${src}"]`)
            .forEach(e => e.src = src);

        if (iframe.parentNode)
            iframe.parentNode.removeChild(iframe);
    }

    cleanup();
}

function update_dynamic_list_index(container) {
    var name = container.attr('name') || '';
    var items = container.find('>.dynamic-list-items');

    items.find('>.dynamic-list-item').each(function (index, item) {
        $(item).attr('data-index', index).find('>.dynamic-list-index').html(index + 1);

        $(item).find('[id],[name],[imitator-name],[asp-validation-for],[data-valmsg-for],[for],[data-show-when]').each(function (_, item2) {
            update_dynamic_list_attribute($(item2), name, 'id', index);
            update_dynamic_list_attribute($(item2), name, 'name', index);
            update_dynamic_list_attribute($(item2), name, 'imitator-name', index);
            update_dynamic_list_attribute($(item2), name, 'asp-validation-for', index);
            update_dynamic_list_attribute($(item2), name, 'data-valmsg-for', index);
            update_dynamic_list_attribute($(item2), name, 'for', index);
            update_dynamic_list_attribute($(item2), name, 'data-show-when', index);
        });

        var itemsWithHideBySthClass = $(item).find('[class*="hide-by-show-when-"]');
        $.each(itemsWithHideBySthClass, function (_, item) {
            $(item).removeClass(function (_, css) {
                return (css.match(/\bhide-by-show-when-\S+/g) || []).join(' ');
            });
        });

        $(item).find('.pwt-datepicker-input-element').each(function (_, v) {
            var uniqueId = $(v).attr('unique-id');
            uniqueId += "_" + index;
            $(v).attr('unique-id', uniqueId);
            $(v).parent().find('.date-time-alt').attr('unique-id', uniqueId);
        });
    });

    items.scan();
    ResetUnobtrusiveValidation(items);
}

function update_dynamic_list_attribute(element, name, attribute_name, index) {
    var value = element.attr(attribute_name);
    if (typeof value !== 'undefined') {
        var new_value = element.attr(attribute_name)
            .replace(new RegExp(regex_escape(name) + "\\[\\d+\\]", "gi"), name + "[" + index + "]")
            .replace(new RegExp(regex_escape(name) + "_\\d+_", "gi"), name + "_" + index + "_");
        element.attr(attribute_name, new_value);
    }
}

function regex_escape(s) {
    return s.replace(/([.*+?^$|(){}\[\]])/mg, "\\$1");
}

function load_sidebar_badge(badge) {
    var id = badge.attr('badge-id');
    var permission = badge.closest('.nav-item').attr('name');
    var type = badge.attr('type');

    try_ajax_request(null, null, null, '/Sidebar/GetSidebarBadge?id=' + id + '&permission=' + permission + '&type=' + type, 'get', true, true, false, false, false);
}


function sidebar_quick_search_item_generator(quickSeatchItem, item_type, container, klass) {
    if (item_type !== QuickSearchItemType.SearchResult) {
        var item = $('<span style="display:none;">' + quickSeatchItem + '</span>');
        if (klass) {
            item.addClass(klass);
        }

        item.fadeIn();
        return item;
    } else {
        item = $(`
            <li class="nav-item" style="display:none;" data-toggle="" title="${quickSeatchItem.Title}">
                <i class="nav-item-icon" aria- aria-hidden="true"></i>
                <a href="${quickSeatchItem.Url}">
                    <span class="action-title">${quickSeatchItem.Title}</span>
                </a>
            </li>`);
        if (quickSeatchItem.Color)
            item.children('.nav-item-icon').css('color', quickSeatchItem.Color);

        if (quickSeatchItem.Icon)
            item.children('i.nav-item-icon').addClass(quickSeatchItem.Icon);

        if (quickSeatchItem.Description && quickSeatchItem.Description !== '') {
            item.children('a').css('padding-top', '5px').css('padding-bottom', '5px');
            $('<span class="description">' + quickSeatchItem.Description + '</span>').appendTo(item.children('a'));
        }

        item.fadeIn();
        item.tooltip('disable');

        return item;
    }
}

function setRichTextContent(element, content) {
    var froala = element.data('froala');
    if (froala) {
        if (element.is('[readonly]')) {
            content = '<div contenteditable="false">' + content + '</div>';
        }

        froala.html.set(content);
    } else {
        element.data('froala-init-content', content);
    }
}


function initializeSelect2s(element) {
    $(element).find('select[data-show-filter]').each(function (i, item) {
        var ajax_url = $(item).data('ajax-url');
        var tags = typeof $(item).data('can-add-new-value') !== 'undefined';
        if (typeof ajax_url !== 'undefined') {
            $(item).select_with_filter({
                ajax: {
                    delay: 250,
                    url: ajax_url,
                    data: function (params) {
                        var query = {
                            term: params.term
                        };

                        //debugger;
                        //$(this).each(function () {
                        addSelect2AjaxParams(this, query);
                        //});

                        return query;
                    },

                    processResults: function (data) {
                        $(item).data('select2-init-value-result', null);
                        $(item).addClass('init-value-set');

                        for (var i = 0; i < data.results.length; i++) {
                            if (!data.results[i].text) {
                                data.results[i] = { 'id': data.results[i].id, 'text': data.results[i].id };
                            }
                        }

                        return {
                            results: data.results
                        };
                    },

                    transport: function (params, success, failure) {
                        var $request = $.ajax(params);

                        $request.then(success);
                        $request.fail(failure);

                        $request.fail(function (jqXHR) {
                            if (jqXHR.statusText == 'abort') {
                                return;
                            }

                            this.clicked_element = $(item);
                            handle_ajax_error.call(this, jqXHR.responseJSON, status, jqXHR.status, jqXHR.responseText);
                        });

                        return $request;
                    }
                },
                minimumInputLength: $(item).data('ajax-minimum-input-length') === 0 ? 0 : $(item).data('ajax-minimum-input-length') || 3,
                tags: tags
            });

            set_select2_initial_value(item);
        } else {
            $(item).select_with_filter({
                tags: tags
            });
        }
    });
}

function addSelect2AjaxParams(element, query) {
    element = element instanceof jQuery ? element[0] : element;

    query["richTableDetailsId"] = get_current_rich_table_details_id();

    $.each(element.attributes, function () {
        if (this.specified) {
            if (this.name.startsWith("filter-by-")) {
                query[this.name.replaceAll("-", "_").replaceAll("\\.", "")] = this.value;
            } else if (this.name.startsWith("extra-field-")) {
                query[this.name.substr(12).replaceAll("-", "_").replaceAll("\\.", "")] = this.value;
            }
        }
    });
}

function set_select2_initial_value(elements) {
    elements = $(elements);

    function request_ajax(elem, initial_value) {
        var ajax_url = $(elem).data('ajax-url');
        var query = get_query_from_url(ajax_url);
        addSelect2AjaxParams(elem, query);

        var has_initial_value = initial_value != null;

        query['isId'] = has_initial_value;
        query['term'] = initial_value ?? "";

        $.ajax({
            url: get_url_without_query_string(ajax_url) + query_to_query_string(query),
            type: 'get',
            dataType: "json",
            select2: $(elem)
        }).done(function (data) {
            var select2 = this.select2;
            if (data) {
                if (data.results) {
                    select2.val([]);

                    if (!has_initial_value && data.results.length > 1) {
                        return;
                    }

                    for (var i = 0; i < data.results.length; i++) {
                        var option = data.results[i];
                        select_an_option_in_dropdown(select2, option.id, option.text, undefined, option);
                        select2.data('select2-init-value-result', option);

                    }
                }

                select2.addClass('init-value-set');
            }
        });
    }

    elements.each(function (_, element) {
        var initialValue = $(element).attr('init-value');
        if (!initialValue || initialValue === 'null') {
            request_ajax(element, null)
        } else {
            request_ajax(element, initialValue);
        }
    });
}

function get_select2_data(element) {
    return $(element).data('select2-init-value-result') || $(element).select2('data')[0];
}


function dataURItoBlob(dataURI) {
    let byteString = atob(dataURI.split(',')[1]);

    let mimeString = dataURI.split(',')[0].split(':')[1].split(';')[0];

    let ab = new ArrayBuffer(byteString.length);
    let ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
        ia[i] = byteString.charCodeAt(i);
    }

    return new Blob([ab], { type: mimeString });
}

function compress_image(clickedElement, target_input) {
    var image_index = $(clickedElement.closest(".modal-body")).find("#image_compressor").data("index");
    var compressed_url = $(clickedElement.closest(".modal-body")).find(".compressed-image-holder img").attr("src");
    var files = [...$(target_input)[0].files]
    var blob = dataURItoBlob(compressed_url);
    var container = new DataTransfer();
    files[image_index] = new File([blob], `page${image_index + 1}.webp`, { type: "image/webp", lastModified: new Date().getTime() });
    files.forEach((file) => {
        container.items.add(file);
    });
    target_input.files = container.files;
    clickedElement.closest(".modal").remove();
    $(target_input).trigger('change');
}

function open_file_preview_modal(clickedElement) {
    var target_input = $($(clickedElement).parent().find(".input-file-thumbnail-initialized"));
    var target_input_id = target_input.attr("id");

    var modal = placeModal('image_compressor_modal', 'فشرده سازی تصویر', 'fad fa-minimize', 'primary', '', false, 'modal-p90');
    modal.find('.modal-body').html(`<div id="image_compressor" data-index="${$(clickedElement).attr("data-index")}"></div>`);

    let first_size = target_input.data("files")[$(clickedElement).attr("data-index")].size

    modal.modal();

    let compressor = new CompressorJS({
        container: $("#image_compressor"),
        main_image_path: target_input.data("sources")[$(clickedElement).attr("data-index")],
        submit_button_onclick: `compress_image(this, ${target_input_id})`
    });

    compressor.main_image_size_viewer_text.text("حجم اولیه: " + add_currency_separator(first_size / 1024) + " کیلوبایت");

    let on_change = (values) => {
        let src = compressor.main_image_path
        let img = new Image();
        img.src = src;
        let imgCompressed = CompressorJS.compressImage(img, values.scale, values.resolution);
        compressor.setCompressedImagePath(imgCompressed);
        compressor.compressed_image_size_viewer_text.text("حجم نهایی: " + add_currency_separator(atob(imgCompressed.split(",")[1]).length / 1024) + " کیلوبایت");
        compressor.ratio_size_viewer_text.text("درصد کاهش:" + (100 - (atob(imgCompressed.split(",")[1]).length / first_size * 100)).toFixed(0) + "%");
    }


    compressor.addOption([
        {
            name: "resolution",
            default_value: 1,
            on_change: on_change,
            title: "ابعاد"
        },
        {
            name: "scale",
            default_value: 1,
            on_change: on_change,
            title: "کیفیت"
        },
    ]);
}

function add_dynamic_list_item(container, use_animation) {
    if (window.no_animation) {
        use_animation = false;
    }
    var dynamicListItems = container.find('>.dynamic-list-items>.dynamic-list-item');
    var duration = use_animation ? 400 : 0;
    var on_after_add = container.attr('on-after-add');

    var lastItem = dynamicListItems.last();
    var newItem;

    if (lastItem.is(".hidden")) {
        lastItem.removeClass('hidden').slideDown(duration);
        lastItem.closest('.dynamic-list-item').find('input,select,textarea').not('.has-disabled-attribute').removeAttr('disabled');
        if (on_after_add) {
            window[on_after_add](lastItem);
        }
    } else {
        lastItem.find('.select2-hidden-accessible').select2('destroy');

        newItem = lastItem.clone();

        newItem.find('input,select,textarea').not('[type="checkbox"]').val(null).trigger('change');
        newItem.find('.input-file-thumbnail,.preview-pdftype').remove();
        newItem.find('.input-file-thumbnail-initialized').removeClass('input-file-thumbnail-initialized');
        newItem.find('.form-control').removeAttr('aria-valid');
        newItem.find('.form-control').removeAttr('aria-invalid');
        newItem.find('.form-control.valid').removeClass('.valid');
        newItem.find('.form-control.invalid').removeClass('.invalid');
        newItem.find('select[data-ajax-url] option').remove();
        newItem.find('select[data-ajax-url]').removeAttr('init-value');
        newItem.find('select[data-ajax-url]').removeClass('init-value-set');
        newItem.find('select[multiple]').val([]).trigger('change');

        newItem.find('select[data-ajax-url]').append('<option></option>'); // To have change event on first change https://stackoverflow.com/a/48424555/6339469

        newItem.find('.pwt-datepicker-input-element').removeClass('initialized');

        newItem.find('.dynamic-list-container').removeClass('initialized');
        newItem.find('.dynamic-list-container').each(function (_, v) {
            dynamicListContainer = $(v);

            clean_dynamic_list_items(dynamicListContainer);

            if (dynamicListContainer.is('[can-remove-first="false"]')) {
                add_dynamic_list_item(dynamicListContainer, false);
            }
        });

        newItem.find('select').each(function () {
            $this = $(this);
            $.each(this.attributes, function () {
                if (this.name.startsWith("filter-by-")) {
                    $this.removeAttr(this.name);
                }
            });
        });

        newItem.find('[imitator-name]').each(function (_, v) {
            create_imitator_for(v, true);
        });

        if ($.isFunction(window.update_dynamic_list_new_item)) {
            update_dynamic_list_new_item(container, newItem);
        }

        container.find('>.dynamic-list-items').append(newItem);
        //newItem.scan();
        newItem.hide().slideDown(duration);

        if (on_after_add) {
            window[on_after_add](newItem);
        }
    }

    update_dynamic_list_index(container);

    //if (!lastItem.is(".hidden")) {
    //    initializeSelect2s(lastItem);
    //}

    container.trigger('dynamic-list:add', [lastItem, newItem])
        .trigger('dynamic-list:init-add', [lastItem, newItem, true]);
}

function remove_dynamic_list_item(item, use_animation, force_keep) {
    if (window.no_animation) {
        use_animation = false;
    }

    var container = item.closest('.dynamic-list-container');
    var duration = use_animation ? 400 : 0;
    var on_after_remove = container.attr('on-after-remove');

    var listItems = container.find('>.dynamic-list-items>.dynamic-list-item');
    if (listItems.length === 1 || force_keep) {
        item.closest('.dynamic-list-item').addClass('hidden').slideUp(duration);
        item.closest('.dynamic-list-item').find('input,select,textarea').attr('disabled', 'disabled');
        if (on_after_remove) {
            window[on_after_remove](item.closest('.dynamic-list-item'));
        }
    } else {
        item.closest('.dynamic-list-item').addClass('removing').slide_up_and_remove(function () {
            update_dynamic_list_index(container);
            if (on_after_remove) {
                window[on_after_remove](item.closest('.dynamic-list-item'));
            }
        }, duration);
    }

    container.trigger('dynamic-list:remove', [item]);
}

function clean_dynamic_list_items(container, useAnimation) {
    $(container).find('>.dynamic-list-items>.dynamic-list-item').each(function (i, v) {
        remove_dynamic_list_item($(v), useAnimation, i === 0);
    });
}

function animatableToggle(element, show, useAnimation) {
    if (window.is_in_office_action_button_click || window.no_animation) {
        useAnimation = false;
    }

    if (show) {
        if (useAnimation) {
            element.slideDown();
        } else {
            element.show();
        }
    } else {
        if (useAnimation) {
            element.slideUp();
        } else {
            element.hide();
        }
    }
}

function initialize_account_top_bar() {
    $("#full_mode").on("click.full_mode", function () {
        if (!$(this).hasClass("disabled"))
            openFullMode();
    });

    $('#ui_customization_modal .selectable span').on('click', function () {
        $(this).parent().find('span').removeClass('active');
        $(this).addClass('active');

        $($(this).parent().is('.theme-color-select') ? '[name=Theme]' : '[name=TopbarBackground]').val($(this).data('val'));

        $(this).parent().is('.theme-color-select') ? $('.theme-color-save').removeAttr('disabled') : "";

    });

    $('div.background-select span').on('click', function () {
        $('.navbar-fixed-top').css("background", $("div.background-select span.active").css("background"));
        if ($(this).data('brightness-mode') == ('light')) {
            $('.navbar-fixed-top').attr("light", "")
        } else $('.navbar-fixed-top').removeAttr("light");
        try_ajax_request(null, $(this), null, url_prefix_auto_replace + '/Users/ChangeTopbarBackground?topbarBackground=' + $(this).data("enum"), 'post', true, false, false, false, false);
    });

    $('#ui_customization_modal .custom-control-input').on('change', function () {
        $(this).parent().parent().find('.custom-control-input').removeAttr('checked');
        $(this).attr("checked", "checked");
        var value = $(this).val();
        $('body').removeClass("table-header-colored table-header-colored2");
        $('body').addClass(value == 1 ? "table-header-colored" : value == 2 ? "table-header-colored2" : "");
        try_ajax_request(null, $(this), null, url_prefix_auto_replace + '/Users/ChangeTableHeaderBackground?format=' + value, 'post', true, false, false, false, false);
    });
}

function get_bootstrap_tooltip_element_from_target(target) {
    return $(target).data('bs.tooltip').getTipElement();
}

function addValidationError(inputElement, key, customMessage) {
    message = customMessage || inputElement.data('val-' + key);

    var name = inputElement.attr('name');
    var item = $('<span id="' + name + '-error" class="">' + message + '</span>')
    $('[data-valmsg-for="' + name + '"]').html('').append(item);
}

function addAnimiatedFlexItem(newItem, container) {
    newItem.addClass('removed');
    container.append(newItem);

    setTimeout(function () {
        newItem.addClass('adding');
    }, 10);
    setTimeout(function () {
        newItem.removeClass('adding removed');
    }, 400);
}

function removeAnimiatedFlexItem(item) {
    item.removeClass('adding');
    item.addClass('removing');
    setTimeout(function () {
        item.addClass('removed');
        item.removeClass('removing');
    }, 460);
    setTimeout(function () {
        item.remove();
    }, 1530);
}


// #4343: prevent jq validator error no id nor name
function add_fr_element_name(element) {
    $(element).find('.fr-element:not([id])').each(function () {
        var id = $(this).closest('.form-group[for]').attr('for')
            || $(this).closest('[for]').attr('for')
            || $(this).closest('[name]').attr('name')
            || $(this).closest('[id]').attr('id')
            || "";

        id = id.replaceAll('\\.', '_').replaceAll('\\[', '_').replaceAll('\\]', '_');
        $(this).attr('name', 'fr_element_' + id);
    });
}

function get_page_scroll_top() {
    return $('#page-wrapper')[0].scrollTop;
}

function create_imitator_for(element, force) {
    element = $(element);

    var name = element.attr('name') || element.attr('imitator-name');
    if (!name) {
        throw "no name";
    }

    if (element.hasClass('imitator')) {
        var main_element = element.parent().find('[imitator-name="' + name + '"]');
        return [main_element, element];
    }
    var imitator = element.parent().find('.imitator[name="' + name + '"]');
    if (imitator.length > 0) {
        if (!force) {
            return [element, imitator];
        } else {
            imitator.remove();
        }
    }

    imitator = $('<input type="hidden" class="imitator" name="' + name + '" value="' + element.val() + '" />');
    element.attr('imitator-name', name);

    element.on('change.imitator', function () {
        var name = $(this).attr('imitator-name');
        var imitator = $(this).parent().find('[name="' + name + '"]');
        imitator.val($(this).val());
    });
    imitator.on('change.imitator', function () {
        var name = $(this).attr('name');
        var main_element = $(this).parent().find('[imitator-name="' + name + '"]');
        main_element.val($(this).val());
    });

    element.removeAttr('name');
    imitator.insertAfter(element);

    return [element, imitator];
}

function remove_imitator_for(element) {
    element = $(element);

    var name = element.attr('name') || element.attr('imitator-name');
    if (!name) {
        throw "no name";
    }

    var main_element, imitator;

    if (element.hasClass('imitator')) {
        imitator = element;
        main_element = element.parent().find('[imitator-name="' + name + '"]');
    } else {
        imitator = element.parent().find('.imitator[name="' + name + '"]');
        if (imitator.length === 0) {
            return element;
        }

        main_element = element;
    }

    main_element.removeAttr('imitator-name');
    main_element.attr('name', name);
    element.remove();

    main_element.off('change.imitator');

    return main_element;
}

//function clear_broken_slide_ups(element)
//{
//    //

//    setTimeout(function () {

//        $(element).find('[style*="overflow: hidden; height: 0px; padding-top: 0px; margin-top: 0px; padding-bottom: 0px; margin-bottom: 0px;"]').each(function () {
//            var style = $(this).attr('style');
//            style = style.replaceAll('overflow: hidden; height: 0px; padding-top: 0px; margin-top: 0px; padding-bottom: 0px; margin-bottom: 0px;', "");
//            $(this).attr('style', style);
//        });

//        $(element).find('[style*="height: 0px; padding-top: 0px; margin-top: 0px; padding-bottom: 0px; margin-bottom: 0px; overflow: hidden;"]').each(function () {
//            var style = $(this).attr('style');
//            style = style.replaceAll('height: 0px; padding-top: 0px; margin-top: 0px; padding-bottom: 0px; margin-bottom: 0px; overflow: hidden;', "");
//            $(this).attr('style', style);
//        });
//    }, 3000);
//}

function toggle_animation(enable) {
    window.localStorage.setItem('no_animation', !enable);
    window.no_animation = !enable;
    $('body').toggleClass('no-animation', !enable);
}

function add_currency_separator(value) {
    value = value.toString().replace(/,/g, "");
    value = value.indexOf(".") >= 0 ? Math.round(parseFloat(value)).toString() : value;

    if (value.length > 3) {
        let noCommas = Math.ceil(value.length / 3) - 1;
        let remain = value.length - (noCommas * 3);
        let newVal = [];
        for (let i = 0; i < noCommas; i++) {
            newVal.unshift(value.substr(value.length - (i * 3) - 3, 3));
        }
        newVal.unshift(value.substr(0, remain));

        return newVal;
    } else {
        return value;
    }
}

function toggle_form_group_fold(element) {
    var hide = $(element).hasClass('glyphicon-chevron-down-anm');

    if (hide) {
        $(element).removeClass('glyphicon-chevron-down-anm').addClass('glyphicon-chevron-up-anm');
    } else {
        $(element).removeClass('glyphicon-chevron-up-anm').addClass('glyphicon-chevron-down-anm');
    }

    $(element).closest('.dynamic-list-form-group').find('.dynamic-list-container').slideToggle(hide);
}

function get_current_rich_table_details_id() {
    return $('.rich-table-details-container').data('id');
}

function requestFullScreen(element) {
    element = typeof element === 'undefined' ? $('html')[0] : element;

    // Supports most browsers and their versions.
    var requestMethod = element.requestFullScreen || element.webkitRequestFullScreen || element.mozRequestFullScreen || element.msRequestFullScreen;

    if (requestMethod) { // Native full screen.
        requestMethod.call(element);
    } else if (typeof window.ActiveXObject !== "undefined") { // Older IE.
        var wscript = new ActiveXObject("WScript.Shell");
        if (wscript !== null) {
            wscript.SendKeys("{F11}");
        }
    }
}

function placeModal(id, title, icon, sense, klass, dont_place_footer, dialog_class) {
    dont_place_footer = typeof dont_place_footer === 'undefined' ? false : dont_place_footer;

    if ($('#' + id).length > 0) {
        return $('#' + id);
    }

    var footer = dont_place_footer ? '' : `<div class="modal-footer"><button type="button" class="btn btn-light" data-dismiss="modal"><i class="far fa-times"></i>بستن</button></div>`;

    var modal = $(`<div class="modal fade ${klass}" id="${id}">
        <div class="modal-dialog ${sense} ${dialog_class}">
            <div class="modal-content" style="direction:rtl">
                <div class="modal-header">
                    <h4 class="modal-title"><i class="${icon}"></i> ${title} </h4>
                </div>
                <div class="modal-body">
                </div>
                ${footer}
            </div>
        </div>`);

    $('body').append(modal);
    modal.scan();

    return modal;
}
function isValidShebaNumber(value, element) {
    return /^IR\d{24}$/.test(value);
}

$.validator.addMethod("isValidShebaNumber", isValidShebaNumber, "شماره شبا معتبر نمی باشد.");
$.validator.addClassRules("sheba-number", {
    isValidShebaNumber: true
});
$(document).on('focus', '[data-rule-sheba-number]', function () {
    $(this).rules("add", {
        isValidShebaNumber: true
    });
});