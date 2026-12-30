namespace WMM.ProductNS;

[Injectable]
public class UnitOfMeasureBuilder(IOfficeContextAccessor officeContextAccessor)
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<UnitOfMeasure> Run(CreateUnitOfMeasureViewModel input)
    {
        var target = SetupTarget(input);

        var newEvent = SetupNewEvent(target);

        input.UpdateModel(target);

        return target;
    }

    private UnitOfMeasure SetupTarget(CreateUnitOfMeasureViewModel input)
    {
        var unitOfMeasure = new UnitOfMeasure
        {
            Name = input.Name,

            LifeCycle = UnitOfMeasureLifeCycle.Active,
        };

        OfficeContext.DbContext.Add(unitOfMeasure);

        return unitOfMeasure;
    }

    private UnitOfMeasureEvent SetupNewEvent(UnitOfMeasure unitOfMeasure)
    {
        var newEvent = new UnitOfMeasureEvent(new(unitOfMeasure, UnitOfMeasureAction.CreateUnitOfMeasureByCreatePage, OfficeContext));
        OfficeContext.DbContext.Add(newEvent);

        OfficeContext.DbContext.RunAfterSaveChanges(() => { unitOfMeasure.CreationEvent = newEvent; });

        return newEvent;
    }
}
