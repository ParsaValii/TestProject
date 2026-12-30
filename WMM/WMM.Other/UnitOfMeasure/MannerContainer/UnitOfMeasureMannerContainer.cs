namespace WMM.ProductNS;

[Injectable(typeof(IUnitOfMeasureMannerContainer))]
public class UnitOfMeasureMannerContainer(IOfficeContextAccessor officeContextAccessor) : IUnitOfMeasureMannerContainer
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<IOfficeActionTarget> GetTarget(OfficeActionViewModel model)
    {
        var loader = OfficeContext.GetRequiredService<IUnitOfMeasureLoader>();

        return await loader.GetUnitOfMeasure(model.Id);
    }
}
