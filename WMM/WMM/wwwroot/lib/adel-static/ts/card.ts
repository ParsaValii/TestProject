declare var maxWidth: number;
declare var cards: JQuery<Element>;
declare function scroll_to_card_if_need(card: Element): void;
declare function render_content_items(): void;
declare function set_iframe_auto_size(iframe: JQuery<Element>): void;
declare function get_multiline_text_content(element: JQuery<Element>);
declare function update_dict(dict1: any, dict2: any);
declare function setRichTextContent(element: JQuery<Element>, content: string);

interface Window {
    scroll_state: number;
    add_sperated_card_icons: any;
}
interface JQuery {
    moveChildToIndex(index: number, child: string | Element | Text | Array<Element | Text> | JQuery<Element>): JQuery<Element>;
    froalaEditor;
    textfill;
}

jQuery(document).ready(function ($) {
    make_ajax({
        'Cards/ChangeCardSize': {},

        'Cards/ChangeCardsOrder': {},

        'Cards/ChangeCardFontSize': {},

        'Cards/ChangeCardInitialIsFolded': {},
    });

    document.addEventListener("mousewheel", function (event: any) {
        if (event.ctrlKey) {
            var hoveredCard = $('.card[can-change-font-size=true]').filter(':hover');
            if (hoveredCard.length > 0) {
                hoveredCard.find('.fa-search-' + (event.deltaY > 0 ? 'minus' : 'plus')).click();
                event.preventDefault();
                return false;
            }
        }

        return true;
    }, { passive: false });
});

