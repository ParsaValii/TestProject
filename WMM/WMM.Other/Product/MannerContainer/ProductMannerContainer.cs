namespace WMM.ProductNS;

[Injectable(typeof(IProductMannerContainer))]
public class ProductMannerContainer(IOfficeContextAccessor officeContextAccessor) : IProductMannerContainer
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<IOfficeActionTarget> GetTarget(OfficeActionViewModel model)
    {
        var loader = OfficeContext.GetRequiredService<IProductLoader>();

        return await loader.GetProduct(model.Id);
    }

    [OfficeActionLinkValues(ProductAction.EditProduct)]
    public OfficeActionLinkValueResult Get_EditProduct_LinkValues(Product target, IOfficeActionContext _) => new()
    {
        ControllerName = Utils.GetControllerName(nameof(ProductsController)),
        ActionName = nameof(ProductsController.CreateProduct),
        Values = new { target.Id },
    };
}
