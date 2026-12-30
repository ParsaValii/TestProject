$(document).ready(function () {

    window.stage = 1;
    window.total_stages = $('#stages li').length;

    if (window.total_stages !== 0) {
        update_stage();

        $('#stages li').on('click', function () {
            var clicked_index = $(this).index() + 1;

            go_to_stage(clicked_index, !$(this).closest('#stages').attr('disable-forward-by-indicator'));
        });
    }
});

function go_to_stage(new_stage_index, can_move_forward) {
    can_move_forward = typeof can_move_forward === 'undefined' ? true : can_move_forward;

    var current_stage = window.stage;

    if (new_stage_index < current_stage) {
        for (var i = 0; i < current_stage - new_stage_index; i++) {
            if (!previous_stage()) {
                break;
            }
        }
    } else if (new_stage_index > current_stage && can_move_forward) {
        for (var i = 0; i < new_stage_index - current_stage; i++) {
            if (!next_stage(true)) {
                break;
            }
        }
    }
}

function make_feedbackable(elements) {
    elements.each(function () {
        var val = $(this).val();
        if (val !== null && val !== "" && $(this).attr('no-init-val') === undefined) {
            validate_input_and_add_feedback($(this), true);
        }
    }).on('change focusout keyup', function (e) {
        if ($(this).data('select-time') !== undefined && e.type === 'focusout') {
            return;
        }

        validate_input_and_add_feedback($(this));
    });
}

function update_stage() {
    $('#messagesContainer').html('');
    $('#stages li').removeClass('active');
    $('#stages li').removeClass('done');
    $('#stages li:nth-child(' + window.stage + ')').addClass('active');

    for (var i = 1; i <= window.total_stages; i++) {
        var selector = '.stage' + i;
        if (i === window.stage) {
            $(selector).slideDown();
        } else {
            $(selector).slideUp();
        }

        if (i < window.stage) {
            $('#stages li:nth-child(' + i + ')').addClass('done');
        }
    }
    if (window.stage === 1) {
        $('#previous_button').css("visibility", "hidden");
    } else {
        $('#previous_button').css("visibility", "visible");
    }
    if (window.stage === window.total_stages) {
        $('#next_button').hide();
        $('#submit_button').css("visibility", "visible");
    } else {
        $('#next_button').show();
        $('#submit_button').css("visibility", "hidden");
    }
}

function validate_current_stage_elements(){
    return validate_elements_and_add_feedback($('.stage' + window.stage).find('input, select, textarea'));
}

function next_stage(do_update_stage, ignore_validate_current_stage) {
    do_update_stage = typeof do_update_stage === 'undefined' ? true : do_update_stage;
    ignore_validate_current_stage = typeof ignore_validate_current_stage === 'undefined' ? false : ignore_validate_current_stage;

    if (ignore_validate_current_stage || validate_current_stage_elements()) {
        if (window.stages_event && window.stages_event[window.stage]) {
            for (var stage_event in window.stages_event[window.stage]) {
                if (window.stages_event[window.stage][stage_event]['before']) {
                    var is_ok = window.stages_event[window.stage][stage_event]['before']();
                    if (!is_ok) {
                        return false;
                    }
                }
            }
        }

        while (window.stage < window.total_stages) {
            window.stage += 1;

            if (is_current_stage_visible()) {
                break;
            }
        }

        if (do_update_stage) {
            update_stage();
        }

        if (window.stages_event && window.stages_event[window.stage]) {
            for (var stage_event in window.stages_event[window.stage]) {
                if (window.stages_event[window.stage][stage_event]['after']) {
                    window.stages_event[window.stage][stage_event]['after']();
                }
            }
        }

        return true;
    }

    scroll_to_first_invalid_input();

    return false;
}

function previous_stage() {
    // if (window.stages_event && window.stages_event[window.stage]) {
    //     for (var stage_event in window.stages_event[window.stage]) {
    //         if (window.stages_event[window.stage][stage_event]['before']) {
    //             var is_ok = window.stages_event[window.stage][stage_event]['before']();
    //             if (!is_ok) {
    //                 return false;
    //             }
    //         }
    //     }
    // }
    while (window.stage > 0) {
        window.stage -= 1;

        if (is_current_stage_visible()) {
            break;
        }
    }
    update_stage();

    if (window.stages_event && window.stages_event[window.stage]) {
        for (var stage_event in window.stages_event[window.stage]) {
            if (window.stages_event[window.stage][stage_event]['after']) {
                window.stages_event[window.stage][stage_event]['after']();
            }
        }
    }

    return true;
}

function is_current_stage_visible() {
    return $('#stages li:nth-child(' + window.stage + ')').is(':visible');
}

function hide_stage(index) {
    $('#stages li:nth-child(' + index + ')').hide();

    update_stages_index();
}

function show_stage(index) {
    $('#stages li:nth-child(' + index + ')').show();

    update_stages_index();
}

function update_stages_index() {
    var counter = 1;
    $('#stages li').each(function (i, v) {
        if ($(v).is(':visible')) {
            $(v).find('span:first').html(counter);
            counter++;
        }
    });
}

function get_current_stage_name() {
    return get_stage_name(window.stage);
}

function get_stage_name(index) {
    return $($("#stages li").get(index - 1)).data('name');
}

function make_stage_event(stages) {
    for (var stage in stages) {
        var index = $("#stages li[data-name='" + stage + "']").index() + 1;
        window.stages_event = window.stages_event || {};
        window.stages_event[index] = window.stages_event[index] || [];
        window.stages_event[index].push(stages[stage]);
    }
}