function initCards(elements) {
    if ($(elements).hasClass('card-container') || $(elements).children('.card-container').length > 0) {
        $(elements).find('.elite-card').each(function (i, v) {
            populate_elite_card($(v));
        });

        $(elements).find('.card').each(function () {
            $(this).css('padding', '0px');
            $(this).resizable({
                handles: 'w',

                resize: function (event, ui) {
                    ui.position.left = ui.originalPosition.left;

                    maxWidth = $(this).parents('.body-content').width();
                    if (ui.size.width > maxWidth) {
                        ui.size.width = maxWidth - 1;
                    }
                    maxWidth = $(this).parents('.body-content').width();
                    var columnSize = Math.ceil(($(this).width() / maxWidth) * 12);
                    var parentDiv = $(this).parent();
                    var classes = $(parentDiv).attr('class').split(' ');
                    for (var i = 0; i < classes.length; i++) {
                        if (classes[i].indexOf("col-md-") === 0) {
                            $(parentDiv).removeClass(classes[i]);
                        }
                    }
                    $(parentDiv).addClass('col-md-' + columnSize.toString());
                },
                stop: function (event, ui) {
                    $(this).css('width', "");
                    maxWidth = $(this).parents('.body-content').width();
                    var columnSize = Math.ceil(($(this).width() / maxWidth) * 12);
                    var containerId = $(this).parents('.card-container').attr('id');
                    try_ajax_request(null, $(this), null, '/Cards/ChangeCardSize?cardName=' + $(this).attr("name") + '&size=' + columnSize + '&tabName=' + get_active_tab_name(this) + '&container=' + containerId, 'get', true, false, false, false, true);
                }
            });
            var grid = $(this).parents('.body-content').width() / 12;
            $(this).resizable("option", "grid", [grid]);
        });

        $(elements).find(".card-grid-container").each(function () {
            $(this).sortable({
                handle: ".card-header",
                cancel: ".card-body",

                stop: function (event, ui) {
                    var orderedCards = "";
                    cards = $(this).find('.card:visible');
                    for (var i = 0; i < cards.length - 1; i++) {
                        orderedCards += $(cards[i]).attr("name") + ",";
                    }
                    orderedCards += $(cards[cards.length - 1]).attr("name");
                    var containerId = $(this).parent().attr('id');
                    render_content_items();
                    try_ajax_request(null, $(this), null, '/Cards/ChangeCardsOrder?orderedCards=' + orderedCards + '&tabName=' + get_active_tab_name(this) + '&container=' + containerId, 'get', true, false, false, false, true);
                }
            });
        });

        $(elements).find('.card-header .change-font').off('click').on('click', function (e) {
            var card = $(this).closest('.card');
            var cardBody = card.find('.card-body');
            var cardContainer = card.closest('.card-container');

            if (cardBody.css('display') !== 'none') {
                var fontSize = parseInt(cardBody.css('font-size'));

                if ($(this).hasClass('increase-font')) {
                    fontSize = (fontSize < 60) ? fontSize + 1 : fontSize;
                }
                else if ($(this).hasClass('decrease-font')) {
                    fontSize = (fontSize > 7) ? fontSize - 1 : fontSize;
                }

                cardBody.css({ 'font-size': fontSize + "px" });

                try_ajax_request(null, $(this), null, '/Cards/ChangeCardFontSize?cardName=' + card.attr('name') + '&fontSize=' + fontSize + '&tabName=' + get_active_tab_name(this) + '&container=' + cardContainer.attr('id'), 'post', true, false, false, false, true);

                change_card_body_elements_font_size(card);
            }
            e.stopPropagation();
        });

        $(elements).find('.card-container > .nav-tabs .nav-item').off('click').on('click', function (e) {
            if ($(this).find('.nav-link').hasClass('active')) {
                return;
            }

            filter_cards_based_on_tabs($(this), true);

            var container = $(this).closest('card-container');
            var order = $(this).attr('order') || '';
            var cardsOrder = order.split(',');

            container.attr('current', $(this).attr('name'));

            for (var i = 0; i < cardsOrder.length; i++) {
                var cardName = cardsOrder[i];

                var card = container.find('.card[name="' + cardName + '"].show');
                if (card.length === 0) {
                    cardsOrder.splice(i, 1);
                    i--;
                    continue;
                }

                container.find('.card-grid-container').moveChildToIndex(i, card.parent());
            }
        });

        $(elements).find('card-container>.nav-tabs .nav-item').each(function (i, v) {
            var name = $(this).attr('name') || '';

            if ($(this).closest('card-container').find('.card[tabs*=",' + name + ',"]').length === 0) {
                $(this).remove();
            }
        });

        $(elements).find('card-container>.nav-tabs').each(function (i, v) {
            if ($(this).find('.nav-item').length < 2) {
                $(this).remove();
            }
        });

        $(elements).find('card-container>.nav-tabs .nav-link.active').each(function (i, v) {
            filter_cards_based_on_tabs($(this).parent(), false);
        });

        $(elements).find('.initial-is-folded').on('click', function (this: Element, e) {
            var $this = $(this);

            var newInitialIsFolded = !$this.hasClass('active');

            var card = $this.closest('.card');
            var cardContainer = card.closest('.card-container');
            try_ajax_request(null, $(this), null, '/Cards/ChangeCardInitialIsFolded?cardName=' + card.attr('name') + '&initialIsFolded=' + newInitialIsFolded + '&tabName=' + get_active_tab_name(this) + '&container=' + cardContainer.attr('id'), 'post', true, false, false, false, true);

            card.parent().children('.card').each((index, element) => {
                let cardHeader = $(element).find('.card-header');
                cardHeader.find('.initial-is-folded').toggleClass('active');
                var isCurrentlyFolded = cardHeader.hasClass('card-collapsed');
                if (newInitialIsFolded != isCurrentlyFolded) {
                    cardHeader.click();
                }
            });

            e.stopPropagation();
        });

        $(elements).find('.card-header .show-shadow-office-action').off('click').on('click', function (e) {
            $(this).toggleClass('fas fa-ellipsis-v far fa-ellipsis-v-alt');
            $('.shadow-office-action-button').toggleClass('hide');
            $(document).find('.btn-square-text').textfill({
                maxFontPixels: 14
            });
            e.stopPropagation();
        });

        $(elements).find('.card').each(function () { change_card_body_elements_font_size($(this)); });
    }

    $(elements).find('.card-header.clickable').off('click').on('click', function (e) {
        if ($(e.target).is('.btn') || $(e.target).parents().is('.btn')) {
            return;
        }

        var $this = $(this);
        var cards = e.ctrlKey ? $('.card-header.clickable') : $this;
        var shouldBeFolded = !$this.hasClass('card-collapsed');

        cards.each(function (i, v) {
            toggleCardFold($(v), shouldBeFolded);
        });

        if (!shouldBeFolded) {
            window.scroll_state = 1;

            setTimeout(function () {
                scroll_to_card_if_need($this.parents('.card').get(0));
            }, 400);
        }
    });
}

