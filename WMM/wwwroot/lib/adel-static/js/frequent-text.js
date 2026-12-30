let frequentTextModel = {
    receivedFrequentText: [],
    selectedTextareaContainer: null,
    selectedIndex: 0,
};
let getDisplayText = (text, threshold = 50) => text.length < threshold ? text : text.substr(0, threshold - 3) + '...';

window.initializeHandlers.push(function () {
    this.findSelf('textarea[data-can-suggest-frequent-text]').not('[data-rich-text=true]').each(function () {
        $(this).wrap('<div class="frequent-text-container" onkeyup="getFrequentText(event, this)"  onkeydown="removeFrequentText(event, this)">');

        $(this).on('focus', function (event) {
            if ($(this).val().length === 0) {
                getFrequentText(event, this);
            }
        });

        $(this).before('<div class="frequent-text-list"><div class="first-frequent-text"></div><div class="others-frequent-text"></div></div>');
    });

    this.findSelf('.modal').on('shown.bs.modal', function () {
        $(this).find('textarea[data-can-suggest-frequent-text]').not('[data-rich-text=true]').first().trigger('keyup');
    })
});

function getFrequentText(e, element) {
    let textarea = $(element).findSelf("textarea");
    let p = textarea.val().substr(0, textarea[0].selectionEnd).split("\n");
    let textareaContainer = textarea.closest(".frequent-text-container");
    if ([37 /* Left */, 38 /* Up */, 39 /* Right */, 40 /* Down */, 27 /* Esc */].includes(e.keyCode)) {
        if ([37, 39].includes(e.keyCode)) {
            if ([37].includes(e.keyCode) && textarea[0].selectionEnd === textarea.val().length) {
                if (textareaContainer.find(".fr-view").length === 0) {
                    let oldText = p.slice(0, p.length - 1);
                    textarea.val(oldText.join("\n") + (oldText.length > 0 ? "\n" : "") + frequentTextModel.receivedFrequentText[frequentTextModel.selectedIndex].text);
                }
                updateFrequentText(textareaContainer, frequentTextModel.receivedFrequentText[frequentTextModel.selectedIndex].id);
            }
            textareaContainer.find(".frequent-text-list").find(`span`).tooltip("hide");
            setFrequentTextInvisible(textareaContainer);
            textareaContainer.find(".frequent-text-list").removeClass("frequent-text-list-in-selection");
        } else if (e.keyCode === 40) {
            frequentTextModel.selectedIndex = (frequentTextModel.selectedIndex + 1) % frequentTextModel.receivedFrequentText.length;
            setSelectedFrequentText(textarea);
        } else if (e.keyCode === 38) {
            frequentTextModel.selectedIndex = (frequentTextModel.selectedIndex - 1) % frequentTextModel.receivedFrequentText.length;
            if (frequentTextModel.selectedIndex === -1) {
                frequentTextModel.selectedIndex = frequentTextModel.receivedFrequentText.length - 1;
            }
            setSelectedFrequentText(textarea);
        } else if (e.keyCode === 27) {
            e.preventDefault();
            e.stopPropagation();
            textareaContainer.find(".frequent-text-list").removeClass("frequent-text-list-in-selection");
            setFrequentTextInvisible(textareaContainer);
        }
        return;
    }
    frequentTextModel.selectedTextareaContainer = textareaContainer;
    let inputText = ($(this).find(".fr-view").length === 0) ? p[p.length - 1] : $($(this).find(".fr-view").find("p")[$(this).find(".fr-view").find("p").length - 1]).text();
    let field = textarea.attr("name") ?? "";
    getFrequentTextFromServer(inputText, field);
}

function removeFrequentText(e, element) {
    let textarea = $(element).findSelf("textarea");
    let textareaContainer = textarea.closest(".frequent-text-container");
    if (textareaContainer.find(".frequent-text-list").hasClass("frequent-text-list-in-selection")) {
        e.preventDefault();
        e.stopPropagation();
        return;
    }
    if ([37, 38, 40, 27].includes(e.keyCode)) {
        return;
    }
    setFrequentTextInvisible(textareaContainer);
}

function setFrequentTextInvisible(textareaContainer) {
    let frequentText = textareaContainer.find(".others-frequent-text");
    let firstFrequentText = textareaContainer.find(".first-frequent-text");
    frequentText.css("display", "none");
    firstFrequentText.css("display", "none");
    firstFrequentText.removeClass("selected");
}

