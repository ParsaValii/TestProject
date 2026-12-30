declare var get_query_from_url: any;
declare var try_ajax_request: any;
declare var query_to_query_string: any;
declare var get_address_without_controller: any;
declare var trigger_richtable_ajaxs: any;
declare var persianDate: any;
declare var after_scan: any;
declare var fix_rich_tables_width: any;
declare var get_parameter_by_name: any;
declare var set_url_param: any;
declare var get_query_string: any;
declare var go: any;

interface JQuery {
    scan(): void;
    slide_up_row(remove: boolean, duration: number): void;
    slide_up_row(remove: boolean): void;
    slide_down_row(remove: boolean, padding: number): void;
    slide_down_row(remove: boolean): void;
    slide_down_row(): void;
    slide_up_and_remove(): void;
    findSelf(selector: string): JQuery<HTMLElement>;

    persianDatepicker(options: any): void;
    slider(name: string, options: any): JQuery<HTMLElement>;
    slider(options: any): JQuery<HTMLElement>;
}
interface String {
    replaceAll(find: string, replaceWith: string): string;
}
class State {
    richTables: RichTable[] = [];

    public getRichTable(element: HTMLElement): RichTable {
        let richTableName = $(element).closest('[rich-table-name]').attr('rich-table-name');
        return this.getRichTableByName(richTableName);
    }

    public getRichTableByName(richTableName: string): RichTable {
        let table = (<any>window).state.richTables.filter(r => r.name == richTableName)[0];
        if (table == undefined) {
            let id = (<any>window).state.richTables.push(new RichTable(richTableName)) - 1;
            table = (<any>window).state.richTables[id];

            let tableElement = $(document).find('table[rich-table-name="' + richTableName + '"]');
            table.controller = tableElement.attr('data-controller');
        }
        return table;
    }

    public getRichTableColumn(element: HTMLElement) {
        let richTableName = $(element).attr('rich-table-name');
        let controller = $(element).attr('data-controller');
        let property = $(element).attr('data-calendar-property');
        let column = this.findRichtablColumn(richTableName, property);
        column.richTable.controller = controller;
        return column;
    }


    public serialize(mainRichTableName: string) {
        for (let i in this.richTables) {
            let table = this.richTables[i];
            for (let j = 0; j < table.columns.length; j++) {
                if (table.columns[j].filter === '') {
                    table.columns.splice(j, 1);
                    j--;
                }
            }
        }
        let tempState = JSON.parse(stringifyJson(this));
        for (let i = 0; i < tempState.richTables.length; i++) {
            if (isObvious(tempState.richTables[i])) {
                tempState.richTables.splice(i, 1);
                i--;
            }
        }
        let jsonString = JSON.stringify(tempState);
        jsonString = jsonString.replace(/"name":/g, '"n":').replace(/"columns":/g, '"c":').replace(/"sortedColumn":/g, '"sc":').replace(/"sortType":/g, '"st":')
            .replace(/"calendarProperty":/g, '"cp":').replace(/"groupBy":/g, '"g":').replace(/"page":/g, '"p":').replace(/"filter":/g, '"f":');
        return jsonString;
    }

    public findRichtablColumn = (richTableName: string, columnName: string): Column => {
        let table = this.getRichTableByName(richTableName);
        let column = table.columns.filter(c => c.name == columnName)[0];
        if (column == undefined) {
            let id = table.columns.push(new Column(columnName)) - 1;
            column = table.columns[id];
        }
        column.richTable = table;
        return column;
    }

    public isGroupBy = (richTableName: string) => {
        return this.getRichTableByName(richTableName).groupBy;
    }

    public sortColumnOfRichTable = (event: Event) => {
        let richTableName = $(event.currentTarget).closest('table').attr('rich-table-name');
        let controller = $(event.currentTarget).closest('table').attr('data-controller');
        let column = $(event.currentTarget).parent().find('.filter-column').attr('name');
        let richTable = this.getRichTableByName(richTableName);
        let columnSortType = richTable.sortType;
        richTable.page = 1;
        if (columnSortType == undefined || columnSortType == SortType.Descending) {
            richTable.sortType = SortType.Ascending;
            richTable.sortedColumn = column;
        }
        else {
            richTable.sortType = SortType.Descending;
            richTable.sortedColumn = column;
        }
        richTable.update(event, 'Ordering');
    }

    public deserialze = () => {
        let queryMap = get_query_from_url('?' + (<any>window).location.href.split('?')[1]);
        if (queryMap.hasOwnProperty('state')) {
            let groupBy = "";
            let parsedJson = JSON.parse(queryMap['state']);
            for (let i = 0; i < parsedJson.richTables.length; i++) {
                (<any>window).state.richTables.push(new RichTable(parsedJson.richTables[i].n));
                (<any>window).state.richTables[i].sortType = parsedJson.richTables[i].st;
                (<any>window).state.richTables[i].sortedColumn = parsedJson.richTables[i].sc;
                (<any>window).state.richTables[i].calendarProperty = parsedJson.richTables[i].cp;
                (<any>window).state.richTables[i].page = parsedJson.richTables[i].p;
                (<any>window).state.richTables[i].groupBy = parsedJson.richTables[i].g;
                for (let j = 0; j < parsedJson.richTables[i].c.length; j++) {
                    (<any>window).state.richTables[i].columns.push(new Column(parsedJson.richTables[i].c[j].n));
                    (<any>window).state.richTables[i].columns[j].filter = parsedJson.richTables[i].c[j].f;
                }
            }
        }
    }

    public isCalendarMode = (richTableName: string) => {
        let table = this.getRichTableByName(richTableName);
        return table.isCalendarMode();
    }

    public richCalendarToRichTable = (clicked_element: HTMLElement) => {
        var rich_calendar = $(clicked_element).closest('.rich-calendar[rich-table-name]');
        var richTableName = $(clicked_element).attr("rich-table-name");
        var filterName = $(clicked_element).attr("data-calendar-property");
        let column = this.findRichtablColumn(richTableName, filterName);
        column.richTable.calendarProperty = "";
        column.filter = '';
        set_url_param("state", this.serialize(richTableName));

        var tableHtml = $("<table rich-table-name=\"" + richTableName + "\"" + "cause=\"BackToRichTable\"></table>")
        $("input#richCalendarAlt").remove();

        tableHtml.replaceAll(rich_calendar);

        $('.tooltip').remove();
        tableHtml.parent().scan();
    }
}

