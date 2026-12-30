namespace WMM.ProductNS;

[Injectable(typeof(IUnitOfMeasureLoader))]
public class UnitOfMeasureLoader(IOfficeContextAccessor officeContextAccessor) : IUnitOfMeasureLoader
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<UnitOfMeasure> GetUnitOfMeasure(int id)
    {
        var target = await OfficeContext.DbContext.Set<UnitOfMeasure>()
            .Where(u => u.Id == id)
            .SingleAsync();

        await OfficeContext.DbContext.Set<UnitOfMeasureEvent>()
            .Where(e => e.TargetId == id)
            .Include(e => e.Creator)
            .LoadAsync();

        return target;
    }
}
