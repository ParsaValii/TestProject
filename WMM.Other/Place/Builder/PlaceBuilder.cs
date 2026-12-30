namespace WMM.PlaceNS;

[Injectable]
public class PlaceBuilder(IOfficeContextAccessor officeContextAccessor)
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<Place> Run(CreatePlaceViewModel input)
    {
        var target = await SetupTarget(input);

        var newEvent = SetupNewEvent(target, input);

        await input.UpdateModel(target, newEvent, OfficeContext);

        await ValidateParent(target);

        if (input.Id > 0)
        {
            newEvent.ChangeLog = OfficeContext.DbContext.GetTrackedChanges();
        }

        return target;
    }

    private async Task<Place> SetupTarget(CreatePlaceViewModel input)
    {
        if (input.Id > 0)
        {
            var loader = OfficeContext.GetRequiredService<IPlaceLoader>();
            return await loader.GetPlace((int)input.Id);
        }
        else
        {
            var place = new Place
            {
                Name = input.Name,
                Code = input.Code,
                DisplayName = default!, // will be set by DB
                LifeCycle = PlaceLifeCycle.Active,
                CreationTime = OfficeContext.GetIncrementingNow(),
            };

            OfficeContext.DbContext.Add(place);

            return place;
        }
    }

    private PlaceEvent SetupNewEvent(Place place, CreatePlaceViewModel input)
    {
        var newEvent = new PlaceEvent(new(place, input.Id > 0 ? PlaceAction.EditPlace : PlaceAction.CreatePlaceByCreatePage, OfficeContext));
        OfficeContext.DbContext.Add(newEvent);

        if (input.Id is null or 0)
        {
            OfficeContext.DbContext.RunAfterSaveChanges(() => { place.CreationEvent = newEvent; });
        }

        return newEvent;
    }

    private async Task ValidateParent(Place place)
    {
        if (place.ParentId is null)
        {
            return;
        }

        _ = await OfficeContext.DbContext.Set<Place>()
            .FindAsync(place.ParentId)
            ?? throw new Exception("Parent not found");
    }
}