class RichTable {
    name: string;
    controller: string = "";
    columns: Column[] = [];
    sortedColumn: string = "";
    sortType: SortType;
    calendarProperty: string = "";
    groupBy: string = "";
    page: number = 1;
    update_notify_interval: number = 0;
    calendarItemDetailsMode: string;

    constructor(name: string) {
        this.name = name;
    }

    public initialize = (dis: object, element: HTMLElement) => {
        let initDefaultGroupBy = $(element).attr('initialize-default-group-by') === 'true';
        if (initDefaultGroupBy) {
            $(element).addClass('initialized');
            $(element).wrapAll('<div class="rich-table-container" default-group-by="true"/>');
            $(element).find('thead tr .grouping').click();
            return;
        }

        this.calendarItemDetailsMode = $(element).attr('calendar-item-detail-mode');

        let cause = $(dis).attr('cause') !== undefined ? $(dis).attr('cause') : "InitializeRichTable";
        $(dis).removeAttr('cause');

        if ($(dis).attr('default-calendar-property') !== undefined) {
            cause = "InitializeCalendarByDefaultCalendarProperty";
        }

        if (this.isCalendarMode()) {
            if (!($(dis).parent().hasClass("rich-table-container"))) {
                $(dis).wrapAll('<div class="rich-table-container" />')
            }
            let column = this.findColumn(this.calendarProperty);
            column.richTable = this;
            let calendar = column.makeCalendar();
            //column.update(calendar, 'InitializeRichCalendar');
            return;
        }
        if (this.groupBy != "") {
            let className = $('table').attr('data-class-name');
            let richTableName = $('table').attr('rich-table-name');
            try_ajax_request(null, $('table'), null, '/RichTable/GetEnumValues?rich_table=' + richTableName + '&className=' + className + '&enumName=' + this.groupBy, 'get', true, false, false, false, true);
            return;
        }
        else {
            var event = new Event("");
            Object.defineProperty(event, 'currentTarget', { writable: true, value: element });
            this.update(event, cause);
        }
    }

    public update = (event: Event, cause: string = "") => {
        sendAjaxRequest(this.controller, event.currentTarget, this.name, cause);
    }

    public findRichTableColumnWithoutCreate = (column: string) => {
        for (var i = 0; i < this.columns.length; i++) {
            if (this.columns[i].name == column) {
                return i;
            }
        }
        return -1;
    }

    public findColumn = (column: string): Column => {
        let columnId = -1;
        for (var i = 0; i < this.columns.length; i++) {
            if (this.columns[i].name == column) {
                columnId = i;
                break;
            }
        }
        if (columnId == -1) {
            columnId = this.columns.push(new Column(column)) - 1;
        }
        return this.columns[columnId];
    }

    public isCalendarMode = () => {
        if (this.calendarProperty != "") {
            return true
        }
        return false;
    }

    public getTableElement() {
        return $('table[rich-table-name="' + this.name + '"]');
    }

    public makeDefaultGrouping = (column: Column) => {
        this.getTableElement().find('thead th').not('[name="' + column.name + '"]').find('.default-grouping').removeClass('active');
        let button = this.getTableElement().find('thead th[name="' + column.name + '"] .default-grouping');
        button.toggleClass('active');

        let isActive = button.hasClass('active');
        let columnName = isActive ? column.name : "";

        try_ajax_request(null, button, null, '/RichTable/MakeDefaultGrouping?rich_table=' + this.name + '&columnName=' + columnName, 'get', true, false, false, false, true);
    }

    public toggleDefaultSort = (column: Column) => {
        let button = this.getTableElement().find('thead th[name="' + column.name + '"] .default-sort');

        var sortType = button.hasClass('active') ? (button.hasClass('fa-sort-amount-down') ? 'descending' : 'ascending') : '';
        this.getTableElement().find('thead th').not('[name="' + column.name + '"]').find('.default-sort').removeClass('active').removeClass('fa-sort-amount-down').addClass('fa-sort-amount-up');
        button.removeClass('active').removeClass('fa-sort-amount-down').removeClass('fa-sort-amount-up');

        if (sortType === '') {
            sortType = 'ascending';
            button.addClass('active').addClass('fa-sort-amount-up');
        } else if (sortType === 'ascending') {
            sortType = 'descending';
            button.addClass('active').addClass('fa-sort-amount-down');
        } else {
            sortType = '';
            button.addClass('fa-sort-amount-up');
        }

        try_ajax_request(null, button, null, '/RichTable/UpdateDefaultSort?rich_table=' + this.name + '&columnName=' + column.name + '&sortType=' + sortType, 'get', true, false, false, false, true);
    }

    public checkNotifyUpdate() {
        if (this.isCalendarMode()) {
            return;
        }

        var table = this.getTableElement();

        if (table.attr('has-update-notify') !== 'true') {
            return;
        }
        if (table.attr('has-update-notify-alert') === '1') {
            return
        }

        var hash = table.data('update-hash');
        sendAjaxRequest(this.controller, $(this), this.name, 'CheckUpdateNotify', '', false, false, hash);
    }

    public after_render() {
        if (this.update_notify_interval === 0) {
            var richTable = this;
            this.update_notify_interval = setInterval(function () { richTable.checkNotifyUpdate() }, 15000);
        }
    }
}

class Column {
    name: string;
    filter: string = "";
    richTable: RichTable;

    constructor(name: string) {
        this.name = name;
    }

    public update = (element, cause = "", name = "") => {
        return sendAjaxRequest(this.richTable.controller, element, name || this.richTable.name, cause);
    }

