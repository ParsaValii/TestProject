namespace WMM.PlaceNS;

[Injectable(typeof(IPlaceMannerContainer))]
public class PlaceMannerContainer(IOfficeContextAccessor officeContextAccessor) : IPlaceMannerContainer
{
    private readonly IOfficeContextAccessor _officeContextAccessor = officeContextAccessor;

    private IOfficeContext OfficeContext => _officeContextAccessor.Get();


    public async Task<IOfficeActionTarget> GetTarget(OfficeActionViewModel model)
    {
        var loader = OfficeContext.GetRequiredService<IPlaceLoader>();

        return await loader.GetPlace(model.Id);
    }

    [OfficeActionLinkValues(PlaceAction.EditPlace)]
    public OfficeActionLinkValueResult Get_EditPlace_LinkValues(Place target, IOfficeActionContext _) => new()
    {
        ControllerName = Utils.GetControllerName(nameof(PlacesController)),
        ActionName = nameof(PlacesController.CreatePlace),
        Values = new { target.Id },
    };
}