function getFrequentTextFromServer(inputText, field) {
    if (inputText && inputText.length > 200) {
        return;
    }

    try_ajax_request(null, null, null, url_prefix_auto_replace + `/FrequentText/GetFrequentText?text=${encodeURI(inputText)}&field=${field}`, 'get', true, true, false, false);
}

function setFrequentText(frequentTextSpan, frequentTextText) {
    frequentTextText = decodeURI(frequentTextText);
    $(frequentTextSpan).tooltip("hide");
    let textareaContainer = $(frequentTextSpan).closest(".frequent-text-container");
    if (textareaContainer.find(".fr-view").length === 0) {
        let textarea = $(textareaContainer.find("textarea")[0]);
        let oldText = textarea.val().split("\n")
        oldText = oldText.slice(0, oldText.length - 1).join("\n");
        textarea.val(oldText + (oldText.length > 0 ? "\n" : "") + frequentTextText);
    } else {
        textareaContainer.find(".fr-view p:last-child").remove();
        textareaContainer.find(".fr-view").append(`<p>${frequentTextText}</p>`);
    }
    updateFrequentText(textareaContainer, $(frequentTextSpan).data("id"));
    frequentTextModel.receivedFrequentText = [];
    textareaContainer.find(".others-frequent-text").empty();
}

function updateFrequentText(textareaContainer, frequentTextId) {
    try_ajax_request(null, null, null, url_prefix_auto_replace + `/FrequentText/IncrementFrequentTextCount?id=${frequentTextId}`, 'post', true, true, false, false);

    setFrequentTextInvisible(textareaContainer);
}

make_ajax({
    '/FrequentText/GetFrequentText': {
        success: function (data) {
            frequentTextModel.receivedFrequentText = data.result;
            frequentTextModel.selectedIndex = 0
            if (frequentTextModel.receivedFrequentText.length === 0) {
                return;
            }

            let getHeight = (num, addPadAndBorder = true) => num * (parseFloat(textarea.css("line-height"))) + (addPadAndBorder ? parseFloat(textarea.css("padding-top")) + parseFloat(textarea.css("border-width")) : 0);


            let otherFrequentText = frequentTextModel.selectedTextareaContainer.find(".others-frequent-text");
            let firstFrequentText = frequentTextModel.selectedTextareaContainer.find(".first-frequent-text");
            let textarea = frequentTextModel.selectedTextareaContainer.find("textarea");

            let p = textarea.val().substr(0, textarea[0].selectionStart).split("\n");
            let textareaAllText = textarea.val().split("\n");
            if (p.length < textareaAllText.length || p[p.length - 1].length < textareaAllText[textareaAllText.length - 1].length)
                return

            let frequentTextCssAttrs = {
                display: "block",
                fontSize: textarea.css("font-size")
            }

            otherFrequentText.css(frequentTextCssAttrs);
            firstFrequentText.css(frequentTextCssAttrs);

            let tempWidths = [];
            let tempTextarea = $(`<span class="temp-text-area" style="display: none; font-size: ${parseFloat(textarea.css("font-size"))}px"></span>`);

            textarea.closest(".frequent-text-container").append(tempTextarea);
            p.forEach(function (s) {
                tempTextarea.text(s);
                tempWidths.push(Math.floor(tempTextarea.width() / textarea.width()) + 1);
            });
            tempTextarea.text(p[p.length - 1])

            let inputText = (frequentTextModel.selectedTextareaContainer.find(".fr-view").length === 0)
                ? p[p.length - 1]
                : $(frequentTextModel.selectedTextareaContainer.find(".fr-view").find("p")[frequentTextModel.selectedTextareaContainer.find(".fr-view").find("p").length - 1]).text();
            if (inputText.length > 0 && inputText.replace(/\s/g, '').length === 0) {
                firstFrequentText.css("display","none");
                otherFrequentText.css("display","none");
                return;
            }
            if (inputText) {
                firstFrequentText.css("right", (tempTextarea.width() % textarea.width() + parseFloat(textarea.css("padding-right")) + parseFloat(textarea.css("border-width"))) + "px");

                firstFrequentText.html(`<span oncontextmenu="removeFrequentTextFromDatabase(event, this)" class="text">${getDisplayText(frequentTextModel.receivedFrequentText[0].text.substring(inputText.length))}</span><span class="frequent-text-remove-container"></span>`);

                firstFrequentText.attr("data-id", "" + frequentTextModel.receivedFrequentText[0].id);
                firstFrequentText.attr("onclick", `setFrequentText(this,'${encodeURI(frequentTextModel.receivedFrequentText[0].text)}')`);
            } else {
                firstFrequentText.empty();
            }
            tempTextarea.remove();
            otherFrequentText.empty();
            let tempWidthsSum = tempWidths.reduce((x, y) => x + y)
            let canDisplayFirstFrequentText = inputText && getHeight(tempWidthsSum - 1) + firstFrequentText.height() <= textarea.height()
            for (let frequentText of (canDisplayFirstFrequentText ? frequentTextModel.receivedFrequentText.slice(1) : frequentTextModel.receivedFrequentText)) {
                otherFrequentText.append($(`<span oncontextmenu="removeFrequentTextFromDatabase(event, this)" class="other-frequent-text name" data-toggle="tooltip" title="${frequentText.text}" data-id="${frequentText.id}" onclick="setFrequentText(this,'${encodeURI(frequentText.text)}')"><span class="text">${getDisplayText(frequentText.text)}</span> <span class="frequent-text-remove-container"></span></span>`));
                otherFrequentText.find('[data-toggle="tooltip"]').tooltip();
            }

            let frequentTextTop = getHeight(tempWidthsSum);
            if (canDisplayFirstFrequentText) {
                firstFrequentText.css({
                    "top": getHeight(tempWidthsSum - 1) + "px",
                    "display": "block",
                    "visibility": "visible"
                });
            } else {
                firstFrequentText.css({
                    "display": "none"
                });
                firstFrequentText.removeClass("selected");
            }

            if (!inputText) {
                otherFrequentText.css({
                    "position": "absolute",
                    "top": (p.length > 1 && frequentTextModel.receivedFrequentText.length > 0) ? `${getHeight(p.length - 1,false)}px` : "0px",
                });
            } else if (frequentTextTop + otherFrequentText.height() < textarea.height()) {
                otherFrequentText.css({
                    "top": parseFloat(firstFrequentText.css("top")) + parseFloat(firstFrequentText.css("height")) + 5 + "px",
                    "position": "absolute"
                });
            } else {
                otherFrequentText.css({
                    "position": "initial"
                });
            }
        }
    },

    '/FrequentText/IncrementFrequentTextCount': {},

    '/FrequentText/InlineAddFrequentText': {},

    '/FrequentText/InlineDeactivateFrequentText': {
        success: function (data) {
            console.log(data)
        }
    },
});