    public makeGrouping = (dis: HTMLElement) => {
        var container = $(dis).closest('.rich-table-container');
        var isDefaultGroupBy = container.attr('default-group-by') === 'true';
        this.richTable.groupBy = this.name;
        var values = $(dis).parent().find('.filter-column').attr('data-picklist-values').split(',');

        var last_element = container;

        for (var index = 0; index < values.length; index++) {
            var itemValue: boolean = values[index].indexOf('#') != -1;
            var title = itemValue ? values[index].split('#')[0] : values[index];
            var value = itemValue ? values[index].split('#')[1] : values[index];

            var group_container = $('<div class="rich-table-group folded"><i class="fas fa-plus fa-lg plus"></i><i class="fas fa-minus fa-lg minus"></i>&nbsp;<div class="rich-table-group-title" data-title="' + title + '">' + title + '</div></div>');
            var new_container = $('<div class="rich-table-container" propertyName="' + this.name + '" property_value="' + value + '"></div>');
            group_container.append(new_container);

            var newName = this.richTable.name + '_' + this.name + '@' + value;
            var newColumn = (<any>window).state.findRichtablColumn(newName, this.name);

            this.filter = value;
            for (var i = 0; i < this.richTable.columns.length; i++) {
                var tempColumn = newColumn.richTable.findColumn(this.richTable.columns[i].name);
                tempColumn.filter = this.richTable.columns[i].filter;
            }
            newColumn.richTable.sortedColumn = this.richTable.sortedColumn;
            newColumn.richTable.sortType = this.richTable.sortType;
            this.richTable.page = 1;

            var requestId = this.update(new_container, 'Grouping', newName);

            new_container.attr('request-id', requestId);

            group_container.insertAfter(last_element);
            last_element = group_container;
        }

        last_element.parent().scan();

        $('[rich-table-name="' + this.richTable.name + '"] tr').slide_up_row(true);
        $('[rich-table-name="' + this.richTable.name + '"]').slide_up_and_remove();
    }

    public makeCalendar = () => {
        var container = $('table[rich-table-name="' + this.richTable.name + '"]').parent();
        $('[rich-table-name="' + this.richTable.name + '"]').remove();

        var calendarInitialDate = "";
        if (this.filter != "" && this.filter != "-") {
            var filterFromUinx = parseInt(this.filter.split('-')[0]) + 864000000;
            var filterFromDate = new Date(filterFromUinx);
            calendarInitialDate = filterFromDate.toISOString();
        }

        var richCalendar = $("<div data-date=\"" + calendarInitialDate + "\" rich-table=\"" + this.richTable.name + "\" rich-table-name=\"" + this.richTable.name + "\" data-calendar-property=\"" + this.name + "\" data-controller=\"" + this.richTable.controller + "\" class=\"rich-calendar\" calendar-item-detail-mode='" + this.richTable.calendarItemDetailsMode + "'></div>");

        container.append(richCalendar);

        richCalendar.persianDatepicker({
            "inline": true,
            "altFormat": "lll",
            "altField": "#richCalendarAlt",
            "onlySelectOnDate": false,
            "calendar": {
                "gregorian": {
                    "locale": "en",
                    "showHint": true
                }
            },
            "navigator": {
                "enabled": true,
                "scroll": {
                    "enabled": false
                },
                "text": {
                    "btnNextText": ">",
                    "btnPrevText": "<"
                }
            },
            "toolbox": {
                "enabled": false,
            },
            "timePicker": {
                "enabled": false,
            },
            openDelay: 0
        });
        richCalendar.attr('data-busy-indicator-holder', 'datePickerNavigator');

        $('.rich-calendar').on("click", 'td[data-date]', function (e: Event) { e.stopPropagation(); });

        richCalendar.data('datepicker').model.view.afterRender = rich_calendar_after_render;

        this.richTable.calendarProperty = this.name;
        rich_calendar_after_render.call(richCalendar.data('datepicker'));

        return richCalendar;
    }

    public updateRichCalendar = (richCalendar: JQuery<HTMLElement>) => {
        var weekdays = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه شنبه', 'چهار شنبه', '\u067E\u0646\u062C\u200C\u0634\u0646\u0628\u0647', 'جمعه'];
        var headerRowHtml = "";
        for (let i = 0; i < weekdays.length; ++i) {
            headerRowHtml += '<div class="header-row-cell">' + weekdays[i] + '</div>';
        }
        $(".rich-calendar .header-row").html(headerRowHtml);

        this.richTable.calendarProperty = this.name;
        this.filter = richCalendar.find('.table-days tbody tr td').first().attr('data-unix') + '-' + richCalendar.find('.table-days tbody tr td').last().attr('data-unix');

        richCalendar.find('.datepicker-navigator .pwt-btn-next').attr('id', 'datePickerNavigator');

        var table_icon = $('<i class="fal fa-list-alt fa-flip-horizontal back-to-rich-table" aria-hidden="true"></i>');
        richCalendar.find('.datepicker-navigator .pwt-btn-next').append(table_icon);
        richCalendar.on("click", '.back-to-rich-table', function (event) {
            event.stopPropagation();
            (<any>window).state.richCalendarToRichTable(richCalendar);
        });

        $('.tooltip').remove();
    }

    public setFilter(filterQuery) {
        this.filter = '';
        this.richTable.page = 1;
        if (filterQuery.hasOwnProperty('filter_value')) {
            this.filter = filterQuery['filter_value'];
        } else {
            var hasFrom = filterQuery.hasOwnProperty('filter_from') && filterQuery['filter_from'] !== "";
            var hasTo = filterQuery.hasOwnProperty('filter_to') && filterQuery['filter_to'] !== "";

            if (hasFrom) {
                this.filter = filterQuery['filter_from'];
            }
            if (hasFrom || hasTo) {
                this.filter += '-';
            }
            if (hasTo) {
                this.filter += filterQuery['filter_to'];
            }
        }
    }
}


enum SortType {
    Descending,
    Ascending,
}

(<any>window).state = new State();

function isObvious(richTable: RichTable): boolean {
    let name = richTable.name;
    if (name.indexOf("_") != -1 && name.indexOf("@") != -1) {
        let constFilteredColumn = name.substring(name.indexOf("_") + 1, name.indexOf("@"));
        let notFiltered = true;
        let mainRichTableName = name.substring(0, name.indexOf('_'));
        let mainRichTable = (<any>window).state.getRichTableByName(mainRichTableName);
        let equalColumn = 0;
        for (let i = 0; i < richTable.columns.length; i++) {
            equalColumn = 0;
            if (richTable.columns[i].filter == "" || richTable.columns[i].name == constFilteredColumn) {
                continue;
            }
            for (let j = 0; j < mainRichTable.columns.length; j++) {
                if (richTable.columns[i].name == mainRichTable.columns[j].name && richTable.columns[i].filter == mainRichTable.columns[j].filter) {
                    equalColumn = 1;
                    break;
                }
            }
            if (!equalColumn) {
                notFiltered = false;
                break;
            }
        }
        return (richTable.sortedColumn == "" || (richTable.sortedColumn == mainRichTable.sortedColumn && richTable.sortType == mainRichTable.sortType)) && (richTable.calendarProperty == "" || richTable.calendarProperty == mainRichTable.calendarProperty) && (richTable.groupBy == "" || richTable.groupBy == mainRichTable.groupBy) && richTable.page === 1 && notFiltered;
    }
    return false;
}

