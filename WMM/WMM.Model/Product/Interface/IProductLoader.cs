namespace WMM.ProductNS;

public interface IProductLoader
{
    Task<Product> GetProduct(int id);
}