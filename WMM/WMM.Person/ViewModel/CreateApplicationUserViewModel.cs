using Microsoft.AspNetCore.Mvc.Rendering;
using System.ComponentModel.DataAnnotations;

namespace WMM.Person;

public abstract class CreateApplicationUserViewModel
{
    public CreateApplicationUserViewModel()
    {
    }

    public CreateApplicationUserViewModel(IOfficeContext officeContext) => PopulateSelectLists(officeContext);

    public CreateApplicationUserViewModel(ApplicationUser model, IOfficeContext officeContext)
    {
        Id = model.Id;
        Country = model.Country;
        Province = model.Province;
        City = model.City;
        Address = model.Address;
        PostalCode = model.PostalCode;
        LandlinePhoneNumber = model.LandlinePhoneNumber;
        Email = model.Email;
        PhoneNumber = model.PhoneNumber;
        EconomicNumber = model.EconomicNumber;

        PopulateSelectLists(officeContext);
    }

    public string? Id { get; set; }

    public bool IsEdit => !string.IsNullOrEmpty(Id);

    [From(nameof(ApplicationUser.Country), typeof(ApplicationUser))]
    public CountryName Country { get; set; }

    [Select]
    [From(nameof(ApplicationUser.Province), typeof(ApplicationUser))]
    public string? Province { get; set; }

    [Select(FilterBy = nameof(Province))]
    [From(nameof(ApplicationUser.City), typeof(ApplicationUser))]
    public string? City { get; set; }

    [From(nameof(ApplicationUser.Address), typeof(ApplicationUser))]
    public string? Address { get; set; }

    [From(nameof(ApplicationUser.PostalCode), typeof(ApplicationUser))]
    public string? PostalCode { get; set; }

    [From(nameof(ApplicationUser.LandlinePhoneNumber), typeof(ApplicationUser))]
    public string? LandlinePhoneNumber { get; set; }

    [From(nameof(ApplicationUser.Email), typeof(ApplicationUser))]
    [Input(AutoComplete = InputAttribute.AutoCompleteMode.NewPassword)]
    public string? Email { get; set; }

    [From(nameof(ApplicationUser.PhoneNumber), typeof(ApplicationUser))]
    [NumberStringLength(11, CanBeEmpty = true)]
    public string? PhoneNumber { get; set; }

    [From(nameof(ApplicationUser.EconomicNumber), typeof(ApplicationUser))]
    public string? EconomicNumber { get; set; }

    public SelectList? Provinces { get; set; }
    public SelectList? Citys { get; set; }

    [StringLength(15, MinimumLength = 6)]
    [DataType(DataType.Password)]
    [Input(AutoComplete = InputAttribute.AutoCompleteMode.NewPassword)]
    public string Password { get; set; } = "";

    [DataType(DataType.Password)]
    [Compare(nameof(Password))]
    [Input(AutoComplete = InputAttribute.AutoCompleteMode.NewPassword)]
    public string ConfirmPassword { get; set; } = "";

    public abstract string DisplayIdPropertyName { get; }

    private void PopulateSelectLists(IOfficeContext officeContext)
    {
        var stateListProvider = officeContext.GetRequiredService<IStateListProvider>();

        var sharedLocalizer = officeContext.GetRequiredService<SharedLocalizer>();

        Provinces = new SelectList(stateListProvider.StateList, nameof(State.Name), nameof(State.Name), Province)
            .AddPleaseSelect(sharedLocalizer);

        Citys = new SelectList(stateListProvider.StateList.SelectMany(p => p.Cities), nameof(Adel.City.Name),
                nameof(Adel.City.Name), City,
                nameof(Adel.City.StateName))
            .AddPleaseSelect(sharedLocalizer);
    }

    internal virtual async Task UpdateModel(ApplicationUser model, UserEvent newEvent, IOfficeContext officeContext)
    {
        await Task.CompletedTask;

        model.Country = Country;
        model.Province = Province;
        model.City = City;
        model.Address = Address;
        model.PostalCode = PostalCode;
        model.LandlinePhoneNumber = LandlinePhoneNumber;
        model.Email = Email;
        model.PhoneNumber = PhoneNumber;
        model.EconomicNumber = EconomicNumber;
    }
}