function stringifyJson(obj: any) {
    var cache = [];
    var stringified = JSON.stringify((<any>window).state, function (key, value) {
        if (typeof value === 'object' && value !== null) {
            if (cache.indexOf(value) !== -1) {
                try {
                    return JSON.parse(JSON.stringify(value));
                } catch (error) {
                    return;
                }
            }
            cache.push(value);
        }
        if (key == "controller") {
            return;
        }
        return value;
    });
    return stringified;
}

function sendAjaxRequest(controller: string, element: any, richTableName: string, cause: string = "", filterPickListCountFor: string = "", change_url: boolean = true, useBusyIndicator = true, update_notify_hash: string = undefined, columnAnalysisFor: string = "") {
    let query = get_query_from_url();
    if (query.hasOwnProperty('state')) {
        delete query['state'];
    }
    if (query.hasOwnProperty('rich_table')) {
        delete query['rich_table'];
    }
    if (query.hasOwnProperty('cause')) {
        delete query['cause'];
    }

    if(element && element.attributes){
        for (let entry of element.attributes)
        {
            if (entry.name.startsWith("parameters-")) {
                var name = entry.name.substring(11);
                query[name] = entry.nodeValue;
            }
        }
    }
    
    
    query['state'] = (<any>window).state.serialize(controller, richTableName);
    query['rich_table'] = richTableName
    query['cause'] = cause;
    if (filterPickListCountFor !== "") {
        query['filter_picklist_count_for'] = filterPickListCountFor;
    }
    if (columnAnalysisFor !== "") {
        query['column_analysis_for'] = columnAnalysisFor;
    }
    if (update_notify_hash) {
        query["update_notify_hash"] = update_notify_hash;
    }

    var query_string = query_to_query_string(query);

    let formUrl;
    if (controller == "" || controller == undefined) {
        formUrl = 'GetRichTable' + query_string;
    }
    else {
        formUrl = get_address_without_controller((<any>window).location.href) + '/' + controller + '/GetRichTable' + query_string;
    }

    return trigger_richtable_ajaxs(null, $(element), null, formUrl, 'get', undefined, undefined, undefined, controller, change_url, useBusyIndicator);
}

function initialMakeGroupBy(data: any) {
    var container = undefined;
    while (container == undefined) {
        container = $("[rich-table-name = " + data.rich_table + "]");
    }
    var name = data.rich_table;
    var controller = name;
    var values = data.enumValues.split(',');
    var property_name = data.groupBy;

    var mainColumn = (<any>window).state.findRichtablColumn(name, property_name);
    var mainTable = mainColumn.richTable;
    mainTable.groupBy = property_name;
    var last_element = container;

    var tempRichTable = new RichTable(mainTable.name);
    for (let j = 0; j < tempRichTable.columns.length; j++) {
        tempRichTable.columns.push(new Column(mainTable.columns[j].name));
        tempRichTable.columns[j].filter = mainTable.columns[j].filter;
    }

    for (var index = 0; index < values.length - 1; index++) {

        mainTable.sortedColumn = tempRichTable.sortedColumn;
        mainTable.sortType = tempRichTable.sortType;
        mainTable.calendarProperty = tempRichTable.calendarProperty;
        mainTable.columns = [];
        for (let j = 0; j < tempRichTable.columns.length; j++) {
            mainTable.columns.push(new Column(tempRichTable.columns[j].name));
            mainTable.columns[j].filter = tempRichTable.columns[j].filter;
        }

        if (!values[index]) {
            continue;
        }
        var parts = values[index].split('#', 2);
        if (parts.length < 2) {
            continue;
        }
        var title = parts[0];
        var number = parts[1];

        var group_container = $('<div class="rich-table-group"><i class="fas fa-plus fa-lg plus"></i><i class="fas fa-minus fa-lg minus"></i>&nbsp;<div class="rich-table-group-title">' + title + '</div></div>');
        var new_container = $('<div class="rich-table-container" propertyName="' + property_name + '" property_value="' + number + '"></div>');
        group_container.append(new_container);

        var newName = name + '_' + property_name + '@' + number;
        var newColumn = (<any>window).state.findRichtablColumn(newName, property_name);

        mainTable.columns.push(new Column(property_name));
        mainTable.columns[0].filter = number;
        for (var i = 0; i < mainTable.columns.length; i++) {
            var tempColumn = newColumn.richTable.findColumn(mainTable.columns[i].name);
            if (tempColumn.filter == "")
                tempColumn.filter = mainTable.columns[i].filter;
        }
        if (newColumn.richTable.sortedColumn == "") {
            newColumn.richTable.sortedColumn = mainTable.sortedColumn;
            newColumn.richTable.sortType = mainTable.sortType;
        }

        mainTable.sortedColumn = newColumn.richTable.sortedColumn;
        mainTable.sortType = newColumn.richTable.sortType;
        mainTable.calendarProperty = newColumn.richTable.calendarProperty;
        mainTable.columns = [];
        for (let j = 0; j < newColumn.richTable.columns.length; j++) {
            mainTable.columns.push(new Column(newColumn.richTable.columns[j].name));
            mainTable.columns[j].filter = newColumn.richTable.columns[j].filter;
        }
        var request_id = sendAjaxRequest(controller, new_container, name);

        new_container.attr('request-id', request_id);

        group_container.insertAfter(last_element);
        last_element = group_container;
    }

    $('[rich-table-name="' + name + '"] tr').slide_up_row(true);
    $('[rich-table-name="' + name + '"]').slide_up_and_remove();
}

function fixPickListFilterUrl(url) {
    var index = url.indexOf('filter_value');
    if (index === -1) {
        return url;
    }
    var urlValues = url.substr(index);
    urlValues = urlValues.split('&');
    for (var i = 0; i < urlValues.length; i++) {
        urlValues[i] = urlValues[i].split('=');
    }
    for (var i = 0; i < urlValues.length; i++) {
        if (!urlValues[i][0].includes('filter_value')) {
            urlValues[i][0] = '&' + urlValues[i][0];
            break;
        }
        if (i !== urlValues.length - 1 && urlValues[i][0] == urlValues[i + 1][0]) {
            var value = urlValues[i][1];
            urlValues[i + 1][1] += '_' + value;
            urlValues.splice(i, 1);
            i--;
        }
    }
    var urlVals = '';
    for (var i = 0; i < urlValues.length; i++) {
        urlVals += urlValues[i][0] + '=' + urlValues[i][1];
    }
    return url.substr(0, index) + urlVals;
}

