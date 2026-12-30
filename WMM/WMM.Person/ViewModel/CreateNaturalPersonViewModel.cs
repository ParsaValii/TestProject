using System.ComponentModel.DataAnnotations;

namespace WMM.Person;

public class CreateNaturalPersonViewModel : CreateApplicationUserViewModel
{
    public CreateNaturalPersonViewModel()
    {
    }

    public CreateNaturalPersonViewModel(IOfficeContext officeContext)
        : base(officeContext)
    {
    }

    public CreateNaturalPersonViewModel(NaturalPerson model, IOfficeContext officeContext)
        : base(model, officeContext)
    {
        FirstName = model.FirstName ?? string.Empty;
        LastName = model.LastName;
        FatherName = model.FatherName;
        NationalCode = model.NationalCode ?? string.Empty;
        BirthCertificateNumber = model.BirthCertificateNumber;
        BirthCertificateIssuePlace = model.BirthCertificateIssuePlace;
        BirthDate = model.BirthDate;
        Gender = model.Gender;
        IsEmployee = model.IsEmployee;
    }


    [Required]
    [From(nameof(NaturalPerson.FirstName), typeof(NaturalPerson))]
    public string FirstName { get; set; } = default!;

    [From(nameof(NaturalPerson.LastName), typeof(NaturalPerson))]
    public string LastName { get; set; } = default!;

    [From(nameof(NaturalPerson.FatherName), typeof(NaturalPerson))]
    public string? FatherName { get; set; }

    [From(nameof(NaturalPerson.NationalCode), typeof(NaturalPerson))]
    public string NationalCode { get; set; } = default!;

    [From(nameof(NaturalPerson.BirthCertificateNumber), typeof(NaturalPerson))]
    public string? BirthCertificateNumber { get; set; }

    [From(nameof(NaturalPerson.BirthCertificateIssuePlace), typeof(NaturalPerson))]
    public string? BirthCertificateIssuePlace { get; set; }

    [PersianDateTime(SelectTime = false)]
    [From(nameof(NaturalPerson.BirthDate), typeof(NaturalPerson))]
    public DateTime? BirthDate { get; set; }

    [From(nameof(NaturalPerson.Gender), typeof(NaturalPerson))]
    public Gender Gender { get; set; }

    [From(nameof(NaturalPerson.IsEmployee), typeof(NaturalPerson))]
    public bool IsEmployee { get; set; }

    public override string DisplayIdPropertyName => nameof(NationalCode);


    internal override async Task UpdateModel(ApplicationUser model, UserEvent newEvent, IOfficeContext officeContext)
    {
        if (model is not NaturalPerson naturalPerson)
        {
            throw new Exception("Invalid model type");
        }

        await base.UpdateModel(model, newEvent, officeContext);

        naturalPerson.FirstName = FirstName;
        naturalPerson.LastName = LastName;
        naturalPerson.BirthDate = BirthDate;
        naturalPerson.FatherName = FatherName;
        naturalPerson.Gender = Gender;
        naturalPerson.BirthCertificateNumber = BirthCertificateNumber;
        naturalPerson.BirthCertificateIssuePlace = BirthCertificateIssuePlace;
        naturalPerson.IsEmployee = IsEmployee;
    }
}