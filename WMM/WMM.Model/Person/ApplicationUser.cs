using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WMM.Person;

[OfficeActionTarget(typeof(ApplicationUserAction), typeof(ApplicationUserEvent))]
[Index(nameof(EconomicNumber), IsUnique = true)]
public abstract class ApplicationUser : User
{
    public ApplicationUserLifeCycle LifeCycle { get; set; }

    [From(nameof(Roles))]
    [NotMapped]
    [RichTableColumn(CanSort = false)]
    public IList<RoleName> RoleNames => RolesStringSeprated.Select(s => (RoleName)Enum.Parse(typeof(RoleName), s)).ToList();
    public static IQueryable<TSource> RoleNamesFilterExperssion<TSource>(IQueryable<TSource> source, string value)
            => RolesFilterExperssionRich(source, value, shouldHave: true);
    public static IQueryable<TSource> RolesFilterExperssionRich<TSource>(IQueryable<TSource> source, string value, bool shouldHave)
        => source.OfType<ApplicationUser>().Where(p => shouldHave == (p.RolesString != null && p.RolesString.Contains("," + ((RoleName)int.Parse(value)) + ","))).OfType<TSource>();

    #region Address
    [StringLength(200)]
    public string? Address { get; set; }

    public ApplicationUserEvent? CreationEvent { get; set; }

    public CountryName Country { get; set; }

    [From(nameof(Country), typeof(ApplicationUser))]
    public string? CountryDisplayName => Country is CountryName.NotSet ? null : Country.GetDisplayName().Value;

    public string? Province { get; set; }

    [Select(FilterBy = nameof(Province))]
    public string? City { get; set; }

    [NumberStringLength(10)]
    public string? PostalCode { get; set; }

    public string FullAddress => string.Join(" - ", new string?[]
    {
        Country is CountryName.Iran_IslamicRepublicOf or CountryName.NotSet ? "" : $"{Country.GetDisplayName()} - ",
        Province,City,Address
    }.WhereNotNullOrWhiteSpace());
    #endregion

    [NumberString]
    public string? LandlinePhoneNumber { get; set; }

    [DatabaseGenerated(DatabaseGeneratedOption.Computed)]
    public string DisplayId { get; set; } = default!;
    public string DisplayNameAndDisplayId => $"{DisplayName} ({DisplayId})";
    public abstract string? AppSideDisplayId { get; }
    public string? DisplayIdOrAppSideDisplayId => DisplayId ?? AppSideDisplayId;

    public PersonCreationType CreationType { get; set; }

    public ApplicationUser? Creator { get; set; }
    public string? CreatorId { get; set; }

    [RichTableColumn(CanFilter = false, CanSort = false)]
    public string Options => "";


    public override IConvertible OfficeActionLifeCycle { get => LifeCycle; set => LifeCycle = (ApplicationUserLifeCycle)value; }

    [NumberStringLength(11, 12, CanBeEmpty = true)]
    public string? EconomicNumber { get; set; }
}

public enum ApplicationUserLifeCycle
{
    [NoDisplay]
    NotSet,

    Active,
}

public enum PersonCreationType
{
    [NoDisplay]
    NotSet,

    BySeedData,

    ByCreatePersonPage,

    ByCashierCreateNewSale,

    ByAddPersonDiscountAssignmentByExcel,
}

public enum ApplicationUserType
{
    [NoDisplay]
    NotSet,

    Natural,

    Legal,
}

public enum PersonType
{
    [NoDisplay]
    NotSet,

    Natural,

    Legal,
}


public class PersonDbContextModelBuilder : IDbContextModelBuilder
{
    public void Run(ModelBuilder builder)
    {
        builder.Entity<ApplicationUser>().HasIndex(p => p.Email).IsUnique();
        builder.Entity<NaturalPerson>();
        builder.Entity<ApplicationUser>().HasOne(so => so.CreationEvent);

        var userDisplayNameSql = $"TRIM(COALESCE({nameof(NaturalPerson.FirstName)}, '') || ' ' || COALESCE({nameof(NaturalPerson.LastName)}, '')))";

        var userDisplayIdSql = $"{nameof(NaturalPerson.NationalCode)}";
        builder.Entity<ApplicationUser>().Property(c => c.DisplayName).HasComputedColumnSql($"{userDisplayNameSql}", stored: true);
        builder.Entity<ApplicationUser>().Property(c => c.DisplayId).HasComputedColumnSql($"{userDisplayIdSql}", stored: true).IsRequired();
    }
}