function filter_cards_based_on_tabs(tab, use_animation) {
    var tabsUl = tab.closest('.nav-tabs');
    var name = tab.attr('name') || '';

    tabsUl.find('.nav-link').removeClass('active');
    tab.find('.nav-link').addClass('active');

    var cardContainer = tab.closest('card-container');
    var cards = cardContainer.find('.card');

    if (use_animation) {
        cards.not('[tabs*=",' + name + ',"]').removeClass('show').fadeOut(100);
        cards.filter('[tabs*=",' + name + ',"]').addClass('show');
        setTimeout(function () {
            cards.filter('[tabs*=",' + name + ',"]').fadeIn(300);

            setTimeout(function () {
                render_content_items();

                cards.filter('[tabs*=",' + name + ',"]').find('iframe.auto-size').each(function () {
                    set_iframe_auto_size($(this));
                });
            }, 30);
        }, 100);
    } else {
        cards.not('[tabs*=",' + name + ',"]').hide().removeClass('show');
        cards.filter('[tabs*=",' + name + ',"]').addClass('show').show();
    }
}

function populate_elite_card(card: JQuery<Element>) {
    let rowSeperated: boolean = card.get(0).hasAttribute('data-rowseperated');

    var body = card.find('.card-body');
    body.html('');
    var table = $('<table class="table table-bordered"><tbody></tbody></table>');
    body.append(table);

    //let cardGrids: JQuery[] = [card.parent()];
    //let newCardGridTemplate = cardGrids[0].clone(true, true);

    //var rowSelector = card.data('row-selector');
    //var columnSelector = card.data('column-selector');

    //var foundRows = $(rowSelector);

    //if (foundRows.length === 0) {
    //    card.parent().remove();
    //    return;
    //}

    //for (var i = 0; i < foundRows.length; i++) {
    //    var row = $(foundRows[i]);

    //    var columns = row.find(columnSelector);
    //    var columnsToAdd = columns.clone();

    //    let currentCardGrid = cardGrids[0];
    //    if (rowSeperated) {
    //        if (!cardGrids[i]) {
    //            let cardGridContainer = cardGrids[0].parent();
    //            cardGrids.push(newCardGridTemplate.clone());
    //            currentCardGrid = cardGrids[i];

    //            do {
    //                var newId = 'pc' + Math.floor(Math.random() * 10000);
    //            } while (cardGridContainer.find('#' + newId).length > 0);
    //            currentCardGrid.children('div:first').attr('id', newId);

    //            cardGridContainer.append(currentCardGrid);
    //        }

    //        currentCardGrid.find('.card-header label').text(columnsToAdd.first().text());
    //        columnsToAdd = columnsToAdd.slice(1);
    //    }

    //    var rowToAdd = $('<tr></tr>');
    //    rowToAdd.append(columnsToAdd);

    //    currentCardGrid.find('.card-body table tbody').append(rowToAdd);

    //    apply_ui_modifiers_classes(columnsToAdd);
    //}

    //for (let cardGrid of cardGrids) {
    //    cardGrid.children('div:first').addClass('initialized');
    //    cardGrid.find('.card-body table tbody').scan();
    //}
    let eliteCards: JQuery<Element>[] = [card];
    let newEliteCardTemplate = eliteCards[0].clone(true, true);

    var rowSelector = card.data('row-selector');
    var columnSelector = card.data('column-selector');

    var foundRows = $(rowSelector);

    if (foundRows.length === 0) {
        card.parent().remove();
        return;
    }

    for (var i = 0; i < foundRows.length; i++) {
        var row = $(foundRows[i]);

        var columns = row.find(columnSelector);
        var columnsToAdd = columns.clone();

        let currentEliteCard = eliteCards[0];
        if (rowSeperated) {
            if (!eliteCards[i]) {
                let eliteCardContainer = eliteCards[0].parent();
                eliteCards.push(newEliteCardTemplate.clone());
                currentEliteCard = eliteCards[i];

                do {
                    var newId = 'pc' + Math.floor(Math.random() * 10000);
                } while (eliteCardContainer.parent().find('#' + newId).length > 0);
                currentEliteCard.attr('id', newId);
                
                eliteCardContainer.append(currentEliteCard);
            }
            
            currentEliteCard.data('original-row', row);
            
            var header = columnsToAdd.first().text();
            currentEliteCard.find('.card-header label').text(header);
            for (var name in window.add_sperated_card_icons || {}) {
                if (header.indexOf(name) !== -1) {
                    currentEliteCard.find('.card-header .card-icon').removeClass().addClass('card-icon ' + window.add_sperated_card_icons[name]);
                    break;
                }
            }

            columnsToAdd = columnsToAdd.slice(1);
        }

        var rowToAdd = $('<tr></tr>');
        rowToAdd.append(columnsToAdd);

        currentEliteCard.find('.card-body table tbody').append(rowToAdd);

        apply_ui_modifiers_classes(columnsToAdd);

        var refineBy = card.attr('refine-by');
        if (refineBy && typeof window[refineBy] === 'function') {
            window[refineBy](currentEliteCard);
        }
    }

    for (let eliteCard of eliteCards) {
        eliteCard.addClass('initialized');
        eliteCard.find('.card-body table tbody').scan();
    }
}