// Make context menu only show when Ctrl is down
$(document).on('contextmenu', 'textarea', function (e) {
    if (!e.ctrlKey) {
        e.stopPropagation();
        e.stopImmediatePropagation();
    }
})

$(function () {
    $.contextMenu({
        selector: "textarea",
        className: "frequent-text-contextmenu",

        callback: (key, options) => {
            if (key === "Add") {
                let $element = options.$trigger;
                let element = $element[0];
                let inputText;

                if (element.selectionStart === element.selectionEnd) {
                    inputText = $element.val();
                } else {
                    inputText = $element.val().substring(element.selectionStart, element.selectionEnd);
                }

                let field = $element.attr("name");

                let formData = new FormData();
                formData.append('field', field);
                formData.append('text', inputText);

                try_ajax_request(null, $element, null, url_prefix_auto_replace + `/FrequentText/InlineAddFrequentText`, 'post', true, true, false, false, true, null, formData);
            }
        },
        items: {
            "Add": {name: "افزودن به متون رایج", icon: "fa-magic"},
        }
    });

    // $.contextMenu({
    //     selector: ".fr-view",
    //     className: "frequentText-contextmenu",
    //     callback: (key, options) => {
    //         if (key === "Add") {
    //             let data = window.getSelection()
    //             let inputText = data.anchorNode.data.substring(data.anchorOffset,data.focusOffset);
    //             inputText ||= frequentTextModel.selectedTextareaContainer.find(".fr-view").html();
    //             let field = frequentTextModel.selectedTextareaContainer.find("textarea").attr("name");
    //             try_ajax_request(null, null, null, url_prefix_auto_replace + `/Complaints/AddFrequentText?frequentTextText=${inputText}&field=${field}`, 'get', true, true, false, false);
    //         }
    //     },
    //     items: {
    //         "Add": {name: "افزودن به متون رایج", icon: "fa-magic"},
    //     }
    // });
});

