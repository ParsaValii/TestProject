function GetLearningDocuments() {
    if (window.learningDocumentsGot) {
        return;
    } else {
        window.learningDocumentsGot = true;
    }

    var featureNames = $("[introduction-feature-name]:visible").map(function () {
        return $(this).attr("introduction-feature-name");
    });

    featureNames = featureNames.toArray().toString();
    if (featureNames) {
        try_ajax_request(null, null, null, '/IntroductionTours/GetLearningDocuments?featureNames=' + featureNames, 'get', true, null, false, false, false);
    }
}

if (window.canSeeIntroductionTour) {
    $(window).on('load', function () {
        if (window.skipShowLearningDocuments) {
            return;
        }

        GetLearningDocuments();
    });

    $(document).on('mousemove', function (event) {
        var element = $('.introjs-fixedTooltip');
        if (element.length === 0) {
            return;
        }

        var fixedTooltip = element[0].getBoundingClientRect();

        if (event.pageX > fixedTooltip.left && event.pageX < fixedTooltip.right && event.pageY > fixedTooltip.top && event.pageY < fixedTooltip.bottom) {
            $('.introjs-fixedTooltip').css('pointer-events', 'none');
            $('.introjs-helperlayer').css('pointer-events', 'none');
            $('.introjs-overlay').css('pointer-events', 'none');
        } else {
            $('.introjs-fixedTooltip').css('pointer-events', 'auto');
            $('.introjs-helperlayer').css('pointer-events', 'auto');
            $('.introjs-overlay').css('pointer-events', 'auto');
        }
    });

    $(document).on("click", ".introjs-skipbutton", function () {
        iWillSeeLater();
    });
}

window.intro_ons = []
$.fn.intro_on = function (event_name, handler) {
    window.intro_ons.push({
        element: this,
        event_name: event_name
    });

    return $(this).off(event_name + '.intro-tour').on(event_name + '.intro-tour', handler);
}

make_ajax({
    '/IntroductionTours/SaveIntroductionTourSeen': {
        success: function (data) {
        }
    },
    '/IntroductionTours/GetLearningDocuments': {
        success: function (data) {
            if (!data.modalContent) {
                return;
            }
            $('.learning-documents-btn').parent().fadeIn();
            placeLearningDocumentsModal();

            $('#learning_documents_modal .learning-documents-modal-content').html(data.modalContent).scan();

            var autoStartTourId = get_parameter_by_name("intr_id");
            if (autoStartTourId) {
                var introductionTour = JSON.parse(decodeURIComponent($("#learning_documents_modal .start-introduction-tour-btn[data-id='" + autoStartTourId + "']").data('tour')));
                var autoStartTourStep = parseInt(get_parameter_by_name("intr_st"));
                startIntroductionTour(introductionTour, autoStartTourStep);
            } else {
                if (data.openModal) {
                    $("#learning_documents_modal").modal('show');
                } else {
                    var toursList = data.toursToShow;
                    if (!toursList || toursList.length === 0) {
                        return;
                    }

                    for (var i = 0; i < (toursList.length - 1); i++) {
                        onIntroductionTourClosed(toursList[i].title, (
                            function (cc) {
                                return function () {
                                    showIntroductionTourModal(cc);
                                }
                            }
                        )(toursList[i + 1]));
                    }
                    onIntroductionTourClosed(toursList[toursList.length - 1].title, function () { })

                    showIntroductionTourModal(toursList[0]);
                }
            }
        }
    },
    '/IntroductionTours/GetHelpHints': {
        success: function (data) {
            var toursList = data.toursToShow;
            if (!toursList || toursList.length === 0) {
                return;
            }
            for (var i = 0; i < toursList.length; i++) {
                var id = toursList[i].id;
                var tourStep = JSON.parse(toursList[i].steps);

                $(tourStep[0].element).each(function (index, element) {
                    if ($(element).is('.has-help-hint')) {
                        return;
                    }

                    add_help_hint($(element), tourStep[0].intro, tourStep[0].position, tourStep[0].jsFunc, toursList[i].jsStartCondition, function () {
                        var status = 4;
                        try_ajax_request(null, $(".got-it-btn"), null, '/IntroductionTours/SaveIntroductionTourSeen?status=' + status + '&id=' + id, 'post', true, null, false, false);
                    })
                });
            }
        }
    }
})