function apply_ui_modifiers_classes(element: JQuery<Element>) {
    element.find('button[data-show-multi-line-text]').filter('.rich-text-inline *').each(function (i, v) {
        var text = get_multiline_text_content($(v));

        var textArea = $('<textarea data-rich-text="true" readonly></textarea>');

        textArea.insertAfter(v);
        setRichTextContent(textArea, text);

        $(v).parent().scan();

        $(v).remove();
    });
}

function get_active_tab_name(element) {
    return $(element).closest('card-container').find('.nav-tabs .nav-link.active').parent().attr('name') || '';
}

function toggleCardFold(card, folded) {
    if (folded) {
        if (card.hasClass('card-collapsed')) {
            return;
        }

        card.parents('.card').find('.card-body').slideUp();
        card.addClass('card-collapsed');
        card.find('i.glyphicon-chevron-down-anm').removeClass('glyphicon-chevron-down-anm').addClass('glyphicon-chevron-up-anm');
    } else {
        if (!card.hasClass('card-collapsed')) {
            return;
        }

        card.parents('.card').find('.card-body').slideDown();
        card.removeClass('card-collapsed');
        card.find('i.glyphicon-chevron-up-anm').removeClass('glyphicon-chevron-up-anm').addClass('glyphicon-chevron-down-anm');
    }
}

function rem_in_pixel() {
    var html = document.getElementsByTagName('html')[0];
    return parseInt(window.getComputedStyle(html)['fontSize']);
}

function change_card_body_elements_font_size(card) {
    if (card.attr('can-change-font-size') == "true") {
        card.find('.card-body *').filter(function () {
            var style = $(this).attr('style');
            return /font-size:[^;]+rem/.test(style) && !$(this).data('initial-font-size');
        }).each(function () {
            var font_size = $(this).css('font-size');
            $(this).attr('initial-font-size', font_size);
        });

        var factor = parseInt(card.find('.card-body').css('font-size')) / rem_in_pixel();
        card.find('.card-body *[initial-font-size]').each(function () {
            var new_font_size = parseInt($(this).attr('initial-font-size')) * factor;
            $(this).css({ 'font-size': new_font_size + 'px' });
        });
    }
}


function add_sperated_card_icon(icons) {
    window.add_sperated_card_icons = typeof window.add_sperated_card_icons === 'undefined' ? {} : window.add_sperated_card_icons;
    update_dict(window.add_sperated_card_icons, icons);
}
