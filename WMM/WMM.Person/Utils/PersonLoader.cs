namespace WMM.Person;

[Injectable]
public class PersonLoader(IOfficeContextAccessor officeContextAccessor)
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<ApplicationUser> GetPerson(
        string id,
        bool includeEvents = false)
    {
        var result = await OfficeContext.DbContext.Set<ApplicationUser>()
            .SingleAsync(s => s.Id == id);

        if (includeEvents)
        {
            await OfficeContext.DbContext.Set<UserEvent>()
                .Where(e => e.TargetId1 == id)
                .Include(e => e.Creator)
                .LoadAsync();
        }

        return result;
    }
}