function getRichTableFromAjaxResult(dis, data): JQuery<HTMLElement> {
    var table = dis.clicked_element.is('table') ? dis.clicked_element
        : dis.clicked_element.parents('.pagination,.rich-table-settings-card').length > 0 ? $('table[rich-table-name="' + dis.clicked_element.closest('[rich-table-name]').attr('rich-table-name') + '"]')
            : dis.clicked_element.parents('table').first();

    if (table.length == 0) {
        table = $('table[rich-table-name="' + data.name + '"]');
    }

    return table;
}

function renderRichTable(request_id, data): void {
    var container;

    var isCalendar = (<any>window).state.isCalendarMode(data.name);
    if (!isCalendar) {
        let new_table = $(data.table).filter(function (index, element) { return element.nodeType != 3 || element.nodeValue.trim() != "" });
        var name = data.name;
        var new_name = name;
        var new_rows = new_table.find('tbody tr');
        var dont_insert = false;
        var isGroupedBy = false;
        var group_container = $('.rich-table-group [request-id="' + request_id + '"]');
        if (group_container.length > 0) {
            isGroupedBy = true;
            var table = $('<table />');
            group_container.append(table);

            var isFolded = group_container.parent().hasClass('folded');
            if (isFolded) {
                new_table.filter('table').find('tr').each(function () {
                    $(this).slide_up_row(false, 0);
                });
                new_table.filter('.pagination-container,.rich-table-settings-card').hide();
            }

            var title = group_container.parent().find('.rich-table-group-title');
            title.text(title.text() + ' (' + data.totalCount + ')');
            if (data.totalCount === 0) {
                group_container.parent().addClass('no-item');
            }

            if (new_rows.length === 0 && !isFolded) {
                group_container.parent().slide_up_and_remove();
                dont_insert = true;
            }
        } else {
            var table = getRichTableFromAjaxResult(this, data);
            $('[rich-table-name="' + name + '"]').not('table').remove();
        }

        if (!dont_insert) {
            new_table.attr('rich-table-name', new_name);

            if (new_name.indexOf('_') != -1) {
                let absolute_name = name.split('_', 2)[0];
                new_table.find('[href]').each(function (index, item) {
                    var href = $(item).attr('href');
                    href = href.replaceAll('rich_table=' + absolute_name, 'rich_table=' + new_name);
                    $(item).attr('href', href);
                });
            }

            var rows = table.find('tr');

            var pageSize = $(data.table).closest('table').attr('page_size');
            new_table.find(".size-slider")
                .slider({
                    max: 50,
                    min: 5,
                    range: "min",
                    value: pageSize,
                })
                .slider("pips", {
                    first: "pip",
                    last: "pip"
                }).slider('float');

            table.replaceWith(new_table);

            if (rows.length === 0 && !isGroupedBy) {
                new_table.wrapAll('<div class="rich-table-container" />').parent().hide().slideDown();
            }

            new_table.addClass('initialized');
            new_table.scan();

            if (new_table.closest('table').attr('has-details') == 'true') {
                let detailsPart = $('.rich-table-details-container[rich-table-name^="' + new_name + '"]');
                var urlId = get_parameter_by_name('id');
                if (data.cause === 'InitializeRichTable' || data.cause === 'Filtering') {
                    if (urlId > 0 || (urlId != undefined && urlId != '0')) {
                        new_table.closest('table').find('tbody tr[data-id=' + urlId + ']').click();
                    } else if (new_table.closest('table').find('tbody tr').length === 1) {
                        new_table.closest('table').find('tbody tr').click();
                    }
                }
            }

            let calendarDefaultProperty = new_table.closest('table').attr('default-calendar-property');
            if (calendarDefaultProperty !== undefined && calendarDefaultProperty != "") {
                new_table.closest('table').find('th[name=' + calendarDefaultProperty + ']').find('.calendar').trigger('click');
            }

            if (new_table.is('.card-body table')) {
                var label = new_table.closest('.card').find('.card-header label');

                var text = " (" + data.totalCount + ") ";
                var count = label.find('.rich-table-count');
                if (count.length > 0) {
                    count.text(text);
                } else {
                    label.html(label.html() + "<span class='rich-table-count'>" + text + "</span>");
                }

                label.trigger('change');
            }
        }

        container = new_table.closest('.rich-table-container');
    } else {
        var calendar = this.clicked_element;
        container = calendar.closest('.rich-table-container');
        var name = calendar.attr('rich-table-name');

        if (data.from != null && calendar.find('.table-days tbody tr td').first().data('unix') == data.from) {
            $(calendar).find("span.item-in-calendar").remove();
        }

        $.each(data.list, function () {
            var itemHtml = $('<span class="item-in-calendar">' + this.html + '</span>');
            var dateInPersian = new persianDate.unix(this.date).toLocale('en');
            var dataString = [dateInPersian.year(), dateInPersian.month(), dateInPersian.date()].join(',');
            var dayElement = $(calendar).find("td[data-date='" + dataString + "']");
            var items = $(dayElement).find(".item-in-calendar");
            var moreElementSpan = $(dayElement).find('.more-element-container');
            if ($(items).length > 3) {
                var more_item_element = $(dayElement).find('[data-more-item]');
                if (dayElement.find('.more-calendar-item').length == 0) {
                    more_item_element = $('<span class="show-more-calendar-item clickable"></span>');
                    var lastElement = $(items).last().clone();
                    $(lastElement).css('display', 'none').addClass('more-calendar-item');
                    $(moreElementSpan).append($(lastElement));
                    $(items).last().remove();
                    $(dayElement).append(more_item_element);
                }
                $(itemHtml).css('display', 'none').addClass('more-calendar-item');
                $(moreElementSpan).append(itemHtml);
                $(itemHtml).parent().scan();

                $(dayElement).find('.show-more-calendar-item').text(($(items).length - 2) + " مورد دیگر");
                $(items).scan();
            } else {
                if (moreElementSpan.length == 0) {
                    moreElementSpan = $("<span class=\"more-element-container\"></span>");
                    $(dayElement).append(moreElementSpan);
                }
                $(moreElementSpan).append(itemHtml);
                $(itemHtml).parent().scan();
            }
        });
    }
    if (typeof after_scan !== 'undefined') {
        after_scan();
    }

    if (name) { // debug fact: in calendar mode name is undefined
        let richTable = (<any>window).state.getRichTableByName(name);
        richTable.after_render.call(richTable);
    }

    container.attr('sparse-mode-workspace', data.name + "RichTable");

    setTimeout(function () {
        fix_rich_tables_width();
    }, 200);

    let rich_table_event = (<any>window).rich_table_event || {};
    if (rich_table_event[name] && rich_table_event[name]["success"]) {
        rich_table_event[name]["success"].call(this, data);
    }
}

