namespace WMM.Person;

[Injectable]
public class NaturalPersonBuilder(IOfficeContextAccessor officeContextAccessor) : PersonBuilder(officeContextAccessor)
{
    protected override async Task<ApplicationUser> LoadTarget(CreateApplicationUserViewModel input)
        => await OfficeContext.DbContext.Set<NaturalPerson>()
            .SingleAsync(p => p.Id == input.Id);

    protected override ApplicationUser CreateTarget(CreateApplicationUserViewModel input)
    {
        var createNaturalPersonViewModel = (CreateNaturalPersonViewModel)input;

        return new NaturalPerson
        {
            FirstName = createNaturalPersonViewModel.FirstName,
            LastName = createNaturalPersonViewModel.LastName,
            NationalCode = createNaturalPersonViewModel.NationalCode,
        };
    }
}