function placeStartIntroductionTourModal() {
    placeModal('start_introduction_tour_modal', 'تور آموزشی', 'fad fa-user-graduate', 'primary', '', true).find('.modal-body')
        .html(`<div style="font-size:1.3rem">
                        آیا میخواهید تور آموزشی زیر را طی کنید؟
                        <strong class="title mt-4" style="display:block; text-align: center;font-size: 1.5rem;"></strong>
                        <div class="description mt-2 mb-5"></div>
                    </div>
                    <div class="row justify-content-between" style=" margin: 0 25px 21px 25px">
                        <button data-dismiss="modal" class="next btn btn-warning" type="button" data-toggle="tooltip" title="با انتخاب این گزینه بعد از 24 ساعت مجدد این پیام را می بینید" >بعدا می بینم</button>
                        <button data-dismiss="modal" class="start-tour-btn btn btn-success" type="button" style="font-size: 1.5rem;">نشانم بده</button>
                        <button data-dismiss="modal" class="iKnow btn btn-primary" type="button">از قبل بلدم</button>
                    </div>`);
}

function placeLearningDocumentsModal() {
    placeModal('learning_documents_modal', 'مستندات آموزشی', 'fad fa-books', 'primary', '', false).find('.modal-body').html('<div class="learning-documents-modal-content"></div>');
}

function showIntroductionTourModal(introductionTour) {
    if (!checkIntroductionTourStartCondition(introductionTour)) {
        return;
    }

    placeStartIntroductionTourModal();

    $("#start_introduction_tour_modal .start-tour-btn").off('click').on('click', function () {
        startIntroductionTour(introductionTour);
    });
    $("#start_introduction_tour_modal .next").off('click').on('click', function () {
        iWillSeeLater();
    });
    $("#start_introduction_tour_modal .iKnow").off('click').on('click', function () {
        iKnow();
    });
    $('#start_introduction_tour_modal').attr('introduction-tour-id', introductionTour.id);

    setTimeout(function () {
        $("#start_introduction_tour_modal .title").text(introductionTour.title);
        $("#start_introduction_tour_modal .description").text(introductionTour.description);
        $("#start_introduction_tour_modal").modal('show');
    }, 500);

    window.currentTour = introductionTour;
}

// title -> function
window.onIntroJSFinishEvents = {};

function startIntroductionTour(introductionTour, startFromStep) {
    startFromStep = typeof startFromStep === 'undefined' ? 0 : startFromStep;

    if (!checkIntroductionTourStartCondition(introductionTour)) {
        if (introductionTour.startConditionDescription) {
            show_message(introductionTour.startConditionDescription, {
                type: 'warning',
                delay: 5000
            });
        }

        return;
    }

    var steps = JSON.parse(introductionTour.steps);
    var intro = introJs();

    intro.setOptions({ steps: steps, showStepNumbers: true, showBullets: false, introductionTourTitle: introductionTour.title, 'showProgress': true, exitOnOverlayClick: false, nextLabel: "بعدی", prevLabel: "قبلی", doneLabel: "پایان", scrollToElement: false, keyboardNavigation: introductionTour.isShortCutKeyEnable });
    window.currentTour = introductionTour;
    intro.goToStepNumber(startFromStep).start();
}

function checkIntroductionTourStartCondition(introductionTour) {
    if (introductionTour.jsStartCondition) {
        var shouldStart = eval(introductionTour.jsStartCondition);
        if (!shouldStart) {
            runIntroJSFinishEvents(introductionTour.title);

            return false;
        }
    }

    return true;
}

function onIntroductionTourClosed(title, event) {
    window.onIntroJSFinishEvents[title] = event;
}