function appendMoreRows(data): void {
    var table = $('table[rich-table-name="' + data.name + '"]');

    var new_table = $(data.table);
    var new_rows = new_table.find('tbody tr');
    var new_show_more_button = new_table.findSelf('.show-more-button');

    new_table.findSelf('.modal').scan();

    table.find('tbody tr:last').addClass('dynamic-loaded-seprator');
    table.find('tbody').append(new_rows);
    $('.show-more-button[rich-table-name="' + data.name + '"]').replaceWith(new_show_more_button);

    new_rows.slide_down_row();

    $(table).parent().scan();
}

function rich_calendar_after_render() {
    if (this.model.navigator) {
        this.model.navigator.liveAttach();
    }

    var column = (<any>window).state.getRichTableColumn($(this.model.inputElement));
    if (this.model.state.viewMode === "day" && (typeof event === 'undefined' || (<any>event).target.className !== "pwt-btn pwt-btn-switch") &&
        column.richTable.isCalendarMode()) {
        column.updateRichCalendar($(this.model.inputElement));
        column.update($(this.model.inputElement), 'RichCalendarUpdate');
    }
}

function processUpdateNotifyResult(data) {
    let richTable = (<any>window).state.getRichTableByName(data.name);
    var table = richTable.getTableElement();
    var columnLength = table.find("thead tr th").length;

    if (data.isUpdated == true && table.attr('has-update-notify-alert') !== '1') {
        var has_auto_update = table.attr('has-auto-update') === 'true';
        var update_btn_html = has_auto_update
            ? "<span>(در حال بروزرسانی)</span>"
            : "<a class='text-info update-btn'>(به روزرسانی)</a>";

        var notify_row = $("<tr class='bg-warning busy-indicator-winker'><th colspan = '" + columnLength + "'  class='text-center' ><p class='mb-0'> داده ها تغییر کرده است. " + update_btn_html + "</p></th></tr>");
        table.find("thead tr:first").before(notify_row);

        if (!has_auto_update) {
            var update_btn = notify_row.find('.update-btn');
            update_btn.on('click', function (event) {
                richTable.update({ currentTarget: this }, 'ManuallUpdateByUpdateNotify');
            });
        }
        else {
            setTimeout(function () {
                richTable.update({ currentTarget: notify_row }, 'ManuallUpdateByUpdateNotify');
            }, 1000);
        }

        table.attr('has-update-notify-alert', '1');

        notify_row.slide_down_row();
    }
}

function getHash(str, algo = "SHA-256") {
    let strBuf = new TextEncoder().encode(str);
    return crypto.subtle.digest(algo, strBuf)
        .then(hash => {
            let result = '';
            const view = new DataView(hash);
            for (let i = 0; i < hash.byteLength; i += 4) {
                result += ('00000000' + view.getUint32(i).toString(16)).slice(-8);
            }
            return result;
        });
}

jQuery(document).ready(function ($) {
    $(document).on('click', 'table[rich-table-name] th .icon-container .remove-filter', function (event) {
        var richtable = (<any>window).state.getRichTable(this);
        var column_name = $(this).closest('th').attr('name');

        // As currently only having a filter will make a column to be in state, so we completely remove
        // the column from the state
        richtable.columns = richtable.columns.filter(function (i) { return i.name !== column_name });

        richtable.update(event, 'RemoveFilter');
    });
});

function PlaceFilterPopoverStringType() {
    if ($('#filter-popover-body-string').length > 0) {
        return;
    }

    var popover = $(`<div id="filter-popover-body-string" hidden>
                        <form class="form-inline" method="GET" data-type="string">
                            <input name="filter_key" type="hidden" />
                            <input name="rich_table" type="hidden" />
                            <input name="filter_value" type="text" class="form-control" />
                            <button class="btn btn-flat popover-submit-button" type="submit">
                                <i class="fa fa-filter search-icon"></i>
                            </button>
                        </form>
                    </div>`);

    $('body').append(popover);
}


function PlaceFilterPopoverBooleanType() {
    if ($('#filter-popover-body-boolean').length > 0) {
        return;
    }

    var popover = $(`<div id="filter-popover-body-boolean" hidden>
                        <form class="form-inline" method="GET" data-type="boolean">
                            <input name="filter_key" type="hidden" />
                            <input name="rich_table" type="hidden" />
                            <input name="filter_value" type="checkbox" value="true" class="form-control boolean-input-value true-input" />
                            <label class="col-form-label boolean-label-value true-label">&#x628;&#x644;&#x647;</label>
                            <input name="filter_value" type="checkbox" value="false" class="form-control boolean-input-value false-input" />
                            <label class="col-form-label boolean-label-value false-label">&#x62E;&#x6CC;&#x631;</label>
                            <input name="filter_value" type="checkbox" value="null" class="form-control boolean-input-value null-input" />
                            <label class="col-form-label boolean-label-value null-label">&#x646;&#x62F;&#x627;&#x631;&#x62F;</label>
                                <button class="btn btn-flat boolean-submit-button popover-submit-button" type="submit">
                                    <i class="fa fa-filter search-icon"></i>
                                </button>
                        </form>
                     </div>`);

    $('body').append(popover);
}


