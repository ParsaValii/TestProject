namespace WMM.ProductNS;

[Injectable(typeof(IProductLoader))]
public class ProductLoader(IOfficeContextAccessor officeContextAccessor) : IProductLoader
{
    private IOfficeContext OfficeContext => officeContextAccessor.Get();

    public async Task<Product> GetProduct(int id)
    {
        var target = await OfficeContext.DbContext.Set<Product>()
           .WhereIf(!OfficeContext.HasAccess(PermissionName.SeeAllProducts).HasAccess, Product.IsActiveExpression)
           .Where(p => p.Id == id)

           .SingleAsync();

        await OfficeContext.DbContext.Set<ProductEvent>()
            .Where(pe => pe.TargetId == id)
            .Include(e => e.Creator)
            .LoadAsync();

        return target;
    }
}
