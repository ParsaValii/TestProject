namespace WMM.Person;

public class PersonDashboardViewModel
{
    public IRichTable<ApplicationUser>? RichTable { get; set; }

    public ApplicationUser? Selected { get; set; }

    public RoleSelectorModel? RoleSelector { get; set; }

    public PersonDashboardType Type { get; set; }

    public ApplicationUser? Sample { get; set; }
}