function PlaceFilterPopoverIntType() {
    if ($('#filter-popover-body-int').length > 0) {
        return;
    }

    var popover = $(`<div id="filter-popover-body-int" hidden>
                        <form class="form-inline form-horizontal" method="GET" data-type="int">
                            <input name="filter_key" type="hidden" />
                            <input name="rich_table" type="hidden" />
                            <div class="slider" tabindex="0" off-label="عدد" on-label="بازه"><input exact-name type="checkbox" data-val="true" id="Type" name="Type" value="true" class="form-control" /><label for="Type"></label></div><i class='valid-tooltip fas fa-check'></i><i class='invalid-tooltip fas fa-times'></i>
                            <input data-show-when="Type:unchecked" make-disable="Type:unchecked" exact-name class="form-control toggled-input-content boolean-input-value true-input value-input" placeholder="&#x645;&#x642;&#x62F;&#x627;&#x631;" type="text" id="richtable_int_filter_value" name="filter_value" value="" /><i class='valid-tooltip fas fa-check'></i><i class='invalid-tooltip fas fa-times'></i>
                            <input data-show-when="Type:checked" make-disable="Type:unchecked" exact-name class="form-control toggled-input boolean-input-value true-input from-input" placeholder="&#x627;&#x632;" type="text" id="richtable_int_filter_from" name="filter_from" value="" /><i class='valid-tooltip fas fa-check'></i><i class='invalid-tooltip fas fa-times'></i>
                            <input data-show-when="Type:checked" make-disable="Type:unchecked" exact-name class="form-control toggled-input boolean-input-value true-input toward-input" placeholder="&#x62A;&#x627;" type="text" id="filter_to" name="filter_to" value="" /><i class='valid-tooltip fas fa-check'></i><i class='invalid-tooltip fas fa-times'></i>
                                <button class="btn btn-flat popover-int-submit-button popover-submit-button" type="submit">
                                    <i class="fa fa-filter search-icon"></i>
                                </button>
                            <input name="numberFilterViewModel.Type" type="hidden" value="false" />
                        </form>
                     </div>`);

    $('body').append(popover);
}


function PlaceFilterPopoverDateType() {
    if ($('#filter-popover-body-date').length > 0) {
        return;
    }

    var popover = $(`<div id="filter-popover-body-date" hidden>
                        <form class="form-inline" method="GET" data-type="date">
                            <input name="filter_key" type="hidden" />
                            <input name="rich_table" type="hidden" />
                            <input class="date-time-alt" unique-id="time_721" name="filter_from" type="hidden" value="1615729155480"/><input exact-name placeholder="&#x627;&#x632;" data-val="true" id="richtable_date_filter_from" value="1399/12/24" class="form-control" unique-id="time_721" data-select-time="false" data-select-second="false" autocomplete="off" seprated-inputs="false" data-val-regex-pattern="[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]\/[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]\/[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]" data-val-regex="&#x62A;&#x627;&#x631;&#x6CC;&#x62E; &#x648;&#x627;&#x631;&#x62F; &#x634;&#x62F;&#x647; &#x627;&#x634;&#x62A;&#x628;&#x627;&#x647; &#x627;&#x633;&#x62A;" name="filter_fromUI" type="text" /><i class='valid-tooltip fas fa-check'></i><i class='invalid-tooltip fas fa-times'></i>
                            <input class="date-time-alt" unique-id="time_4126" name="filter_to" type="hidden" value="1615729155480"/><input exact-name placeholder="&#x62A;&#x627;" data-val="true" id="richtable_date_filter_to" value="1399/12/24" class="form-control" unique-id="time_4126" data-select-time="false" data-select-second="false" autocomplete="off" seprated-inputs="false" data-val-regex-pattern="[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]\/[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]\/[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]" data-val-regex="&#x62A;&#x627;&#x631;&#x6CC;&#x62E; &#x648;&#x627;&#x631;&#x62F; &#x634;&#x62F;&#x647; &#x627;&#x634;&#x62A;&#x628;&#x627;&#x647; &#x627;&#x633;&#x62A;" name="filter_toUI" type="text" /><i class='valid-tooltip fas fa-check'></i><i class='invalid-tooltip fas fa-times'></i>
                                <button class="btn btn-flat popover-submit-button" type="submit">
                                    <i class="fa fa-filter search-icon"></i>
                                </button>
                        </form>
                     </div>`);

    $('body').append(popover);
}


function PlaceFilterPopoverDatetimeType() {
    if ($('#filter-popover-body-datetime').length > 0) {
        return;
    }

    var popover = $(`<div id="filter-popover-body-datetime" hidden>
                        <form class="form-inline" method="GET" data-type="datetime">
                            <input name="filter_key" type="hidden" />
                            <input name="rich_table" type="hidden" />
                            <input class="date-time-alt" unique-id="time_1628" name="filter_from" type="hidden" value="1615729155480"/><input exact-name placeholder="&#x627;&#x632;" data-val="true" id="richtable_datetime_filter_from" value="1399/12/24 17:09" class="form-control" unique-id="time_1628" data-select-time="true" data-select-second="false" autocomplete="off" seprated-inputs="false" data-val-regex-pattern="[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]\/[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]\/[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d] [&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]\:[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]" data-val-regex="&#x62A;&#x627;&#x631;&#x6CC;&#x62E; &#x648;&#x627;&#x631;&#x62F; &#x634;&#x62F;&#x647; &#x627;&#x634;&#x62A;&#x628;&#x627;&#x647; &#x627;&#x633;&#x62A;" name="filter_fromUI" type="text" /><i class='valid-tooltip fas fa-check'></i><i class='invalid-tooltip fas fa-times'></i>
                            <input class="date-time-alt" unique-id="time_1983" name="filter_to" type="hidden" value="1615729155480"/><input exact-name placeholder="&#x62A;&#x627;" data-val="true" id="richtable_datetime_filter_to" value="1399/12/24 17:09" class="form-control" unique-id="time_1983" data-select-time="true" data-select-second="false" autocomplete="off" seprated-inputs="false" data-val-regex-pattern="[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]\/[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]\/[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d] [&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]\:[&#x6F0;-&#x6F9;|\d][&#x6F0;-&#x6F9;|\d]" data-val-regex="&#x62A;&#x627;&#x631;&#x6CC;&#x62E; &#x648;&#x627;&#x631;&#x62F; &#x634;&#x62F;&#x647; &#x627;&#x634;&#x62A;&#x628;&#x627;&#x647; &#x627;&#x633;&#x62A;" name="filter_toUI" type="text" /><i class='valid-tooltip fas fa-check'></i><i class='invalid-tooltip fas fa-times'></i>
                            <button class="btn btn-flat popover-submit-button" type="submit">
                                <i class="fa fa-filter search-icon"></i>
                            </button>
                        </form>
                     </div>`);

    $('body').append(popover);
}


function PlaceFilterPopoverPicklistType() {
    if ($('#filter-popover-body-picklist').length > 0) {
        return;
    }

    var popover = $(`<div id="filter-popover-body-picklist" hidden>
                        <form class="form-inline" method="GET">
                            <input asp-area="" class="search-box-filter-popover" placeholder="&#x62C;&#x633;&#x62A;&#x62C;&#x648;..." type="text">
                            <input name="filter_key" type="hidden" />
                            <input name="rich_table" type="hidden" />
                            <ul class="list-group" style="max-height:60vh;">
                            <li class="list-group-item">
                            <input class="select-all-li filter-popover-list" state="0" type="checkbox" style="width:auto !important; margin:0px;" />
                            <label class="">&#x627;&#x646;&#x62A;&#x62E;&#x627;&#x628; &#x647;&#x645;&#x647;</label>
                            </li>
                            <li></li>
                            </ul>
                            <button class="btn btn-flat popover-submit-button" type="submit">
                                <i class="fa fa-filter search-icon"></i>
                            </button>
                        </form>
                     </div>`);

    $('body').append(popover);
}


