jQuery(document).ready(function ($) {
    $(document).on('click', function (e) {
        if ($(e.target).is('input.visiable-address')) {
            showAddressModal(e.target);
        }
    });
});

function showAddressModal(element) {

    insertSelectAddressModal();

    var nameOfInput = $(element).parent().find("[name]").attr('name');
    var jsonAddress = $(element).parent().find("[name]").val();
    if (jsonAddress !== "") {
        var objectAddress = jQuery.parseJSON(jsonAddress);
        $('#select-address-modal').find("[name='State']").val(objectAddress.State);
        $('#select-address-modal').find("[name='City']").val(objectAddress.City);
        $('#select-address-modal').find('textarea[name=Address]').val(objectAddress.Address);
    }
    else {
        select_an_option_in_dropdown($('#select-address-modal').find("[name='State']"), null);
        select_an_option_in_dropdown($('#select-address-modal').find("[name='City']"), null);
        $('#select-address-modal').find('textarea[name=Address]').val("");
    }

    $('#select-address-modal').attr('current-input-name', nameOfInput);
    $('#select-address-modal').modal();
    $("[name = 'AddressViewModel.State']").select2('focus');
}

function onAddressModalSave() {
    var name = $('#select-address-modal').attr('current-input-name');
    var state = $('#select-address-modal').find("[name='State']").val();
    var city = $('#select-address-modal').find("[name='City']").val();
    var address = $('#select-address-modal').find("[name=Address]").val();
    var objectAddress = { 'State': state, 'City': city, 'Address': address };
    var jsonAddress = JSON.stringify(objectAddress);

    $('input[name="' + name + '"]').parent().find('[name$=".StringValue"]').val(jsonAddress);
    $('input[name="' + name + '"]').parent().find('input.visiable-address').val(state + '-' + city + '-' + address).trigger('change');
    $('input[name="' + name + '"]').parent().find('.btn').text('تغییر آدرس');
}

function insertSelectAddressModal() {
    if ($('#select-address-modal').length > 0) {
        return;
    }

    var modal = $(
        "<div class='modal fade' id='select-address-modal' role='dialog'>"
        + "<div class= 'modal-dialog'>"
        + "<div class='modal-content'>"
        + "    <div class='modal-header'>"
        + "        <h4 class='modal-title'></h4>"
        + "    </div>"
        + "    <div class='modal-body'>"
        + "        <div class='form-group row'>"
        + "            <label class='col-md-1 col-md-offset-1'>استان</label>"
        + "            <div class='col-md-6'>"
        + "                <select name='State' value='' class='form-control' data-show-filter='true'><option value=''>لطفا انتخاب کنید</option></select>"
        + "                <span asp-validation-for='State'></span>"
        + "            </div>"
        + "        </div>"
        + "        <div class='form-group row'>"
        + "            <label class='col-md-1 col-md-offset-1'>شهر</label>"
        + "            <div class='col-md-6'>"
        + "                <select name='City' class='form-control' data-show-filter='true' data-ajax-url='/Complaints/GetCities' data-ajax-minimum-input-length='1' filter-by='State' value='' filter-by-state=''></select>"
        + "                <span asp-validation-for='City'></span>"
        + "            </div>"
        + "        </div>"
        + "        <div class='form-group row'>"
        + "            <label class='col-md-1 col-md-offset-1'> نشانی </label>"
        + "            <div class='col-md-10'>"
        + "                <textarea name='Address' exact-name />"
        + "                <span asp-validation-for='Address' exact-name></span>"
        + "            </div>"
        + "        </div>"
        + "        <div class='form-group row'>"
        + "            <div class='col-md-push-2 col-md-2'>"
        + "                <button type='button' class='btn btn-light' onclick='onAddressModalSave()' data-dismiss='modal'>ذخیره</button>"
        + "            </div>"
        + "        </div>"
        + "    </div>"
        + "    <div class='modal-footer'>"
        + "        <button type='button' class='btn btn-light' data-dismiss='modal'>بستن</button>"
        + "    </div>"
        + "</div></div></div>"
    );

    var states = ["اردبیل", "اصفهان", "البرز", "ایلام", "آذربایجان شرقی", "آذربایجان غربی", "بوشهر", "تهران", "چهارمحال و بختیاری", "خراسان جنوبی", "خراسان رضوی", "خراسان شمالی", "خوزستان", "زنجان", "سمنان", "سیستان و بلوچستان", "فارس", "قزوین", "قم", "کردستان", "کرمان", "کرمانشاه", "کهگیلویه وبویراحمد", "گلستان", "گیلان", "لرستان", "مازندران", "مرکزی", "هرمزگان", "همدان", "یزد"];
    for (var i in states) {
        modal.find('[name=State]').append('<option group value="' + states[i] + '">' + states[i] + '</option>');
    }
    $('#page-wrapper').append(modal);

    modal.parent().scan();
}
