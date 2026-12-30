var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const connection = new signalR.HubConnectionBuilder()
    .withUrl("/chatHub", {
    skipNegotiation: true,
    transport: signalR.HttpTransportType.WebSockets
})
    .configureLogging(signalR.LogLevel.Information)
    .build();
connection.on("ShowSentMessagesForUser", function (sessionId, message, sessionRow) {
    //Append message to chatHistory and scroll down
    var chatHistory = $('.live-chat .chat-history');
    var curSessionId = chatHistory.data('session-id');
    if (curSessionId == sessionId) {
        chatHistory.append(message);
        chatHistory.scan();
        chatHistory.scrollTop(chatHistory.prop('scrollHeight'));
    }
    $('.chat-sessions-list').css('color', 'red');
    //Update session row
    $('.chat-session-row[data-session-id="' + sessionId + '"]').replaceWith(sessionRow);
    $('.chat-sessions-list').scan();
});
connection.on("ShowSentMessagesForHelpDesk", function (sessionId, message, contact) {
    //Append message to Content and scroll down
    var content = $('.content .messages');
    var openSessionId = content.data('session-id');
    if (openSessionId == sessionId) {
        content.append(message);
        var wrapper = $('.content .table-flex-wrapper');
        wrapper.scrollTop(wrapper.prop('scrollHeight'));
    }
    //Update contact
    var clicked = "";
    var prevContact = $('.contacts .contact[data-session-id="' + sessionId + '"]');
    prevContact.next('hr').remove();
    if (prevContact.hasClass('clicked')) {
        clicked = "clicked";
    }
    prevContact.remove();
    $(contact).addClass(clicked).prependTo('.contacts');
    $('.contacts').scan();
});
connection.on("EndChatSessionForUser", function (sessionId) {
    $('.end-session-btn').fadeOut();
    $('.chat-form').hide();
    $('.start-session-btn').show();
    $('.chat-session-row[data-session-id="' + sessionId + '"]').removeClass('active');
    updateChatConnection();
});
connection.on("EndChatSessionForHelpDesk", function (sessionId, reopen) {
    $('.end-session-btn[data-session-id="' + sessionId + '"]').fadeOut().parent().append(reopen);
    $('.message-input[data-session-id="' + sessionId + '"]').fadeOut();
    $('.contacts .contact[data-session-id="' + sessionId + '"]').removeClass('active');
    updateChatConnection();
});
connection.on("ShowNewChatForUser", function (chatSessionRow) {
    $('.start-session-btn').hide();
    $('.chat-sessions-list').prepend("<hr />");
    $('.chat-sessions-list').prepend(chatSessionRow);
    $('.chat-sessions-list').scan();
});
connection.on("ShowNewChatForHelpDesk", function (contact) {
    $('.contacts').prepend(contact);
    $('.contacts').scan();
});
function startChatConnection() {
    return connection.start().catch(function (err) {
        return console.error(err.toString());
    });
}
function stopChatConnection() {
    return connection.stop().catch(function (err) {
        return console.error(err.toString());
    });
}
var shouldChatConnectionBeActive = function () {
    return $('.chat-session-row, .contact').hasClass('active');
};
function updateChatConnection(mustActivate) {
    return __awaiter(this, void 0, void 0, function* () {
        if (mustActivate !== false && (mustActivate === true || shouldChatConnectionBeActive())) {
            yield startChatConnection();
        }
        else {
            yield stopChatConnection();
        }
        return null;
    });
}
class HelpDeskFeedbackGetter {
    constructor(options) {
        this.itemsContainer = $(`<div class="items-container"></div>`);
        this.getRateAlertForm = $(`<div></div>`);
        let self = this;
        this.submitText =
            options.submitText === undefined ? "تایید" : options.submitText;
        this.cancelText =
            options.cancelText === undefined ? "لغو" : options.cancelText;
        this.getRateAlert = $(`
        <div class="get-rate modal fade" id="${options.modalId}" tabindex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div class="modal-dialog" role="document">
        <div class="modal-content">
        </div>
        </div>
        </div>`);
        this.content = this.getRateAlert.find(".modal-content");
        if (options.title !== undefined)
            this.content.append(` <div class="modal-header">
        <button type="button" class="close" data-dismiss="modal" aria-label="Close">
        </button>
        <h5 class="modal-title" id="exampleModalLabel"><i class="fas fa-comment-slash"></i>${options.title}</h5> 
        </div>`);
        $("body").append(this.getRateAlert);
        this.modal = $(`#${options.modalId}`);
        this.body = $(`<div class="modal-body"><div class='messages'></div></div>`);
        this.messages = this.body.find(".messages");
        this.content.append(this.body);
        if (options.message !== undefined)
            this.messages.append(`<p class='message'>${options.message}</p>`);
        if (options.submessage !== undefined)
            this.messages.append(`<p class='submessage'>${options.submessage}</p>`);
        this.body.append(this.itemsContainer);
        this.content.append(`<div class="modal-footer">
        <div class="buttons-container">
        <button type="button" class="submit btn btn-primary">${this.submitText}</button>
         <button type="button" class="cancel btn btn-outline-secondary" data-dismiss="modal">${this.cancelText}</button>
        </div>
      </div>`);
        this.submit = this.content.find(".submit");
        for (let attr of Object.keys(options.submitAttrs)) {
            this.submit.attr(attr, options.submitAttrs[attr]);
        }
        this.cancel = this.content.find(".cancel");
        this.submit.on("click", function () {
            self.cancel.trigger("click");
        });
        this.modal.on('hidden.bs.modal', function () {
            self.cancel.trigger("click");
        });
    }
    addItem(items) {
        for (let item of items) {
            this.itemsContainer.append(item.set());
        }
    }
    set() {
        this.submit.css("display", "inline-block");
    }
    unset() {
        this.submit.css("display", "none");
    }
}
class Rating {
    constructor(options) {
        this.rating = $('<div class="rating"></div>');
        this.ratingHead = $('<div class="rating-head"></div>');
        this.ratingBody = $('<div class="rating-body"></div>');
        this.ratingIcon = "star";
        this.point = 0;
        let self = this;
        this.min = options.min === undefined ? 0 : options.min;
        this.rating.append(this.ratingHead);
        let placeholder = options.placeholder === undefined ? "" : options.placeholder;
        this.ratingBody.append(`<textarea class="reason form-control" placeholder="${placeholder}"></textarea>`);
        this.rating.append(this.ratingBody);
        for (let i = 0; i < options.num; i++) {
            this.ratingHead.append(`<span><i class="rating-icon far fa-${this.ratingIcon}" aria-hidden="true"></i></span>`);
        }
        this.ratingBody.find(".reason").on("input", function () {
            self.reason = ($(this).val()).toString();
        }).bind('keydown', function (e) {
            if (e.ctrlKey && e.keyCode === 13) {
                self.parent.submit.trigger("click");
            }
        });
        let ratingIcons = self.ratingHead.find(".rating-icon");
        this.ratingHead
            .find(".rating-icon")
            .on("click", function () {
            self.point = ratingIcons.index(this) + 1;
            self.setRate();
        })
            .on("mouseover", function () {
            let point = ratingIcons.index(this) + 1;
            ratingIcons.css("color", "gold");
            ratingIcons.slice(0, point).css("color", "darkgoldenrod");
        })
            .on("mouseout", function () {
            ratingIcons.css("color", "gold");
        });
        this.parent = options.holder;
        this.parent.cancel.on("click", function () {
            self.point = 0;
            self.setRate();
            self.parent.unset();
            self.unset();
        });
    }
    setRate() {
        let setRatingIcon = "star";
        let ratingIcons = this.ratingHead.find(".rating-icon");
        ratingIcons
            .removeClass(`fa`)
            .addClass(`far`)
            .css("color", "gold");
        ratingIcons
            .slice(0, this.point)
            .removeClass(`far}`)
            .addClass(`fa`);
        if (this.point < this.min) {
            this.ratingBody.find(".reason").css({
                height: "100px",
                visibility: "visible",
            });
        }
        else {
            this.unset();
            this.reason = "";
        }
        this.signal();
    }
    set() {
        return this.rating;
    }
    unset() {
        this.ratingBody.find(".reason").css({
            height: "0",
            visibility: "hidden",
        });
        this.ratingBody.find(".reason").val("");
    }
    signal() {
        this.parent.set();
    }
}
class AutoRefresh {
    constructor(options) {
        this.updated = false;
        let self = this;
        this.container = $(`${options.container}`);
        this.container.on("scroll", function () {
            if (!self.updated && self.check()) {
                options.func();
                self.updated = true;
            }
            else if (!self.check()) {
                self.updated = false;
            }
        });
    }
    check() {
        return (this.container.prop("scrollHeight") - this.container.height() * 1.25 <
            this.container.scrollTop());
    }
}
class SearchChat {
    constructor(options) {
        this.globalSearch = false;
        let self = this;
        this.searchBox = $(`${options.searchBox}`);
        this.next = options.next;
        this.searchable = $(options.searchable);
        this.globalSearchFunc = (options.globalSearchFunc !== undefined) ? options.globalSearchFunc : function () { };
        this.parent = options.parent === undefined ? "" : options.parent;
        this.searchBox.on("input", function () {
            let searchText = self.searchBox.val().toString();
            if (!self.globalSearch) {
                if (self.parent === "") {
                    self.searchable.show();
                    if (self.next !== "") {
                        self.searchable.next(self.next).show();
                    }
                }
                else {
                    self.searchable.closest(self.parent).show();
                    if (self.next !== "") {
                        self.searchable.closest(self.parent).next(self.next).show();
                    }
                }
                let elems = $(`${options.searchable}:not(:contains(${searchText}))`);
                if (self.parent !== "")
                    elems = elems.closest(self.parent);
                elems.hide();
                if (self.next !== "") {
                    elems.next(self.next).hide();
                }
            }
            else {
                self.globalSearchFunc(searchText);
            }
        });
    }
}
jQuery(function ($) {
    updateChatConnection();
});
