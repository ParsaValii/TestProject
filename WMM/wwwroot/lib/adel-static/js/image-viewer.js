jQuery(document).ready(function ($) {
    make_ajax({
        '/Documents/RotateByteFile': {
            success: function (data) {
                var src = $('#image_gallery_modal ul .selected img').attr('src');

                forceImgReload(src);
                forceImgReload(src.substring(0, src.lastIndexOf('&.')));
            }
        }
    });

    $(document).keydown(function (event) {
        var modal = $('.modal.show');
        if (modal.length === 0) {
            return;
        }

        var key = event.key;

        var image_gallery_modal = $('#image_gallery_modal.show');
        if (image_gallery_modal.length === 0) {
            return;
        }

        if (key !== 'ArrowUp' && key !== 'ArrowDown') {
            return;
        }
        event.preventDefault();
        var currentImage = image_gallery_modal.find('.axZmThumbSlider .selected');
        if (key === 'ArrowUp') {
            currentImage.prev().trigger('click');
        } else if (key === 'ArrowDown') {
            currentImage.next().trigger('click');
        }
    });
});

function selectImageInGallery(index) {
    if ($("#axZm_zoomGalImg_" + index).length === 0) {
        setTimeout(function () {
            selectImageInGallery(index);
        }, 500);
        return;
    }

    $('#axZm_zoomGalImg_' + index).click();
}

function intializeDefaultImageViewer(element) {
    $(element).find("[data-gallery]").on("click", function (event) {
        if (window.imageViewerToggleActionName !== 'bookmark') {
            destroyImageViewer();
        }

        var images = $("[data-gallery] img");
        initiateAndOpenImageViewer(images, $(event.currentTarget.children["0"]));

        addImageViewerToggleAction("bookmark",
            "fal fa-bookmark",
            function (img) { return $(img).parent().hasClass('bookmarked') },
            function (index, id, element) {
                $('[data-gallery] img[src$="id=' + id + '"]').parent().toggleClass('bookmarked');

                try_ajax_request(null, $(element), null, '/Documents/ToggleBookmard?id=' + id, 'post', true, false, false, false, true);
            });
    });
}

function getGallerySelectedImageIndex() {
    return window.selectedImageIndex;
}

function getGallerySelectedImageId(index) {
    return jQuery.axZm.zoomGA[index || getGallerySelectedImageIndex()].id;
}

function rotate_byte_file() {
    try_ajax_request(null, $('#image_gallery_modal'), null, '/Documents/RotateByteFile?id=' + getGallerySelectedImageId(), 'post', true, false, false, false, true);
}

function updateRotateByteFileButton() {
    if ($("#axZm_zoomNavi100Td img").length === 0) {
        setTimeout(updateRotateByteFileButton, 500);
        return;
    }

    $("#axZm_zoomNavi100Td img").off();

    if (window.canRotateByteFile) {
        $("#axZm_zoomNavi100Td img").on('click', function (event) {
            event.preventDefault();
            rotate_byte_file();
        });
    } else {
        $("#axZm_zoomNavi100Td img").addClass('disabled');
    }
}


function isImageViwerInitialized() {
    return $("#azTargetDiv").length > 0;
}

function destroyImageViewer() {
    $("#image_gallery_modal").remove();

    window.imageViewerToggleActionName = null;
}

// As some intialization should be run after first appeariance of modal ( like updateRotateByteFileButton ), the
// initialization includes opneing of the modal
function initiateAndOpenImageViewer(images, selectedImage, onModalShown) {
    if (!isImageViwerInitialized()) {

        $("body").append('<div class="modal fade" id="image_gallery_modal" role="dialog"><div class="modal-dialog modal-p95"><div class="modal-content"><a data-dismiss="modal" style="position:absolute;"><img src="/lib/adel-static/lib/axZm/icons/fancy_closebox.png" style="margin-top:-15px; margin-right:-15px;"/></a><div class="modal-body" style="min-width:600px; padding:12px 0px 0px !important"><div id="azTargetDiv" style="width: 100%; height: 100%;"></div></div></div></div></div>');

        if (onModalShown) {
            $('#image_gallery_modal').on('shown.bs.modal', function (e) {
                onModalShown(this, e);
            });
        }

        // Open AJAX-ZOOM in
        jQuery.fn.axZm.openResponsive(
            "../lib/adel-static/lib/axZm/",
            "example=1&zoomDir=estate",
            null,
            'azTargetDiv'
        );

        var presentImages = {};
        var addedImages = [];
        images.each(function (index, value) {
            var image_src = $(this).attr('src');
            var image_id = get_parameter_by_name('id', null, image_src);
            var image_url = image_src.substring(image_src.indexOf('?') + 1);
            if (addedImages.includes(image_src)) {
                return;
            }
            addedImages.push(image_src);

            var helpContentHtml = '<div style="padding: 10px;text-align:right"><h2 style="margin-top: 0">' + $(this).parent().attr("data-title") + '</h2><h3 style="margin-top: 0">صاحب: ' + $(this).parent().attr("data-owner") + '</h3><h3 style="margin-top: 0">زمان آپلود: ' + $(this).parent().attr("data-upload-time") + '</h3></div>';
            presentImages[index + 1] = {
                'img': image_url + '&.jpg'
                , 'ow': value.naturalWidth * 15
                , 'oh': value.naturalHeight * 15
                , 'iw': value.naturalWidth
                , 'ih': value.naturalHeight
                , 'fD': null, 'mf': false, 'mk': false, 'imageHelp': helpContentHtml
                , 'id': image_id
                , 'img_element': this
            };
        });

        jQuery.axZm = {};
        jQuery.axZm.userFunc = {};

        jQuery.axZm.zoomGA = presentImages;
        window.gallary_added_images = addedImages;

        $("#azTargetDiv").css('height', '90vh');
    }

    $('#image_gallery_modal').modal();

    updateRotateByteFileButton();

    var selectedImageIndex = selectedImage ? window.gallary_added_images.indexOf(selectedImage.attr('src')) + 1 : 1;
    selectImageInGallery(selectedImageIndex);
}

