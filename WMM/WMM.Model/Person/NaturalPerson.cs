using System.ComponentModel.DataAnnotations;

namespace WMM.Person;

[Index(nameof(NationalCode), IsUnique = true)]
public class NaturalPerson : ApplicationUser
{
    [StringLength(50, MinimumLength = 3)]
    public required string FirstName { get; set; }

    [StringLength(100, MinimumLength = 3)]
    public required string LastName { get; set; } = default!;

    [StringLength(50, MinimumLength = 3)]
    public string? FatherName { get; set; }

    public string FullName => $"{FirstName} {LastName}";

    [NumberStringLength(10)]
    public required string NationalCode { get; set; }

    public override string AppSideDisplayId => NationalCode;

    public bool IsIranian { get; set; }

    [NumberString]
    public string? BirthCertificateNumber { get; set; }

    [NumberString]
    public string? BirthCertificateIssuePlace { get; set; }

    [PersianDateTime(SelectTime = false)]
    public DateTime? BirthDate { get; set; }

    public Gender Gender { get; set; }
}