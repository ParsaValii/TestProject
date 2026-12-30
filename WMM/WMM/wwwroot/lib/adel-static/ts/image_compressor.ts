function default_function(values: {}) {
}

class ImageCompressorOptionHandler {
    compressor: CompressorJS
    name: string
    value: number = 0
    option_container: JQuery
    option_title: JQuery
    option_frame: JQuery
    option_handler: JQuery

    is_handler_pushed: boolean = false;
    compressed_image_to_frame_width_percent: number = 0;
    on_change: ({}) => any;

    constructor(compressorJS: CompressorJS, config: { [name: string]: any }) {
        this.compressor = compressorJS
        this.name = config.name ?? ""
        this.option_container = $("<div class='option-container'></div>").appendTo(compressorJS.compress_option_handlers);


        this.option_frame = $("<div class='option-frame'></div>").appendTo(this.option_container);
        this.option_title = $(`<div class='option-title'><p class="option-title-text">${config.title ?? ""}:</p></div>`).appendTo(this.option_frame);
        this.option_handler = $("<div class='option-handler'></div>").appendTo(this.option_frame);

        this.on_change = config.on_change ?? default_function;
        this.setHandler();
        this.setWindowResize();

        this.moveHandler((this.option_frame.offset()?.left ?? 0) + (config.default_value ?? 1) * (this.option_frame.width() ?? 0), true);

    }

    setHandler() {
        this.option_handler.on('mousedown', (): void => {
            this.is_handler_pushed = true;
            this.option_title.css('color', 'blue');
        });

        $('body').on('mouseup', (): void => {
            this.is_handler_pushed = false;
            this.option_title.css('color', 'black');
        });

        this.option_frame.on('mousemove', (e) => {
            if (this.compressed_image_to_frame_width_percent < 0) {
                this.moveHandler((this.option_frame.offset()?.left ?? 0) +
                    (this.option_handler.width() ?? 0) // to exactly be zero at first
                );
            } else {
                this.moveHandler(e.pageX);
            }
        });

        this.option_frame.on('click', (e) => {
            this.moveHandler(e.pageX, true);
        });
    }

    moveHandler(position: number, isClick: boolean = false) {
        let was_set = false;
        if (this.is_handler_pushed || isClick) {
            let offset = this.option_frame.offset();
            this.option_handler.css('left', `${position - (offset?.left ?? 0) - (this.option_handler.width() ?? 0)}px`);
            was_set = true;
        }
        if ((this.option_handler.offset()?.left ?? 0) >= ((this.option_frame.offset()?.left ?? 0) + (this.option_frame.width() ?? 0))) {
            this.option_handler.css("left", `${(this.option_frame.width() ?? 0)}px`);
            was_set = true;
        }

        if (was_set) {
            this.compressed_image_to_frame_width_percent = parseFloat(this.option_handler.css("left")) / (this.option_frame.width() ?? 1);
            this.value = this.compressed_image_to_frame_width_percent
            setTimeout(() => {
                this.on_change(Object.fromEntries(this.compressor.option_handlers.map(option => [option.name, option.value])));
            })
        }
    }

    setWindowResize() {
        $(window).on('resize', () => {
            let frame_width = this.option_frame.width() ?? 0;
            this.option_handler.css("left", `${this.compressed_image_to_frame_width_percent * frame_width}px`);
        });
    }
}

class CompressorJS {
    main_container: JQuery;
    settings_container: JQuery
    comparator_container: JQuery
    compressed_image_size_viewer: JQuery
    main_image_size_viewer_text: JQuery
    compressed_image_size_viewer_text: JQuery
    ratio_size_viewer_text: JQuery
    frame: JQuery;
    handle: JQuery;
    main_image_holder: JQuery;
    compressed_image_holder: JQuery;
    compressed_image_title: JQuery
    main_image: JQuery
    compressed_image: JQuery

    compress_option_handlers: JQuery
    
    submit_button: JQuery

    main_image_path: string
    compressed_image_path: string


    is_handler_pushed: boolean = false;
    compressed_image_to_frame_width: number = 0.5 // for resize window


    option_handlers: ImageCompressorOptionHandler[] = []