function addImageViewerToggleAction(modeName, icon, initialStateGetter, onToggle) {
    if (!isImageViwerInitialized()) {
        throw "the image viewer is not initialized yet";
    }

    if (window.imageViewerToggleActionName) {
        throw "the image viewer has already some toggle action";
    }

    window.imageViewerToggleActionName = modeName;

    for (const [_, value] of Object.entries(jQuery.axZm.zoomGA)) {
        value['ta_is_' + modeName] = initialStateGetter(value['img_element']);
    }

    $('#image_gallery_modal').on('shown.bs.modal', function (e) {
        addImageViewerToggleActionButtons(modeName, icon, onToggle);
    });
}

function addImageViewerToggleActionButtons(modeName, icon, onToggle) {
    if ($('#image_gallery_modal #axZm_zoomContainer').length === 0 || typeof window.selectedImageIndex === 'undefined') {
        setTimeout(function () { addImageViewerToggleActionButtons(modeName, icon, onToggle) }, 500);
        return;
    }

    var checkContainerSelector = "#axZm_zoomContainer .toggle-action-big-btn";
    if ($(checkContainerSelector).length > 0) {
        return;
    }

    var slider = $('<div class="slider" tabindex="0" off-label="خیر" on-label="بله"><input type="checkbox" data-val="true" id="toggle_action_show_all_btn" value="true" /><label for="toggle_action_show_all_btn"></label></div>');
    slider.scan().trigger('click');
    var slider_container = slider.wrap('<div class="slider-container"></div>').parent();
    slider_container.append('<span>همه</span>');

    slider.find('input').on('change', function () {
        var value = $(this).is(':checked');
        $('body').toggleClass('show-all-images', value);
        update_show_all_images(value);
    });

    $('.axZmThumbSlider_wrap').before(slider_container);

    var bigButton = $('<i class="toggle-action-big-btn ' + icon + ' busy-indicator-winker"></i>')
        .toggleClass('active', jQuery.axZm.zoomGA[window.selectedImageIndex]["ta_is_" + modeName]);

    $('#image_gallery_modal #axZm_zoomContainer').append(bigButton);

    bigButton.on('click', function () {
        var index = getGallerySelectedImageIndex();
        ImageViewerToggleActionClick(index, this, onToggle);
    });

    for (var index in jQuery.axZm.zoomGA) {
        var isActive = jQuery.axZm.zoomGA[index]["ta_is_" + modeName];

        $('#image_gallery_modal .axZmThumbSlider #axZm_zoomGalImg_' + index).toggleClass('active', isActive)
            .prepend(`<i class="toggle-action-btn ${icon} busy-indicator-winker"></i>`);
    }

    $('#image_gallery_modal .axZmThumbSlider li .toggle-action-btn').on('click', function (e) {
        var index = $(this).parent().index() + 1;
        ImageViewerToggleActionClick(index, this, onToggle);
    });
}

function ImageViewerToggleActionClick(index, element, onToggle) {
    const key = "ta_is_" + window.imageViewerToggleActionName;
    jQuery.axZm.zoomGA[index][key] = !jQuery.axZm.zoomGA[index][key];

    var id = getGallerySelectedImageId(index);

    if (window.selectedImageIndex === index) {
        var item = '#axZm_zoomContainer .toggle-action-big-btn';
        $(item).toggleClass('active');
    }

    $('.axZmThumbSlider>li#axZm_zoomGalImg_' + index).toggleClass('active');

    if (onToggle) {
        onToggle(index, id, element);
    }
}

function update_show_all_images(show_all) {
    $('.axZmThumbSlider>li').each(function (index, element) {
        element = $(element);
        if (show_all) {
            if (!element.hasClass('active')) {
                element.slideDown();
            }
        } else {
            if (!element.hasClass('active')) {
                element.slideUp();
            }
        }
    });
}


// is called by imageZoom lib
function on_image_galery_change(new_image_index) {
    const key = "ta_is_" + window.imageViewerToggleActionName;
    var isActive = jQuery.axZm.zoomGA[new_image_index][key];
    $('#axZm_zoomContainer .toggle-action-big-btn').toggleClass('active', isActive);

    window.selectedImageIndex = new_image_index;
}