function PlaceFilterPopoverObjectType() {
    if ($('#filter-popover-body-object').length > 0) {
        return;
    }

    var popover = $(`<div id="filter-popover-body-object" hidden>
                        <form class="form-inline" method="GET" data-type="object">
                            <input name="filter_key" type="hidden" />
                            <input name="rich_table" type="hidden" />
                            <select class="filter-select2" name="filter_value" class-name="">
                            <option></option>
                            </select>
                            <button class="btn btn-flat popover-submit-button" type="submit">
                                <i class="fa fa-filter search-icon"></i>
                            </button>
                        </form>
                     </div>`);

    $('body').append(popover);
}


function PlaceFilterPopoverObjectMultipleType() {
    if ($('#filter-popover-body-object-multiple').length > 0) {
        return;
    }

    var popover = $(`<div id="filter-popover-body-object-multiple" hidden>
                        <form class="form-inline" method="GET" data-type="object">
                            <input name="filter_key" type="hidden" />
                            <input name="rich_table" type="hidden" />
                            <select class="filter-select2" name="filter_value" class-name="" multiple="multiple">
                            <option></option>
                            </select>
                            <button class="btn btn-flat popover-submit-button" type="submit">
                                <i class="fa fa-filter search-icon"></i>
                            </button>
                        </form>
                     </div>`);

    $('body').append(popover);
}

function initHierarchyDiagram(nodes: any[], tableName: string, controller: string): void {
    var $$ = go.GraphObject.make;
    var diagramId = 'hierarchy-diagram-' + tableName;

    var existingDiagram = go.Diagram.fromDiv(diagramId);
    if (existingDiagram) {
        existingDiagram.div = null;
    }

    var diagram = $$(go.Diagram, diagramId, {
        layout: $$(go.TreeLayout, {
            angle: 90,
            layerSpacing: 60,
            nodeSpacing: 20,
            arrangement: go.TreeLayout.ArrangementHorizontal,
        }),
        'animationManager.isEnabled': false,
        allowMove: false,
        allowCopy: false,
        allowDelete: false,
    });

    diagram.nodeTemplate =
        $$(go.Node, 'Auto',
            { cursor: 'pointer' },
            $$(go.Shape, 'RoundedRectangle',
                { fill: '#216bbb', stroke: null },
                new go.Binding('fill', 'color')
            ),
            $$(go.Panel, 'Vertical',
                { margin: new go.Margin(8, 12, 8, 12) },
                $$(go.TextBlock,
                    {
                        font: 'bold 13.33px Yekan',
                        stroke: 'white',
                        textAlign: 'center',
                        maxSize: new go.Size(180, NaN),
                        wrap: go.TextBlock.WrapFit,
                    },
                    new go.Binding('text', 'label')
                ),
                $$(go.Panel, 'Vertical',
                    { margin: new go.Margin(4, 0, 0, 0) },
                    new go.Binding('itemArray', 'subLabels'),
                    {
                        itemTemplate:
                            $$(go.Panel,
                                $$(go.TextBlock,
                                    {
                                        font: '11px Yekan',
                                        stroke: 'rgba(255,255,255,0.8)',
                                        textAlign: 'center',
                                    },
                                    new go.Binding('text')
                                )
                            )
                    }
                )
            )
        );

    diagram.linkTemplate =
        $$(go.Link,
            { routing: go.Link.Orthogonal, corner: 4 },
            $$(go.Shape, { strokeWidth: 1.5, stroke: '#6c757d' }),
            $$(go.Shape, { toArrow: 'Standard', fill: '#6c757d', stroke: null })
        );

    diagram.model = new go.TreeModel(nodes.map(function (n) {
        return { key: n.id, parent: n.parentId ?? undefined, label: n.label, subLabels: n.subLabels, color: n.color };
    }));

    diagram.addDiagramListener('ObjectSingleClicked', function (e) {
        var part = e.subject.part;
        if (!(part instanceof go.Node)) return;

        var nodeId = part.data.key;
        var tableContainer = $('.hierarchy-view-container[data-hierarchy-for="' + tableName + '"]').closest('.rich-table-container');
        var detailsContainer = tableContainer.find('.rich-table-details-container[rich-table-name="' + tableName + '"]');
        detailsContainer.show();
        var query: any = {};
        query['id'] = nodeId;
        query['rich_table'] = tableName;

        var formUrl = get_address_without_controller((<any>window).location.href) + '/' + controller + '/GetDetails' + query_to_query_string(query);
        try_ajax_request(null, detailsContainer, null, formUrl, 'get', true, false, false, false, true);
    });
}

$(document).on('click', '.toggle-hierarchy-view-btn', function () {
    var btn = $(this);
    var tableName = btn.attr('data-hierarchy-for');
    var table = $('table[rich-table-name="' + tableName + '"]');
    var controller = table.attr('data-controller');
    var hierarchyContainer = $('.hierarchy-view-container[data-hierarchy-for="' + tableName + '"]');
    var tableContainer = table.closest('.rich-table-container');
    var isHierarchyActive = btn.hasClass('active');

    if (isHierarchyActive) {
        btn.removeClass('active');
        hierarchyContainer.hide();
        table.show();
        tableContainer.find('.pagination-container').show();
        tableContainer.find('.rich-table-details-container').show();
    } else {
        btn.addClass('active');
        table.hide();
        tableContainer.find('.pagination-container').hide();
        tableContainer.find('.rich-table-details-container').hide();
        hierarchyContainer.show();

        if (!hierarchyContainer.data('initialized')) {
            $.get(get_address_without_controller((<any>window).location.href) + '/' + controller + '/GetHierarchyNodes', { rich_table: tableName })
                .done(function (nodes) {
                    initHierarchyDiagram(nodes, tableName, controller);
                    hierarchyContainer.data('initialized', true);
                })
                .fail(function () {
                    hierarchyContainer.html('<div class="alert alert-danger m-3">خطا در بارگذاری درخت سلسله‌مراتب</div>');
                });
        }
    }
});