function runIntroJSFinishEvents(title) {
    if (!window.onIntroJSFinishEvents[title]) {
        return;
    }

    var finishEvent = window.onIntroJSFinishEvents[title];
    finishEvent(this);

    delete window.onIntroJSFinishEvents[title];
}

function iKnow() {
    var status = 2;
    var id = window.currentTour.id;
    try_ajax_request(null, $(".introjs-button.introjs-skipbutton.introjs-donebutton"), null, '/IntroductionTours/SaveIntroductionTourSeen?status=' + status + '&id=' + id, 'post', true, null, false, false);
    var title = window.currentTour.title;
    if (window.onIntroJSFinishEvents[title] != null) {
        var finishEvent = window.onIntroJSFinishEvents[title];
        finishEvent(this);
    }
}

function iWillSeeLater() {
    var status = 3;
    var id = window.currentTour.id;
    try_ajax_request(null, $(".introjs-button.introjs-skipbutton.introjs-donebutton"), null, '/IntroductionTours/SaveIntroductionTourSeen?status=' + status + '&id=' + id, 'post', true, null, false, false);

    var title = window.currentTour.title;
    runIntroJSFinishEvents(title);
}

var step = -1;
introJs.fn.oncomplete(function () {
    step = -1;
    var status = 4;
    var id = window.currentTour.id;
    try_ajax_request(null, $(".introjs-button.introjs-skipbutton.introjs-donebutton"), null, '/IntroductionTours/SaveIntroductionTourSeen?status=' + status + '&id=' + id, 'post', true, null, false, false);

    var title = window.currentTour.title;
    runIntroJSFinishEvents(title);
});

$.fn.isInViewport = function () {
    var elementTop = $(this).offset().top;
    var elementBottom = elementTop + $(this).outerHeight();
    var viewportTop = $('#page-wrapper').scrollTop();
    var viewportBottom = viewportTop + $('#page-wrapper').height();
    // return elementBottom > viewportTop && elementTop < viewportBottom;
    return elementTop > viewportTop && elementBottom < viewportBottom;
};

introJs.fn.onbeforechange(function (targetElement) {
    if (!targetElement) {
        return;
    }

    if ($(targetElement).is('.introjsFloatingElement')) {
        return;
    }

    if ($(targetElement).isInViewport()) {
        return;
    }

    $('#page-wrapper').animate({
        scrollTop: $(targetElement).offset().top - 60 + $('#page-wrapper').scrollTop()
    }, 700, "linear");

    window.coun = 150;
    update();
});

function update() {
    var length = Object.keys(introJs.instances).length;
    if (introJs.instances[length - 1] && introJs.instances[length - 1]._currentStep) {
        introJs.instances[length - 1].refresh();

        if (window.coun > 0) {
            window.coun--;
            setTimeout(function () {
                update();
            }, 5);
        }
    }
}

introJs.fn.onafterchange(function (targetElement) {

    var length = Object.keys(introJs.instances).length;
    var model = introJs.instances[length - 1];
    var step = model._options.steps[model._currentStep];
    var shouldShow = true;

    if (step.element && $(step.element).length === 0) {
        shouldShow = false;
    }

    if (shouldShow && step.jsCondition) {
        shouldShow = eval(step.jsCondition);
    }

    if (!shouldShow) {
        if (model._direction == "backward") {
            if (model._currentStep === 0) {
                model.nextStep();
            } else {
                model.previousStep();
            }
        } else {
            if (model._options.steps.length === model._currentStep + 1) {
                model.exit();
            }
            else {
                model.nextStep();
            }
        }
        return;
    }
});