    constructor(config: { [id: string]: any; }) {
        this.main_container = config.container;

        this.main_image_path = config.main_image_path ?? "";
        this.compressed_image_path = config.compressed_image_path ?? "";

        this.main_container.addClass("image-compressor");

        this.settings_container = $("<div class='settings-container'></div>").appendTo(this.main_container);

        this.compress_option_handlers = $("<div class='compress-option-handlers'></div>").appendTo(this.settings_container);
        this.compressed_image_size_viewer = $("<div class='compressed-image-size-viewer'></div>").appendTo(this.settings_container);

        this.main_image_size_viewer_text = $("<div class='main-image-size-viewer-text'></div>").appendTo(this.compressed_image_size_viewer);
        this.compressed_image_size_viewer_text = $("<div class='compressed-image-size-viewer-text'></div>").appendTo(this.compressed_image_size_viewer);
        this.ratio_size_viewer_text = $("<div class='ratio-size-viewer-text'></div>").appendTo(this.compressed_image_size_viewer);
        
        this.submit_button = $(`<button onclick='${config.submit_button_onclick}' type='submit' class='submit-button btn btn-primary' style='margin: 5% auto; display: block;'><i class='fa fa-minimize'></i>تایید</button>`).appendTo(this.settings_container)

        
        this.comparator_container = $("<div class='compressor-container'></div>").appendTo(this.main_container);

        this.frame = $('<div class="compressor-frame"></div>').appendTo(this.comparator_container);

        this.handle = $('<div class="handle"><div class="handle-frame"><span class="handle-middle"></span></div></div>').appendTo(this.frame);

        this.main_image_holder = $('<div class="main-image-holder image-holder"></div>').appendTo(this.frame);

        this.main_image = $(`<img alt="" src="${this.main_image_path}"><`).appendTo(this.main_image_holder);
        $('<span class="main-image-title">اولیه</span>').appendTo(this.main_image_holder);

        this.compressed_image_holder = $('<div class="compressed-image-holder image-holder"></div>').appendTo(this.frame);
        this.compressed_image = $(`<img alt="" src="${this.compressed_image_path}">`).appendTo(this.compressed_image_holder);
        this.compressed_image_title = $('<span class="compressed-image-title">نهایی</span>').appendTo(this.compressed_image_holder);

        this.option_handlers = []
        this.setHandler();


        this.setWindowResize();

    }

    setHandler() {
        this.handle.on('mousedown', (): void => {
            this.is_handler_pushed = true;
        });
        this.frame.on('mouseup', (): void => {
            this.is_handler_pushed = false;
        });

        this.frame.on('click', (e): void => {
            this.moveHandler(e.pageX, true);
        });

        this.frame.on('mousemove', (e): void => {
            this.moveHandler(e.pageX)
        });
    }

    setWindowResize() {
        $(window).on('resize', () => {
            let frame_width = this.frame.width() ?? 0;
            this.handle.css("left", `${this.compressed_image_to_frame_width * frame_width}px`);
            this.compressed_image_holder.css("width", `${this.compressed_image_to_frame_width * frame_width}px`);
        });
    }

    private moveHandler(position: number, is_click: boolean = false): void {
        let was_set = false;
        if (this.is_handler_pushed || is_click) {
            let offset = this.frame.offset();
            this.handle.css("left", `${position - (offset?.left ?? 0)}px`);
            let compressed_holder_width = (this.handle.offset()?.left ?? 0) - (this.frame.offset()?.left ?? 0);
            this.compressed_image_holder.css('width', `${compressed_holder_width}px`);
            let compressed_image_width = (this.frame.width() ?? 0) / (this.compressed_image_holder.width() ?? 1) * 100;
            this.compressed_image.css('width', `${compressed_image_width}%`);
            was_set = true;
        }
        if ((this.handle.offset()?.left ?? 0) >= ((this.frame.offset()?.left ?? 0) + (this.frame.width() ?? 0))) {
            let container_boarder = Math.ceil(parseFloat(this.comparator_container.css('border-width')));
            this.handle.css("left", `${parseFloat(this.handle.css('left')) - container_boarder}px`);
            was_set = true;
        }
        if (was_set) {
            this.compressed_image_to_frame_width = (this.compressed_image_holder.width() ?? 0) / (this.frame.width() ?? 1);
        }
    }

    setPaths(main_image_path: string | null, compressed_image_path: string | null): void {
        this.main_image_path = main_image_path ?? this.main_image_path;
        this.compressed_image_path = compressed_image_path ?? this.compressed_image_path;
        this.main_image.attr("src", this.main_image_path);
        this.compressed_image.attr("src", this.compressed_image_path);
    }

    setMainImagePath(main_image_path: string): void {
        this.setPaths(main_image_path, null);
    }

    setCompressedImagePath(compressed_image_path: string): void {
        this.setPaths(null, compressed_image_path);
    }


    addOption(options_config: [{ [name: string]: any }]) {
        for (const option_config of options_config) {
            this.option_handlers.push(new ImageCompressorOptionHandler(this, option_config))
        }
        this.option_handlers.forEach(m => setTimeout(
            m.on_change(Object.fromEntries(this.option_handlers.map(option => [option.name, option.value])))
        ));
    }


    static compressImage(img: HTMLImageElement, scale: number = 1, resolution: number = 1) {
        let canvas: HTMLCanvasElement = <HTMLCanvasElement>$("<canvas></canvas>").get(0)!;
        let ctx = canvas.getContext("2d");
        let width = img.width * resolution;
        let height = img.height * resolution;
        canvas.width = width;
        canvas.height = height;
        ctx?.drawImage(img, 0, 0, width, height);
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        return canvas.toDataURL("image/webp", scale);
    }
}

