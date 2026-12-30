namespace WMM.ProductNS;

[Injectable]
public class ProductBuilder(IOfficeContextAccessor officeContextAccessor)
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<Product> Run(CreateProductViewModel input)
    {
        var target = await SetupTarget(input);

        var newEvent = SetupNewEvent(target, input);

        input.UpdateModel(target);

        if (input.Id > 0)
        {
            newEvent.ChangeLog = OfficeContext.DbContext.GetTrackedChanges();
        }

        return target;
    }

    private async Task<Product> SetupTarget(CreateProductViewModel input)
    {
        if (input.Id > 0)
        {
            var loader = OfficeContext.GetRequiredService<IProductLoader>();
            return await loader.GetProduct((int)input.Id);
        }
        else
        {
            var place = new Product
            {
                Name = input.Name,
                Code = input.Code,
                UnitOfMeasureId = input.UnitOfMeasureId,

                LifeCycle = ProductLifeCycle.Active,
                CreationTime = OfficeContext.GetIncrementingNow(),
            };

            OfficeContext.DbContext.Add(place);

            return place;
        }
    }

    private ProductEvent SetupNewEvent(Product place, CreateProductViewModel input)
    {
        var newEvent = new ProductEvent(new(place, input.Id > 0 ? ProductAction.EditProduct : ProductAction.CreateProductByCreatePage, OfficeContext));
        OfficeContext.DbContext.Add(newEvent);

        if (input.Id is null or 0)
        {
            OfficeContext.DbContext.RunAfterSaveChanges(() => { place.CreationEvent = newEvent; });
        }

        return newEvent;
    }
}