introJs.fn.onchange(function (targetElement) {

    $.each(window.intro_ons, function (ind, value) {
        $(value.element).off(value.event_name + '.intro-tour');
    });
    window.intro_ons = [];

    $('body').removeClass('hide-introjs-next-btn');
    $('body').removeClass('hide-introjs-prev-btn');
    $(".introjs-tooltip").css('width', 'auto')
    $(".introjs-tooltip").css('max-width', '')

    var length = Object.keys(introJs.instances).length;
    var model = introJs.instances[length - 1];

    var step = model._options.steps[model._currentStep];
    if (step.jsFunc != null) {
        eval(step.jsFunc);
    }

    $('body').toggleClass('introduction-tour-block', step.block !== false);
    $('body').toggleClass('introduction-tour-block-zm1', step.zm1 === true);
});


window.initializeHandlers.push(function () {
    $(this).find('.start-introduction-tour-btn').on('click', function () {
        var openModal = $('.modal.show');

        var introductionTour = JSON.parse(decodeURIComponent($(this).data('tour')));

        if (openModal.length > 0) {
            openModal.modal('hide');

            setTimeout(function () {
                startIntroductionTour(introductionTour);
            }, 750);
        } else {
            startIntroductionTour(introductionTour);
        }
    });
})

function add_help_hint(element, content, position, jsFunc, jsStartCondition, event_on_complete) {
    if (!checkHelpHintStartCondition(jsStartCondition)) {
        return;
    }
    if (jsFunc != null) {
        eval(jsFunc);
    }

    var container = $(`<span class="help-hint-container"></span>`);
    var pulseElement = $(`<span class="help-hint-pulse" role="button"></span>`);
    container.append(pulseElement);
    element.after(container);
    element.addClass('has-help-hint');

    $(pulseElement).popover({
        trigger: 'click',
        placement: position,
        content: content,
        template: '<div class="popover help-hint-popover">' +
            '<div class="arrow"></div>' +
            '<h3 class="popover-title"></h3>' +
            '<div class="popover-body"></div>' +
            '<div class="popover-footer" style="text-align: center;">' +
            '<div type="button" class="btn btn-primary got-it-btn">متوجه شدم</div>' +
            '</div>' +
            '</div>',
    }).on('inserted.bs.popover', function () {
        $(".got-it-btn").prop("onclick", null).off("click");
        var popover = $($(this).data('bs.popover').tip);
        popover.find(".got-it-btn").on("click", function () {
            event_on_complete();
            $(pulseElement).popover('hide');
            $(container).remove();
            element.removeClass('has-help-hint');
        });
    });

    $('body').on('click', function (e) {
        $(pulseElement).each(function () {
            // hide any open popovers when the anywhere else in the body is clicked
            if (!$(this).is(e.target) && $(this).has(e.target).length === 0 && $('.popover').has(e.target).length === 0) {
                $(this).popover('hide');
            }
        });
    });
}

$(window).on('load', function () {
    if (window.skipShowHelpHints) {
        return;
    }

    GetHelpHints();
});

window.helpHintFeatureNameProviders = {};
function registerHelpHintFeatureNameProviders(name, provider) {
    window.helpHintFeatureNameProviders[name] = provider;
}
function unregisterHelpHintFeatureNameProviders(name) {
    if (window.helpHintFeatureNameProviders[name]) {
        delete window.helpHintFeatureNameProviders[name];
    }
}

function GetHelpHints(force) {
    force = typeof force === 'undefined' ? false : force;

    if (window.helpHintsGot && !force) {
        return;
    } else {
        window.helpHintsGot = true;
    }

    var featureNames = $("[help-hint-feature-name]:visible").map(function () {
        return $(this).attr("help-hint-feature-name");
    });

    for (var key in window.helpHintFeatureNameProviders) {
        featureNames.push(window.helpHintFeatureNameProviders[key]());
    }

    featureNames = featureNames.toArray().toString();
    if (featureNames) {
        var formData = new FormData();
        formData.append("featureNames", featureNames);

        try_ajax_request(null, null, null, '/IntroductionTours/GetHelpHints', 'post', true, null, false, false, false, null, formData);
    }
}

function checkHelpHintStartCondition(jsStartCondition) {
    if (jsStartCondition) {
        var shouldStart = eval(jsStartCondition);
        if (!shouldStart) {
            return false;
        }
    }

    return true;
}