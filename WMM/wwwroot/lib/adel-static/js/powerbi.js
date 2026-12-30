$(document).ready(function () {
    for (i = 0; i < 10; i++) {
        setTimeout(function () {
            $(".collapsedFiltersTitle").text("فیلتر");
        }, (i + 1) * 1000);
    }
});
