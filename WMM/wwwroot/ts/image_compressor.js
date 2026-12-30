function default_function(values) {
}
class ImageCompressorOptionHandler {
    constructor(compressorJS, config) {
        var _a, _b, _c, _d, _e, _f, _g;
        this.value = 0;
        this.is_handler_pushed = false;
        this.compressed_image_to_frame_width_percent = 0;
        this.compressor = compressorJS;
        this.name = (_a = config.name) !== null && _a !== void 0 ? _a : "";
        this.option_container = $("<div class='option-container'></div>").appendTo(compressorJS.compress_option_handlers);
        this.option_frame = $("<div class='option-frame'></div>").appendTo(this.option_container);
        this.option_title = $(`<div class='option-title'><p class="option-title-text">${(_b = config.title) !== null && _b !== void 0 ? _b : ""}:</p></div>`).appendTo(this.option_frame);
        this.option_handler = $("<div class='option-handler'></div>").appendTo(this.option_frame);
        this.on_change = (_c = config.on_change) !== null && _c !== void 0 ? _c : default_function;
        this.setHandler();
        this.setWindowResize();
        this.moveHandler(((_e = (_d = this.option_frame.offset()) === null || _d === void 0 ? void 0 : _d.left) !== null && _e !== void 0 ? _e : 0) + ((_f = config.default_value) !== null && _f !== void 0 ? _f : 1) * ((_g = this.option_frame.width()) !== null && _g !== void 0 ? _g : 0), true);
    }
    setHandler() {
        this.option_handler.on('mousedown', () => {
            this.is_handler_pushed = true;
            this.option_title.css('color', 'blue');
        });
        $('body').on('mouseup', () => {
            this.is_handler_pushed = false;
            this.option_title.css('color', 'black');
        });
        this.option_frame.on('mousemove', (e) => {
            var _a, _b, _c;
            if (this.compressed_image_to_frame_width_percent < 0) {
                this.moveHandler(((_b = (_a = this.option_frame.offset()) === null || _a === void 0 ? void 0 : _a.left) !== null && _b !== void 0 ? _b : 0) +
                    ((_c = this.option_handler.width()) !== null && _c !== void 0 ? _c : 0) // to exactly be zero at first
                );
            }
            else {
                this.moveHandler(e.pageX);
            }
        });
        this.option_frame.on('click', (e) => {
            this.moveHandler(e.pageX, true);
        });
    }
    moveHandler(position, isClick = false) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        let was_set = false;
        if (this.is_handler_pushed || isClick) {
            let offset = this.option_frame.offset();
            this.option_handler.css('left', `${position - ((_a = offset === null || offset === void 0 ? void 0 : offset.left) !== null && _a !== void 0 ? _a : 0) - ((_b = this.option_handler.width()) !== null && _b !== void 0 ? _b : 0)}px`);
            was_set = true;
        }
        if (((_d = (_c = this.option_handler.offset()) === null || _c === void 0 ? void 0 : _c.left) !== null && _d !== void 0 ? _d : 0) >= (((_f = (_e = this.option_frame.offset()) === null || _e === void 0 ? void 0 : _e.left) !== null && _f !== void 0 ? _f : 0) + ((_g = this.option_frame.width()) !== null && _g !== void 0 ? _g : 0))) {
            this.option_handler.css("left", `${((_h = this.option_frame.width()) !== null && _h !== void 0 ? _h : 0)}px`);
            was_set = true;
        }
        if (was_set) {
            this.compressed_image_to_frame_width_percent = parseFloat(this.option_handler.css("left")) / ((_j = this.option_frame.width()) !== null && _j !== void 0 ? _j : 1);
            this.value = this.compressed_image_to_frame_width_percent;
            setTimeout(() => {
                this.on_change(Object.fromEntries(this.compressor.option_handlers.map(option => [option.name, option.value])));
            });
        }
    }
    setWindowResize() {
        $(window).on('resize', () => {
            var _a;
            let frame_width = (_a = this.option_frame.width()) !== null && _a !== void 0 ? _a : 0;
            this.option_handler.css("left", `${this.compressed_image_to_frame_width_percent * frame_width}px`);
        });
    }
}
class CompressorJS {
    constructor(config) {
        var _a, _b;
        this.is_handler_pushed = false;
        this.compressed_image_to_frame_width = 0.5; // for resize window
        this.option_handlers = [];
        this.main_container = config.container;
        this.main_image_path = (_a = config.main_image_path) !== null && _a !== void 0 ? _a : "";
        this.compressed_image_path = (_b = config.compressed_image_path) !== null && _b !== void 0 ? _b : "";
        this.main_container.addClass("image-compressor");
        this.settings_container = $("<div class='settings-container'></div>").appendTo(this.main_container);
        this.compress_option_handlers = $("<div class='compress-option-handlers'></div>").appendTo(this.settings_container);
        this.compressed_image_size_viewer = $("<div class='compressed-image-size-viewer'></div>").appendTo(this.settings_container);
        this.main_image_size_viewer_text = $("<div class='main-image-size-viewer-text'></div>").appendTo(this.compressed_image_size_viewer);
        this.compressed_image_size_viewer_text = $("<div class='compressed-image-size-viewer-text'></div>").appendTo(this.compressed_image_size_viewer);
        this.ratio_size_viewer_text = $("<div class='ratio-size-viewer-text'></div>").appendTo(this.compressed_image_size_viewer);
        this.submit_button = $(`<button onclick='${config.submit_button_onclick}' type='submit' class='submit-button btn btn-primary' style='margin: 5% auto; display: block;'><i class='fa fa-minimize'></i>تایید</button>`).appendTo(this.settings_container);
        this.comparator_container = $("<div class='compressor-container'></div>").appendTo(this.main_container);
        this.frame = $('<div class="compressor-frame"></div>').appendTo(this.comparator_container);
        this.handle = $('<div class="handle"><div class="handle-frame"><span class="handle-middle"></span></div></div>').appendTo(this.frame);
        this.main_image_holder = $('<div class="main-image-holder image-holder"></div>').appendTo(this.frame);
        this.main_image = $(`<img alt="" src="${this.main_image_path}"><`).appendTo(this.main_image_holder);
        $('<span class="main-image-title">اولیه</span>').appendTo(this.main_image_holder);
        this.compressed_image_holder = $('<div class="compressed-image-holder image-holder"></div>').appendTo(this.frame);
        this.compressed_image = $(`<img alt="" src="${this.compressed_image_path}">`).appendTo(this.compressed_image_holder);
        this.compressed_image_title = $('<span class="compressed-image-title">نهایی</span>').appendTo(this.compressed_image_holder);
        this.option_handlers = [];
        this.setHandler();
        this.setWindowResize();
    }
    setHandler() {
        this.handle.on('mousedown', () => {
            this.is_handler_pushed = true;
        });
        this.frame.on('mouseup', () => {
            this.is_handler_pushed = false;
        });
        this.frame.on('click', (e) => {
            this.moveHandler(e.pageX, true);
        });
        this.frame.on('mousemove', (e) => {
            this.moveHandler(e.pageX);
        });
    }
    setWindowResize() {
        $(window).on('resize', () => {
            var _a;
            let frame_width = (_a = this.frame.width()) !== null && _a !== void 0 ? _a : 0;
            this.handle.css("left", `${this.compressed_image_to_frame_width * frame_width}px`);
            this.compressed_image_holder.css("width", `${this.compressed_image_to_frame_width * frame_width}px`);
        });
    }
    moveHandler(position, is_click = false) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l, _m, _o, _p;
        let was_set = false;
        if (this.is_handler_pushed || is_click) {
            let offset = this.frame.offset();
            this.handle.css("left", `${position - ((_a = offset === null || offset === void 0 ? void 0 : offset.left) !== null && _a !== void 0 ? _a : 0)}px`);
            let compressed_holder_width = ((_c = (_b = this.handle.offset()) === null || _b === void 0 ? void 0 : _b.left) !== null && _c !== void 0 ? _c : 0) - ((_e = (_d = this.frame.offset()) === null || _d === void 0 ? void 0 : _d.left) !== null && _e !== void 0 ? _e : 0);
            this.compressed_image_holder.css('width', `${compressed_holder_width}px`);
            let compressed_image_width = ((_f = this.frame.width()) !== null && _f !== void 0 ? _f : 0) / ((_g = this.compressed_image_holder.width()) !== null && _g !== void 0 ? _g : 1) * 100;
            this.compressed_image.css('width', `${compressed_image_width}%`);
            was_set = true;
        }
        if (((_j = (_h = this.handle.offset()) === null || _h === void 0 ? void 0 : _h.left) !== null && _j !== void 0 ? _j : 0) >= (((_l = (_k = this.frame.offset()) === null || _k === void 0 ? void 0 : _k.left) !== null && _l !== void 0 ? _l : 0) + ((_m = this.frame.width()) !== null && _m !== void 0 ? _m : 0))) {
            let container_boarder = Math.ceil(parseFloat(this.comparator_container.css('border-width')));
            this.handle.css("left", `${parseFloat(this.handle.css('left')) - container_boarder}px`);
            was_set = true;
        }
        if (was_set) {
            this.compressed_image_to_frame_width = ((_o = this.compressed_image_holder.width()) !== null && _o !== void 0 ? _o : 0) / ((_p = this.frame.width()) !== null && _p !== void 0 ? _p : 1);
        }
    }
    setPaths(main_image_path, compressed_image_path) {
        this.main_image_path = main_image_path !== null && main_image_path !== void 0 ? main_image_path : this.main_image_path;
        this.compressed_image_path = compressed_image_path !== null && compressed_image_path !== void 0 ? compressed_image_path : this.compressed_image_path;
        this.main_image.attr("src", this.main_image_path);
        this.compressed_image.attr("src", this.compressed_image_path);
    }
    setMainImagePath(main_image_path) {
        this.setPaths(main_image_path, null);
    }
    setCompressedImagePath(compressed_image_path) {
        this.setPaths(null, compressed_image_path);
    }
    addOption(options_config) {
        for (const option_config of options_config) {
            this.option_handlers.push(new ImageCompressorOptionHandler(this, option_config));
        }
        this.option_handlers.forEach(m => setTimeout(m.on_change(Object.fromEntries(this.option_handlers.map(option => [option.name, option.value])))));
    }
    static compressImage(img, scale = 1, resolution = 1) {
        let canvas = $("<canvas></canvas>").get(0);
        let ctx = canvas.getContext("2d");
        let width = img.width * resolution;
        let height = img.height * resolution;
        canvas.width = width;
        canvas.height = height;
        ctx === null || ctx === void 0 ? void 0 : ctx.drawImage(img, 0, 0, width, height);
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        return canvas.toDataURL("image/webp", scale);
    }
}
