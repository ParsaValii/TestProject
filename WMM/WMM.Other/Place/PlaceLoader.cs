namespace WMM.PlaceNS;

[Injectable(typeof(IPlaceLoader))]
public class PlaceLoader(IOfficeContextAccessor officeContextAccessor) : IPlaceLoader
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<Place> GetPlace(int id)
    {
        var target = await OfficeContext.DbContext.Set<Place>()
           .WhereIf(!OfficeContext.HasAccess(PermissionName.SeeAllPlaces).HasAccess, Place.IsActiveExpression)
           .Where(p => p.Id == id)

           .SingleAsync();

        await OfficeContext.DbContext.Set<PlaceEvent>()
            .Where(pe => pe.TargetId == id)
            .Include(e => e.Creator)
            .LoadAsync();

        return target;
    }
}