function setSelectedFrequentText(textarea) {
    let frequentTextList = textarea.closest(".frequent-text-container").find(".frequent-text-list");
    frequentTextList.addClass("frequent-text-list-in-selection");
    frequentTextList.find(".others-frequent-text").find(`span`).removeClass("selected");
    frequentTextList.find(".first-frequent-text").removeClass("selected")
    if (frequentTextList.find(".first-frequent-text").css("display") === "none") {
        frequentTextList.find(".others-frequent-text").find(`span:nth-child(${frequentTextModel.selectedIndex + 1})`).addClass("selected");
    } else {
        if (frequentTextModel.selectedIndex === 0) {
            frequentTextList.find(".first-frequent-text").addClass("selected");
        } else {
            frequentTextList.find(".others-frequent-text").find(`span:nth-child(${frequentTextModel.selectedIndex})`).addClass("selected");
        }
    }
}

// function removeFrequentTextFromDatabase(e, elem) {
//     e.stopPropagation();
//     let frequentTextSpan = $(elem).closest(".other-frequent-text, .first-frequent-text");
//     let selectedFrequentText = frequentTextModel.receivedFrequentText.filter(x => x.id === parseInt(frequentTextSpan.attr("data-id")))[0];
//     frequentTextSpan.find(".text").html(`آیا از <span style="color: red">حذف</span> <span style="color: #0a0a0a">${getDisplayText(selectedFrequentText.text, 20)}</span> اطمینان دارید؟`);
//     let frequentTextRemoveContainer = frequentTextSpan.find(".frequent-text-remove-container");
//     frequentTextRemoveContainer.empty();
//     frequentTextRemoveContainer.append("<span onclick='acceptRemoveFrequentText(event,this)' class='frequent-text-remove-accept fas fa-check'></span>")
//     frequentTextRemoveContainer.append("<span onclick='denyRemoveFrequentText(event,this)' class='frequent-text-remove-deny fas fa-times'></span>")
// }
function removeFrequentTextFromDatabase(e, elem) {
    e.preventDefault();
    e.stopPropagation();
    let frequentTextSpan = $(elem).closest(".other-frequent-text, .first-frequent-text");
    let selectedFrequentText = frequentTextModel.receivedFrequentText.filter(x => x.id === parseInt(frequentTextSpan.attr("data-id")))[0];
    frequentTextSpan.find(".text").html(`آیا از <span style="color: red">حذف</span> <span style="color: #0a0a0a">${getDisplayText(selectedFrequentText.text, 20)}</span> اطمینان دارید؟`);
    let frequentTextRemoveContainer = frequentTextSpan.find(".frequent-text-remove-container");
    frequentTextRemoveContainer.empty();
    frequentTextRemoveContainer.append("<span onclick='acceptRemoveFrequentText(event,this)' class='frequent-text-remove-accept fas fa-check'></span>")
    frequentTextRemoveContainer.append("<span onclick='denyRemoveFrequentText(event,this)' class='frequent-text-remove-deny fas fa-times'></span>")
}

function acceptRemoveFrequentText(e, elem) {
    e.stopPropagation();
    let frequentTextSpan = $(elem).closest(".other-frequent-text, .first-frequent-text");

    let inputTextId = frequentTextModel.receivedFrequentText.filter(x => x.id === parseInt(frequentTextSpan.attr("data-id")))[0].id;
    let textarea = $(elem).closest(".frequent-text-container").find("textarea");
    let formData = new FormData();
    formData.append('id', inputTextId);
    try_ajax_request(null, textarea, null, url_prefix_auto_replace + `/FrequentText/InlineDeactivateFrequentText`, 'post', true, true, false, false, true, null, formData);
    if (frequentTextSpan.hasClass("other-frequent-text"))
        frequentTextSpan.remove();
    else
        frequentTextSpan.css("visibility", "hidden");
}

function denyRemoveFrequentText(e, elem) {
    e.stopPropagation();
    let frequentTextSpan = $(elem).closest(".other-frequent-text, .first-frequent-text");
    let frequentTextRemoveContainer = frequentTextSpan.find(".frequent-text-remove-container");
    frequentTextRemoveContainer.empty();
    let selectedFrequentText = frequentTextModel.receivedFrequentText.filter(x => x.id === parseInt(frequentTextSpan.attr("data-id")))[0];
    frequentTextSpan.find(".text").text(getDisplayText(selectedFrequentText.text));
}